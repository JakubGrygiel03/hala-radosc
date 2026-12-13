import { NextResponse } from "next/server";
import {
  buildBriefText,
  eventTypeOptions,
  guestRangeOptions,
  type InquiryFormData,
} from "@/data/inquiry";
import { contact } from "@/data/contact";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(body: Partial<InquiryFormData>) {
  if (!body.eventType || !eventTypeOptions.some((o) => o.id === body.eventType)) {
    return "Nieprawidłowy typ wydarzenia.";
  }
  if (!body.guestRange || !guestRangeOptions.some((o) => o.id === body.guestRange)) {
    return "Nieprawidłowa liczba gości.";
  }
  if (!body.spaces || body.spaces.length === 0) {
    return "Wybierz przynajmniej jedną strefę.";
  }
  if (!body.flexibleDate && !body.preferredDate) {
    return "Podaj datę albo zaznacz termin elastyczny.";
  }
  if (!body.fullName?.trim()) return "Podaj imię i nazwisko.";
  if (!body.email?.trim() || !isValidEmail(body.email)) {
    return "Podaj poprawny e-mail.";
  }
  if (!body.phone?.trim() || body.phone.replace(/\D/g, "").length < 9) {
    return "Podaj numer telefonu.";
  }
  if (!body.consent) return "Wymagana zgoda na kontakt.";
  return null;
}

/**
 * Endpoint gotowy na Resend / Web3Forms.
 * Bez klucza API działa w trybie demo (ok: true, demo: true).
 *
 * Produkcja:
 * - RESEND_API_KEY + RESEND_TO (lub WEB3FORMS_ACCESS_KEY)
 */
export async function POST(request: Request) {
  let body: Partial<InquiryFormData>;
  try {
    body = (await request.json()) as Partial<InquiryFormData>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Nieprawidłowy format danych." },
      { status: 400 },
    );
  }

  const error = validate(body);
  if (error) {
    return NextResponse.json({ ok: false, message: error }, { status: 400 });
  }

  const data = body as InquiryFormData;
  const brief = buildBriefText(data);

  const resendKey = process.env.RESEND_API_KEY;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;

  if (resendKey) {
    const to = process.env.RESEND_TO ?? contact.email;
    const from = process.env.RESEND_FROM ?? "Hala Radość <onboarding@resend.dev>";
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
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "Nie udało się wysłać wiadomości. Spróbuj później.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, demo: false });
  }

  if (web3Key) {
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
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "Nie udało się wysłać wiadomości. Spróbuj później.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, demo: false });
  }

  // Tryb demo — uczciwy fallback do kopiowania / mailto
  return NextResponse.json({
    ok: true,
    demo: true,
    brief,
    message:
      "Tryb demonstracyjny: skopiuj brief lub otwórz mailto. Podłącz RESEND_API_KEY lub WEB3FORMS_ACCESS_KEY, aby wysyłać maile.",
  });
}
