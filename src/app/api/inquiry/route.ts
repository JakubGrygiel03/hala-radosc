import { NextResponse } from "next/server";
import {
  buildBriefText,
  eventTypeOptions,
  extraNeedOptions,
  guestRangeOptions,
  type ExtraNeed,
  type GuestRange,
  type InquiryEventType,
  type InquiryFormData,
} from "@/data/inquiry";
import type { Locale } from "@/data/i18n";
import { contact } from "@/data/contact";
import { isSpaceId, type SpaceId } from "@/data/spaces";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_FILL_MS = 2500;
const FETCH_TIMEOUT_MS = 8000;

const EXTRA_IDS = new Set(extraNeedOptions.map((o) => o.id));

/** In-memory rate limiter — per instance (defense-in-depth). */
const rateLimitByIp = new Map<string, number[]>();

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]/g, "");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function resolveLocale(raw: unknown): Locale {
  return raw === "en" ? "en" : "pl";
}

function msg(locale: Locale, pl: string, en: string) {
  return locale === "en" ? en : pl;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneAndCheckRateLimit(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitByIp.get(ip) ?? []).filter((t) => t > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
    );
    rateLimitByIp.set(ip, recent);
    return { limited: true, retryAfterSec };
  }

  recent.push(now);
  rateLimitByIp.set(ip, recent);

  // Opportunistic cleanup of stale IPs
  if (rateLimitByIp.size > 500) {
    for (const [key, times] of rateLimitByIp) {
      const kept = times.filter((t) => t > windowStart);
      if (kept.length === 0) rateLimitByIp.delete(key);
      else rateLimitByIp.set(key, kept);
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function isAllowedOrigin(originHeader: string): boolean {
  let host: string;
  try {
    host = new URL(originHeader).hostname.toLowerCase();
  } catch {
    return false;
  }

  if (host === "halaradosc.pl" || host === "www.halaradosc.pl") return true;
  if (host.endsWith(".vercel.app")) return true;

  const extra = process.env.ALLOWED_ORIGINS;
  if (extra) {
    for (const entry of extra.split(",")) {
      const allowed = entry.trim().toLowerCase();
      if (!allowed) continue;
      try {
        const allowedHost = allowed.includes("://")
          ? new URL(allowed).hostname.toLowerCase()
          : allowed;
        if (host === allowedHost) return true;
      } catch {
        if (host === allowed) return true;
      }
    }
  }

  return false;
}

type SanitizeResult =
  | { ok: true; data: InquiryFormData; locale: Locale }
  | { ok: false; message: string; locale: Locale };

function readBoundedString(
  value: unknown,
  maxLen: number,
  options: { stripControls: boolean; allowEmpty?: boolean },
): string | null {
  if (typeof value !== "string") return null;
  let next = value.trim();
  if (options.stripControls) {
    next = stripControlChars(next);
  }
  if (next.length > maxLen) return null;
  if (!options.allowEmpty && next.length === 0) return null;
  return next;
}

function sanitizeBody(raw: unknown): SanitizeResult {
  const locale = resolveLocale(
    raw && typeof raw === "object" && "locale" in raw
      ? (raw as { locale?: unknown }).locale
      : undefined,
  );

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Nieprawidłowy format danych.", "Invalid request data."),
    };
  }

  const body = raw as Record<string, unknown>;

  const eventType =
    typeof body.eventType === "string" &&
    eventTypeOptions.some((o) => o.id === body.eventType)
      ? (body.eventType as InquiryEventType)
      : null;

  const guestRange =
    typeof body.guestRange === "string" &&
    guestRangeOptions.some((o) => o.id === body.guestRange)
      ? (body.guestRange as GuestRange)
      : null;

  if (!eventType) {
    return {
      ok: false,
      locale,
      message: msg(
        locale,
        "Nieprawidłowy typ wydarzenia.",
        "Invalid event type.",
      ),
    };
  }
  if (!guestRange) {
    return {
      ok: false,
      locale,
      message: msg(
        locale,
        "Nieprawidłowa liczba gości.",
        "Invalid guest range.",
      ),
    };
  }

  if (!Array.isArray(body.spaces)) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Wybierz przynajmniej jedną strefę.", "Select at least one space."),
    };
  }
  const spaces = body.spaces
    .filter((id): id is string => typeof id === "string")
    .filter((id): id is SpaceId => isSpaceId(id))
    .slice(0, 4);
  if (spaces.length === 0) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Wybierz przynajmniej jedną strefę.", "Select at least one space."),
    };
  }

  if (!Array.isArray(body.extras)) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Nieprawidłowy format danych.", "Invalid request data."),
    };
  }
  const extras = body.extras
    .filter((id): id is string => typeof id === "string")
    .filter((id): id is ExtraNeed => EXTRA_IDS.has(id as ExtraNeed))
    .slice(0, 4);

  const flexibleDate = body.flexibleDate === true;
  const flexibleHours = body.flexibleHours === true;
  const siteVisitRequested = body.siteVisitRequested === true;
  const consent = body.consent === true;

  const preferredDate =
    readBoundedString(body.preferredDate ?? "", 32, {
      stripControls: true,
      allowEmpty: true,
    }) ?? "";
  const preferredHours =
    readBoundedString(body.preferredHours ?? "", 60, {
      stripControls: true,
      allowEmpty: true,
    }) ?? "";

  if (!flexibleDate && !preferredDate) {
    return {
      ok: false,
      locale,
      message: msg(
        locale,
        "Podaj datę albo zaznacz termin elastyczny.",
        "Provide a date or mark the date as flexible.",
      ),
    };
  }
  if (!flexibleHours && !preferredHours) {
    return {
      ok: false,
      locale,
      message: msg(
        locale,
        "Podaj preferowane godziny albo zaznacz godziny elastyczne.",
        "Provide preferred hours or mark hours as flexible.",
      ),
    };
  }

  const fullName = readBoundedString(body.fullName, 120, {
    stripControls: true,
  });
  if (!fullName) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Podaj imię i nazwisko.", "Enter your full name."),
    };
  }

  const organization =
    readBoundedString(body.organization ?? "", 150, {
      stripControls: true,
      allowEmpty: true,
    }) ?? "";

  const email = readBoundedString(body.email, 254, { stripControls: true });
  if (!email || !isValidEmail(email)) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Podaj poprawny e-mail.", "Enter a valid email."),
    };
  }

  const phone = readBoundedString(body.phone, 30, { stripControls: true });
  if (!phone || phone.replace(/\D/g, "").length < 9) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Podaj numer telefonu.", "Enter a phone number."),
    };
  }

  if (typeof body.notes !== "string") {
    return {
      ok: false,
      locale,
      message: msg(locale, "Nieprawidłowy format danych.", "Invalid request data."),
    };
  }
  const notes = body.notes.trim();
  if (notes.length > 2000) {
    return {
      ok: false,
      locale,
      message: msg(locale, "Notatka jest zbyt długa.", "Notes are too long."),
    };
  }

  if (!consent) {
    return {
      ok: false,
      locale,
      message: msg(
        locale,
        "Wymagana zgoda na kontakt.",
        "Consent to contact is required.",
      ),
    };
  }

  const data: InquiryFormData = {
    eventType,
    guestRange,
    spaces,
    extras,
    preferredDate: flexibleDate ? "" : preferredDate,
    flexibleDate,
    preferredHours: flexibleHours ? "" : preferredHours,
    flexibleHours,
    siteVisitRequested,
    fullName,
    organization,
    email,
    phone,
    notes,
    consent,
  };

  return { ok: true, data, locale };
}

function providerFailure(locale: Locale, status: 502 | 504) {
  return NextResponse.json(
    {
      ok: false,
      message: msg(
        locale,
        status === 504
          ? "Przekroczono czas oczekiwania. Spróbuj później."
          : "Nie udało się wysłać wiadomości. Spróbuj później.",
        status === 504
          ? "Request timed out. Please try again later."
          : "Could not send the message. Please try again later.",
      ),
    },
    { status },
  );
}

/**
 * Endpoint gotowy na Resend / Web3Forms.
 * Bez klucza API działa w trybie demo (ok: true, demo: true).
 *
 * Produkcja:
 * - RESEND_API_KEY + RESEND_TO (lub WEB3FORMS_ACCESS_KEY)
 *
 * // TODO_DHOSTING: w Etapie 5 skonfigurować równoległą wysyłkę na kontakt@halaradosc.pl i halaradosc@gmail.com
 */
export async function POST(request: Request) {
  // Origin check (production only, when Origin header is present)
  if (process.env.NODE_ENV === "production") {
    const origin = request.headers.get("origin");
    if (origin && !isAllowedOrigin(origin)) {
      return NextResponse.json(
        { ok: false, message: "Forbidden." },
        { status: 403 },
      );
    }
  }

  // Rate limit per IP
  const ip = clientIp(request);
  const rate = pruneAndCheckRateLimit(ip);
  if (rate.limited) {
    const localeHint = "pl";
    return NextResponse.json(
      {
        ok: false,
        message: msg(
          localeHint,
          "Zbyt wiele zapytań. Spróbuj ponownie za chwilę.",
          "Too many requests. Please try again shortly.",
        ),
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Nieprawidłowy format danych." },
      { status: 400 },
    );
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Payload Too Large" },
      { status: 413 },
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText) as unknown;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Nieprawidłowy format danych." },
      { status: 400 },
    );
  }

  const earlyLocale = resolveLocale(
    parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as { locale?: unknown }).locale
      : undefined,
  );

  // Honeypot — silent success, no mail providers
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    const website = (parsed as { website?: unknown }).website;
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: true, demo: false });
    }

    const startedAt = (parsed as { formStartedAt?: unknown }).formStartedAt;
    if (
      typeof startedAt === "number" &&
      Number.isFinite(startedAt) &&
      Date.now() - startedAt < MIN_FILL_MS
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: msg(
            earlyLocale,
            "Formularz wysłano zbyt szybko. Spróbuj ponownie.",
            "Form submitted too quickly. Please try again.",
          ),
        },
        { status: 429 },
      );
    }
  }

  const sanitized = sanitizeBody(parsed);
  if (!sanitized.ok) {
    return NextResponse.json(
      { ok: false, message: sanitized.message },
      { status: 400 },
    );
  }

  const { data, locale } = sanitized;
  const brief = buildBriefText(data, locale);

  const resendKey = process.env.RESEND_API_KEY;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;

  if (resendKey) {
    const to = process.env.RESEND_TO ?? contact.email;
    const from =
      process.env.RESEND_FROM ?? "Hala Radość <onboarding@resend.dev>";
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,
          subject: `Zapytanie o wynajem — ${data.fullName}`,
          text: brief,
        }),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (!response.ok) {
        return providerFailure(locale, 502);
      }

      return NextResponse.json({ ok: true, demo: false });
    } catch (err) {
      const timedOut =
        err instanceof Error &&
        (err.name === "TimeoutError" || err.name === "AbortError");
      return providerFailure(locale, timedOut ? 504 : 502);
    }
  }

  if (web3Key) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `Zapytanie o wynajem — ${data.fullName}`,
          from_name: data.fullName,
          email: data.email,
          message: brief,
        }),
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (!response.ok) {
        return providerFailure(locale, 502);
      }

      return NextResponse.json({ ok: true, demo: false });
    } catch (err) {
      const timedOut =
        err instanceof Error &&
        (err.name === "TimeoutError" || err.name === "AbortError");
      return providerFailure(locale, timedOut ? 504 : 502);
    }
  }

  // Demo mode — neutral copy, no env var names
  return NextResponse.json({
    ok: true,
    demo: true,
    brief,
    message: msg(
      locale,
      "Tryb demonstracyjny: skopiuj brief lub otwórz mailto.",
      "Demo mode: copy the brief or open mailto.",
    ),
  });
}
