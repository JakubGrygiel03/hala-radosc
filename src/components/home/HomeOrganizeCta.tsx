"use client";

import Image from "next/image";
import { useLanguage } from "@/components/i18n/LanguageProvider";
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

  const title = copy.title.replace(
    / w Hali Radość!?\s*$/,
    (match) => match.replace(" w ", " w\u00a0"),
  );

  const imageAlt =
    locale === "en"
      ? "Welcome to Hala Radość — guests at the entrance"
      : "Witamy w Hali Radość — goście przy wejściu";

  return (
    <section
      className="section-anchor bg-paper py-6 md:py-8"
      aria-labelledby="home-organize-title"
    >
      <div className="container-site grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <div>
          <h2
            id="home-organize-title"
            className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] text-balance text-ink lg:text-[clamp(1.7rem,2.2vw,2.35rem)] lg:leading-[1.15]"
          >
            {title}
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
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
          <Image
            src="/images/hero/powitanie-w-hali.webp"
            alt={imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-[center_35%]"
          />
        </div>
      </div>
    </section>
  );
}
