"use client";

import Image from "next/image";
import Link from "next/link";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cmsRealizationToRealization } from "@/lib/cms-adapters";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { firstSentence } from "@/lib/utils";

export function RealizationsPreview() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const items = content.realizations
    .filter((item) => item.published)
    .slice(0, 3)
    .map((item) => cmsRealizationToRealization(item, locale));
  const descriptionPhrases =
    locale === "pl"
      ? [
          "Poznaj nasze dotychczasowe realizacje i zainspiruj się możliwościami, jakie oferujemy.",
        ]
      : ["Explore our past events and get inspired."];

  return (
    <section
      id="realizacje-preview"
      className="section-anchor bg-paper pb-6 md:pb-8"
      aria-labelledby="realizacje-preview-title"
    >
      <div className="container-site">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="realizacje-preview-title"
            title={t.home.realizationsPreview.title}
            description={
              <EmphasizedText
                text={t.home.realizationsPreview.description}
                phrases={descriptionPhrases}
              />
            }
          />
          <Button href="/realizacje" variant="secondary" className="shrink-0">
            {t.home.realizationsPreview.cta}
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const copy = t.realizations.items[item.id] ?? {
              categoryLabel: item.categoryLabel,
              title: item.title,
              summary: item.summary,
            };
            return (
              <Link
                key={item.id}
                href="/realizacje"
                className="group block focus-visible:outline-offset-4"
              >
                <article>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized={item.image.src.startsWith("data:")}
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] tracking-[0.08em] text-brick uppercase">
                    {copy.categoryLabel}
                  </p>
                  <h3 className="font-display mt-1 text-base font-semibold text-ink md:text-lg">
                    {copy.title}
                  </h3>
                  {copy.summary ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted md:text-sm">
                      {firstSentence(copy.summary)}
                    </p>
                  ) : null}
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
