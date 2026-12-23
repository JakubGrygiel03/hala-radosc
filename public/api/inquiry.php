<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');

const MAX_BODY_BYTES = 16384;
const RATE_LIMIT_WINDOW_SEC = 900; // 15 min
const RATE_LIMIT_MAX = 5;
const MIN_FILL_MS = 2500;

const EVENT_TYPES = ['konferencja', 'koncert', 'szkolenie', 'firmowy', 'gala', 'wystawa'];
const GUEST_RANGES = ['do-50', '50-150', '150-250', '250-plus'];
const SPACE_IDS = ['sala-glowna', 'sale-konferencyjne', 'foyer', 'kawiarnia'];
const EXTRA_IDS = ['naglosnienie', 'obsluga', 'streaming', 'catering'];

/**
 * @param array<string, mixed> $payload
 * @param int $status
 */
function json_response(array $payload, int $status = 200, array $extraHeaders = []): never
{
    http_response_code($status);
    foreach ($extraHeaders as $name => $value) {
        header($name . ': ' . $value);
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function strip_control_chars(string $value): string
{
    return (string) preg_replace('/[\r\n\x00-\x1F\x7F]/u', '', $value);
}

function client_ip(): string
{
    $forwarded = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '';
    if (is_string($forwarded) && $forwarded !== '') {
        $first = trim(explode(',', $forwarded)[0]);
        if ($first !== '') {
            return $first;
        }
    }
    $real = $_SERVER['HTTP_X_REAL_IP'] ?? '';
    if (is_string($real) && trim($real) !== '') {
        return trim($real);
    }
    $remote = $_SERVER['REMOTE_ADDR'] ?? '';
    return is_string($remote) && $remote !== '' ? $remote : 'unknown';
}

function resolve_locale(mixed $raw): string
{
    return $raw === 'en' ? 'en' : 'pl';
}

function msg(string $locale, string $pl, string $en): string
{
    return $locale === 'en' ? $en : $pl;
}

function is_valid_email(string $email): bool
{
    return (bool) preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/', $email);
}

/**
 * @return array{limited: bool, retry_after: int}
 */
function check_rate_limit(string $ip): array
{
    $safeIp = preg_replace('/[^a-zA-Z0-9._:-]/', '_', $ip) ?: 'unknown';
    $path = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'hala_inquiry_rl_' . $safeIp . '.json';
    $now = time();
    $windowStart = $now - RATE_LIMIT_WINDOW_SEC;

    $fh = @fopen($path, 'c+');
    if ($fh === false) {
        // Fail open on filesystem issues — still process the request
        return ['limited' => false, 'retry_after' => 0];
    }

    try {
        if (!flock($fh, LOCK_EX)) {
            return ['limited' => false, 'retry_after' => 0];
        }

        $raw = stream_get_contents($fh);
        $times = [];
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $t) {
                    if (is_int($t) || (is_string($t) && ctype_digit($t))) {
                        $ts = (int) $t;
                        if ($ts > $windowStart) {
                            $times[] = $ts;
                        }
                    }
                }
            }
        }

        if (count($times) >= RATE_LIMIT_MAX) {
            $oldest = $times[0] ?? $now;
            $retryAfter = max(1, ($oldest + RATE_LIMIT_WINDOW_SEC) - $now);
            flock($fh, LOCK_UN);
            fclose($fh);
            return ['limited' => true, 'retry_after' => $retryAfter];
        }

        $times[] = $now;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($times));
        fflush($fh);
        flock($fh, LOCK_UN);
        fclose($fh);

        return ['limited' => false, 'retry_after' => 0];
    } catch (Throwable) {
        @flock($fh, LOCK_UN);
        @fclose($fh);
        return ['limited' => false, 'retry_after' => 0];
    }
}

/**
 * @param list<string> $allowedOrigins
 */
function is_allowed_origin(string $origin, array $allowedOrigins): bool
{
    $origin = rtrim(trim($origin), '/');
    if ($origin === '') {
        return false;
    }
    foreach ($allowedOrigins as $allowed) {
        if (!is_string($allowed)) {
            continue;
        }
        if (rtrim(trim($allowed), '/') === $origin) {
            return true;
        }
    }
    return false;
}

function load_mail_config(): ?array
{
    $candidates = [];

    $docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    if (is_string($docRoot) && $docRoot !== '') {
        $candidates[] = dirname($docRoot) . '/../private/hala_mail_config.php';
        $candidates[] = dirname($docRoot) . '/private/hala_mail_config.php';
    }

    $home = $_SERVER['HOME'] ?? getenv('HOME');
    if (is_string($home) && $home !== '') {
        $candidates[] = $home . '/private/hala_mail_config.php';
    }

    foreach ($candidates as $path) {
        $real = realpath($path);
        if ($real !== false && is_file($real) && is_readable($real)) {
            /** @var mixed $config */
            $config = require $real;
            if (is_array($config)) {
                return $config;
            }
        }
    }

    return null;
}

/**
 * @return array{ok: true, data: array<string, mixed>, locale: string}|array{ok: false, message: string, locale: string}
 */
function sanitize_body(mixed $raw): array
{
    $locale = resolve_locale(
        is_array($raw) && array_key_exists('locale', $raw) ? $raw['locale'] : null
    );

    if (!is_array($raw)) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
        ];
    }

    $eventType = null;
    if (isset($raw['eventType']) && is_string($raw['eventType']) && in_array($raw['eventType'], EVENT_TYPES, true)) {
        $eventType = $raw['eventType'];
    }

    $guestRange = null;
    if (isset($raw['guestRange']) && is_string($raw['guestRange']) && in_array($raw['guestRange'], GUEST_RANGES, true)) {
        $guestRange = $raw['guestRange'];
    }

    if ($eventType === null) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Nieprawidłowy typ wydarzenia.', 'Invalid event type.'),
        ];
    }
    if ($guestRange === null) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Nieprawidłowa liczba gości.', 'Invalid guest range.'),
        ];
    }

    if (!isset($raw['spaces']) || !is_array($raw['spaces'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Wybierz przynajmniej jedną strefę.', 'Select at least one space.'),
        ];
    }
    $spaces = [];
    foreach ($raw['spaces'] as $id) {
        if (is_string($id) && in_array($id, SPACE_IDS, true) && !in_array($id, $spaces, true)) {
            $spaces[] = $id;
        }
        if (count($spaces) >= 4) {
            break;
        }
    }
    if ($spaces === []) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Wybierz przynajmniej jedną strefę.', 'Select at least one space.'),
        ];
    }

    if (!isset($raw['extras']) || !is_array($raw['extras'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
        ];
    }
    $extras = [];
    foreach ($raw['extras'] as $id) {
        if (is_string($id) && in_array($id, EXTRA_IDS, true) && !in_array($id, $extras, true)) {
            $extras[] = $id;
        }
        if (count($extras) >= 4) {
            break;
        }
    }

    $flexibleDate = ($raw['flexibleDate'] ?? false) === true;
    $flexibleHours = ($raw['flexibleHours'] ?? false) === true;
    $siteVisitRequested = ($raw['siteVisitRequested'] ?? false) === true;
    $consent = ($raw['consent'] ?? false) === true;

    $preferredDate = '';
    if (isset($raw['preferredDate']) && is_string($raw['preferredDate'])) {
        $preferredDate = strip_control_chars(trim($raw['preferredDate']));
        if (mb_strlen($preferredDate) > 32) {
            return [
                'ok' => false,
                'locale' => $locale,
                'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
            ];
        }
    }

    $preferredHours = '';
    if (isset($raw['preferredHours']) && is_string($raw['preferredHours'])) {
        $preferredHours = strip_control_chars(trim($raw['preferredHours']));
        if (mb_strlen($preferredHours) > 60) {
            return [
                'ok' => false,
                'locale' => $locale,
                'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
            ];
        }
    }

    if (!$flexibleDate && $preferredDate === '') {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg(
                $locale,
                'Podaj datę albo zaznacz termin elastyczny.',
                'Provide a date or mark the date as flexible.'
            ),
        ];
    }
    if (!$flexibleHours && $preferredHours === '') {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg(
                $locale,
                'Podaj preferowane godziny albo zaznacz godziny elastyczne.',
                'Provide preferred hours or mark hours as flexible.'
            ),
        ];
    }

    if (!isset($raw['fullName']) || !is_string($raw['fullName'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj imię i nazwisko.', 'Enter your full name.'),
        ];
    }
    $fullName = strip_control_chars(trim($raw['fullName']));
    if ($fullName === '' || mb_strlen($fullName) > 120) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj imię i nazwisko.', 'Enter your full name.'),
        ];
    }

    $organization = '';
    if (isset($raw['organization']) && is_string($raw['organization'])) {
        $organization = strip_control_chars(trim($raw['organization']));
        if (mb_strlen($organization) > 150) {
            return [
                'ok' => false,
                'locale' => $locale,
                'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
            ];
        }
    }

    if (!isset($raw['email']) || !is_string($raw['email'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj poprawny e-mail.', 'Enter a valid email.'),
        ];
    }
    $email = strip_control_chars(trim($raw['email']));
    if ($email === '' || mb_strlen($email) > 254 || !is_valid_email($email)) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj poprawny e-mail.', 'Enter a valid email.'),
        ];
    }

    if (!isset($raw['phone']) || !is_string($raw['phone'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj numer telefonu.', 'Enter a phone number.'),
        ];
    }
    $phone = strip_control_chars(trim($raw['phone']));
    $digits = preg_replace('/\D/', '', $phone) ?? '';
    if ($phone === '' || mb_strlen($phone) > 30 || strlen($digits) < 9) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Podaj numer telefonu.', 'Enter a phone number.'),
        ];
    }

    if (!isset($raw['notes']) || !is_string($raw['notes'])) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Nieprawidłowy format danych.', 'Invalid request data.'),
        ];
    }
    $notes = trim($raw['notes']);
    if (mb_strlen($notes) > 2000) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Notatka jest zbyt długa.', 'Notes are too long.'),
        ];
    }

    if (!$consent) {
        return [
            'ok' => false,
            'locale' => $locale,
            'message' => msg($locale, 'Wymagana zgoda na kontakt.', 'Consent to contact is required.'),
        ];
    }

    return [
        'ok' => true,
        'locale' => $locale,
        'data' => [
            'eventType' => $eventType,
            'guestRange' => $guestRange,
            'spaces' => $spaces,
            'extras' => $extras,
            'preferredDate' => $flexibleDate ? '' : $preferredDate,
            'flexibleDate' => $flexibleDate,
            'preferredHours' => $flexibleHours ? '' : $preferredHours,
            'flexibleHours' => $flexibleHours,
            'siteVisitRequested' => $siteVisitRequested,
            'fullName' => $fullName,
            'organization' => $organization,
            'email' => $email,
            'phone' => $phone,
            'notes' => $notes,
            'consent' => true,
        ],
    ];
}

/**
 * @param array<string, mixed> $data
 */
function build_brief_text(array $data, string $locale): string
{
    $labelsPl = [
        'header' => 'Zapytanie o wynajem — Hala Radość',
        'type' => 'Typ wydarzenia',
        'guests' => 'Liczba gości',
        'zones' => 'Strefy',
        'extras' => 'Dodatki',
        'date' => 'Termin',
        'hours' => 'Godziny',
        'siteVisit' => 'Wizyta lokalowa',
        'contact' => 'Kontakt',
        'organization' => 'Organizacja',
        'email' => 'E-mail',
        'phone' => 'Telefon',
        'notes' => 'Notatki',
        'flexibleDate' => 'Termin elastyczny',
        'flexibleHours' => 'Godziny elastyczne',
        'yes' => 'Tak',
        'no' => 'Nie',
        'none' => 'Brak',
        'notSpecified' => 'Nie podano',
    ];
    $labelsEn = [
        'header' => 'Venue hire inquiry — Hala Radość',
        'type' => 'Event type',
        'guests' => 'Guest count',
        'zones' => 'Spaces',
        'extras' => 'Extras',
        'date' => 'Date',
        'hours' => 'Hours',
        'siteVisit' => 'Site visit',
        'contact' => 'Contact',
        'organization' => 'Organization',
        'email' => 'Email',
        'phone' => 'Phone',
        'notes' => 'Notes',
        'flexibleDate' => 'Flexible date',
        'flexibleHours' => 'Flexible hours',
        'yes' => 'Yes',
        'no' => 'No',
        'none' => 'None',
        'notSpecified' => 'Not specified',
    ];
    $L = $locale === 'en' ? $labelsEn : $labelsPl;

    $eventLabels = [
        'konferencja' => $locale === 'en' ? 'Conference / Congress' : 'Konferencja / Kongres',
        'koncert' => $locale === 'en' ? 'Concert / Show' : 'Koncert / Widowisko',
        'szkolenie' => $locale === 'en' ? 'Training / Workshops' : 'Szkolenie / Warsztaty',
        'firmowy' => $locale === 'en' ? 'Corporate event / Integration' : 'Event firmowy / Integracja',
        'gala' => $locale === 'en' ? 'Banquet / Special occasion' : 'Bankiet / Wydarzenie okolicznościowe',
        'wystawa' => $locale === 'en' ? 'Exhibition / Other event' : 'Wystawa / Inne wydarzenie',
    ];
    $guestLabels = [
        'do-50' => 'do 50',
        '50-150' => '51–150',
        '150-250' => '151–250',
        '250-plus' => '250+',
    ];
    $spaceLabels = [
        'sala-glowna' => $locale === 'en' ? 'Main Concert Hall' : 'Sala Koncertowa',
        'sale-konferencyjne' => $locale === 'en' ? 'Conference rooms' : 'Sale Konferencyjne',
        'foyer' => $locale === 'en' ? 'Foyer / Expo' : 'Foyer / Strefa Expo',
        'kawiarnia' => $locale === 'en' ? 'Café / Coffee break' : 'Kawiarnia / Przerwa kawowa',
    ];
    $extraLabels = [
        'naglosnienie' => $locale === 'en' ? 'Sound & lighting' : 'Nagłośnienie i oświetlenie',
        'obsluga' => $locale === 'en' ? 'Technical crew' : 'Obsługa techniczna / realizator',
        'streaming' => $locale === 'en' ? 'Online streaming' : 'Transmisja online / streaming',
        'catering' => $locale === 'en' ? 'Catering support' : 'Wsparcie cateringowe',
    ];

    /** @var list<string> $spaces */
    $spaces = $data['spaces'] ?? [];
    /** @var list<string> $extras */
    $extras = $data['extras'] ?? [];

    $spacesText = $spaces === []
        ? $L['notSpecified']
        : implode(', ', array_map(static fn(string $id): string => $spaceLabels[$id] ?? $id, $spaces));
    $extrasText = $extras === []
        ? $L['none']
        : implode(', ', array_map(static fn(string $id): string => $extraLabels[$id] ?? $id, $extras));

    $date = !empty($data['flexibleDate'])
        ? $L['flexibleDate']
        : ((string) ($data['preferredDate'] ?? '') ?: $L['notSpecified']);
    $hours = !empty($data['flexibleHours'])
        ? $L['flexibleHours']
        : ((string) ($data['preferredHours'] ?? '') ?: $L['notSpecified']);

    $eventType = (string) ($data['eventType'] ?? '');
    $guestRange = (string) ($data['guestRange'] ?? '');

    return implode("\n", [
        $L['header'],
        '============================================',
        $L['type'] . ': ' . ($eventLabels[$eventType] ?? $eventType),
        $L['guests'] . ': ' . ($guestLabels[$guestRange] ?? $guestRange),
        $L['zones'] . ': ' . $spacesText,
        $L['extras'] . ': ' . $extrasText,
        $L['date'] . ': ' . $date,
        $L['hours'] . ': ' . $hours,
        $L['siteVisit'] . ': ' . (!empty($data['siteVisitRequested']) ? $L['yes'] : $L['no']),
        '',
        $L['contact'] . ': ' . ((string) ($data['fullName'] ?? '') ?: '—'),
        $L['organization'] . ': ' . ((string) ($data['organization'] ?? '') ?: '—'),
        $L['email'] . ': ' . ((string) ($data['email'] ?? '') ?: '—'),
        $L['phone'] . ': ' . ((string) ($data['phone'] ?? '') ?: '—'),
        $L['notes'] . ': ' . ((string) ($data['notes'] ?? '') ?: '—'),
    ]);
}

// --- Request handling ---

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['ok' => false, 'message' => 'Method Not Allowed'], 405);
}

$config = load_mail_config();
if ($config === null) {
    json_response(['ok' => false, 'message' => 'Internal Server Error'], 500);
}

$allowedOrigins = $config['allowed_origins'] ?? [];
if (!is_array($allowedOrigins)) {
    $allowedOrigins = [];
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!is_string($origin) || $origin === '' || !is_allowed_origin($origin, $allowedOrigins)) {
    json_response(['ok' => false, 'message' => 'Forbidden.'], 403);
}

$rate = check_rate_limit(client_ip());
if ($rate['limited']) {
    json_response(
        [
            'ok' => false,
            'message' => msg('pl', 'Zbyt wiele zapytań. Spróbuj ponownie za chwilę.', 'Too many requests. Please try again shortly.'),
        ],
        429,
        ['Retry-After' => (string) $rate['retry_after']]
    );
}

$rawText = file_get_contents('php://input');
if ($rawText === false) {
    json_response(['ok' => false, 'message' => 'Nieprawidłowy format danych.'], 400);
}

if (strlen($rawText) > MAX_BODY_BYTES) {
    json_response(['ok' => false, 'message' => 'Payload Too Large'], 413);
}

try {
    $parsed = json_decode($rawText, true, 32, JSON_THROW_ON_ERROR);
} catch (Throwable) {
    json_response(['ok' => false, 'message' => 'Nieprawidłowy format danych.'], 400);
}

$earlyLocale = resolve_locale(
    is_array($parsed) && array_key_exists('locale', $parsed) ? $parsed['locale'] : null
);

// Honeypot — silent success
if (is_array($parsed)) {
    $website = $parsed['website'] ?? null;
    if (is_string($website) && trim($website) !== '') {
        json_response(['ok' => true, 'demo' => false]);
    }

    $startedAt = $parsed['formStartedAt'] ?? null;
    if (is_int($startedAt) || (is_float($startedAt) && is_finite($startedAt))) {
        $startedMs = (int) $startedAt;
        $nowMs = (int) floor(microtime(true) * 1000);
        if (($nowMs - $startedMs) < MIN_FILL_MS) {
            json_response(
                [
                    'ok' => false,
                    'message' => msg(
                        $earlyLocale,
                        'Formularz wysłano zbyt szybko. Spróbuj ponownie.',
                        'Form submitted too quickly. Please try again.'
                    ),
                ],
                429
            );
        }
    }
}

$sanitized = sanitize_body($parsed);
if (!$sanitized['ok']) {
    json_response(['ok' => false, 'message' => $sanitized['message']], 400);
}

/** @var array<string, mixed> $data */
$data = $sanitized['data'];
$locale = $sanitized['locale'];
$brief = build_brief_text($data, $locale);

$autoload = __DIR__ . '/vendor/autoload.php';
if (!is_file($autoload)) {
    json_response(
        [
            'ok' => false,
            'message' => msg(
                $locale,
                'Nie udało się wysłać wiadomości. Spróbuj później.',
                'Could not send the message. Please try again later.'
            ),
        ],
        502
    );
}

require_once $autoload;

$smtpHost = isset($config['smtp_host']) && is_string($config['smtp_host']) ? $config['smtp_host'] : '';
$smtpPort = isset($config['smtp_port']) ? (int) $config['smtp_port'] : 465;
$smtpSecure = isset($config['smtp_secure']) && is_string($config['smtp_secure']) ? $config['smtp_secure'] : 'ssl';
$smtpUser = isset($config['smtp_user']) && is_string($config['smtp_user']) ? $config['smtp_user'] : '';
$smtpPass = isset($config['smtp_pass']) && is_string($config['smtp_pass']) ? $config['smtp_pass'] : '';
$fromEmail = isset($config['from_email']) && is_string($config['from_email'])
    ? strip_control_chars($config['from_email'])
    : 'kontakt@halaradosc.pl';
$fromName = isset($config['from_name']) && is_string($config['from_name'])
    ? strip_control_chars($config['from_name'])
    : 'Hala Radość';

$recipientsRaw = $config['recipients'] ?? [];
$recipients = [];
if (is_array($recipientsRaw)) {
    foreach ($recipientsRaw as $r) {
        if (is_string($r)) {
            $clean = strip_control_chars(trim($r));
            if ($clean !== '' && is_valid_email($clean)) {
                $recipients[] = $clean;
            }
        }
    }
}

if ($smtpHost === '' || $smtpUser === '' || $smtpPass === '' || $recipients === []) {
    json_response(
        [
            'ok' => false,
            'message' => msg(
                $locale,
                'Nie udało się wysłać wiadomości. Spróbuj później.',
                'Could not send the message. Please try again later.'
            ),
        ],
        502
    );
}

$replyTo = strip_control_chars((string) $data['email']);
$subjectName = strip_control_chars((string) $data['fullName']);
$subject = 'Zapytanie o wynajem — ' . $subjectName;

try {
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPass;
    $mail->Port = $smtpPort;

    if ($smtpSecure === 'tls') {
        $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    } else {
        $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
    }

    $mail->setFrom($fromEmail, $fromName);
    $mail->addReplyTo($replyTo, $subjectName);

    foreach ($recipients as $to) {
        $mail->addAddress($to);
    }

    $mail->isHTML(false);
    $mail->Subject = $subject;
    $mail->Body = $brief;

    $mail->send();
    json_response(['ok' => true, 'demo' => false]);
} catch (\Throwable) {
    json_response(
        [
            'ok' => false,
            'message' => msg(
                $locale,
                'Nie udało się wysłać wiadomości. Spróbuj później.',
                'Could not send the message. Please try again later.'
            ),
        ],
        502
    );
}
