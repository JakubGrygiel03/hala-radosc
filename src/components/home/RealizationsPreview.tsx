"use client";

import Image from "next/image";
import Link from "next/link";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cmsRealizationToRealization } from "@/lib/cms-adapters";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function RealizationsPreview() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const items = content.realizations
    .filter((item) => item.published)
    .slice(0, 3)
    .map((item) => cmsRealizationToRealization(item, locale));

  return (
    <section
      id="realizacje-preview"
      className="section-anchor bg-paper"
      aria-labelledby="realizacje-preview-title"
    >
      <div className="container-site">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="realizacje-preview-title"
            title={t.home.realizationsPreview.title}
            description={t.home.realizationsPreview.description}
          />
          <Button href="/realizacje" variant="secondary" className="shrink-0">
            {t.home.realizationsPreview.cta}
          </Button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-iron">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized={item.image.src.startsWith("data:")}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-xs tracking-[0.08em] text-brick uppercase">
                    {copy.categoryLabel}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-semibold text-ink md:text-xl">
                    {copy.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {copy.summary}
                  </p>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
