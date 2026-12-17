"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";

export function HomeOrganizeCta() {
  const { t } = useLanguage();
  const copy = t.home.organizeCta;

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
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        <Button href="/wynajem" variant="primary" className="mt-8">
          {copy.cta}
        </Button>
      </div>
    </section>
  );
}
