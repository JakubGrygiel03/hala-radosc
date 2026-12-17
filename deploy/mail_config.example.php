<?php
/**
 * Wzór konfiguracji SMTP dla public/api/inquiry.php
 *
 * 1. Skopiuj ten plik na serwer dhosting.pl jako:
 *    ~/private/hala_mail_config.php
 *    (POZA public_html — nigdy w katalogu WWW)
 * 2. Uzupełnij smtp_pass hasłem skrzynki kontakt@halaradosc.pl
 * 3. Dostosuj recipients i allowed_origins w razie potrzeby
 *
 * NIE COMMITUJ pliku z prawdziwym hasłem!
 */
declare(strict_types=1);

return [
    'smtp_host' => 'mail.dhosting.pl',
    // 465 = SSL, 587 = STARTTLS
    'smtp_port' => 465,
    // 'ssl' (port 465) lub 'tls' (port 587)
    'smtp_secure' => 'ssl',
    'smtp_user' => 'kontakt@halaradosc.pl',
    // Uzupełnij hasłem skrzynki — NIGDY nie commituj prawdziwego hasła
    'smtp_pass' => '',
    'from_email' => 'kontakt@halaradosc.pl',
    'from_name' => 'Hala Radość',
    /**
     * Adresaci powiadomień z formularza.
     * Przy włączonym przekierowaniu z kopią w panelu dhosting.pl
     * wystarczy ['kontakt@halaradosc.pl'].
     * Bez przekierowania wpisz oba:
     * ['kontakt@halaradosc.pl', 'halaradosc@gmail.com']
     */
    'recipients' => ['kontakt@halaradosc.pl'],
    'allowed_origins' => [
        'https://halaradosc.pl',
        'https://www.halaradosc.pl',
        'https://nowa.halaradosc.pl',
    ],
];
