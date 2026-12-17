"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { EmphasizedText } from "@/components/ui/EmphasizedText";

export function HomeOrganizeCta() {
  const { t, locale } = useLanguage();
  const copy = t.home.organizeCta;
  const phrasesByIndex: string[][] =
    locale === "pl"
      ? [
          [
            "Szukasz wyjątkowej przestrzeni na konferencję, szkolenie, spotkanie biznesowe, koncert lub wydarzenie o zupełnie innym charakterze?",
          ],
          [],
          ["Wypełnij formularz kontaktowy i opowiedz nam o swoich planach."],
        ]
      : [
          [
            "Looking for a distinctive space for a conference, training session, business meeting, concert, or something entirely different?",
          ],
          [],
          ["Fill in the contact form and tell us about your plans."],
        ];

  return (
    <section
      className="section-pad bg-paper"
      aria-labelledby="home-organize-title"
    >
      <div className="container-site max-w-3xl">
        <h2
          id="home-organize-title"
          className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] text-ink"
        >
          {copy.title}
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-muted md:text-lg">
          {copy.paragraphs.map((paragraph, index) => (
            <p key={paragraph.slice(0, 48)}>
              <EmphasizedText
                text={paragraph}
                phrases={phrasesByIndex[index] ?? []}
              />
            </p>
          ))}
        </div>
        <Button href="/wynajem" variant="primary" className="mt-8">
          {copy.cta}
        </Button>
      </div>
    </section>
  );
}
