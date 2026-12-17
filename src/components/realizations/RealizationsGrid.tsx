"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Images } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  type Realization,
  type RealizationCategory,
} from "@/data/realizations";
import { cmsRealizationToRealization } from "@/lib/cms-adapters";
import { RealizationGalleryModal } from "@/components/realizations/RealizationGalleryModal";
import { cn } from "@/lib/utils";

type CategoryId = "wszystkie" | RealizationCategory;

const categoryOrder: CategoryId[] = [
  "wszystkie",
  "koncerty",
  "konferencje",
  "bankiety",
  "warsztaty",
  "okolicznosciowe",
  "kultura",
];

/** Krótki opis na kafelku: pełne pierwsze zdanie, bez urywania wielokropkiem. */
function cardSummary(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^[\s\S]*?[.!?…](?=\s|$)/);
  return (match?.[0] ?? trimmed).trim();
}

export function RealizationsGrid() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const realizations = useMemo(
    () =>
      content.realizations
        .filter((item) => item.published)
        .map((item) => cmsRealizationToRealization(item, locale)),
    [content.realizations, locale],
  );
  const [filter, setFilter] = useState<CategoryId>("wszystkie");
  const [activeItem, setActiveItem] = useState<Realization | null>(null);

  const visibleCategories = useMemo(() => {
    const used = new Set(realizations.flatMap((item) => item.categories));
    return categoryOrder.filter(
      (category) => category === "wszystkie" || used.has(category),
    );
  }, [realizations]);

  const items = useMemo(() => {
    if (filter === "wszystkie") return realizations;
    return realizations.filter((item) => item.categories.includes(filter));
  }, [filter, realizations]);

  return (
    <div>
      <div
        className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border-light"
        role="group"
        aria-label={t.realizations.categoryFilterAria}
      >
        {visibleCategories.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                "border-b-2 pb-3 text-sm font-medium transition-colors",
                active
                  ? "border-amarant text-ink"
                  : "border-transparent text-muted hover:text-ink",
              )}
              aria-pressed={active}
            >
              {t.realizations.categories[category]}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 justify-items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const copy = t.realizations.items[item.id] ?? {
            categoryLabel: item.categoryLabel,
            title: item.title,
            summary: item.summary,
          };
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group block w-full max-w-none rounded-[2px] text-left focus-visible:outline-offset-4"
            >
              <article className="h-full">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    unoptimized={item.image.src.startsWith("data:")}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-2.5">
                  <p className="text-[11px] tracking-[0.08em] text-brick uppercase">
                    {copy.categoryLabel}
                  </p>
                  <h2 className="font-display mt-1 text-base font-semibold text-ink md:text-lg">
                    {copy.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted md:text-sm">
                    {cardSummary(copy.summary)}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-amarant transition-colors group-hover:text-amarant-hover">
                    <Images className="size-3.5" aria-hidden />
                    {t.realizations.viewPhotos}
                  </span>
                </div>
              </article>
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="mt-10 text-center text-muted">
          {t.realizations.emptyCategory}
        </p>
      ) : null}

      <RealizationGalleryModal
        item={activeItem}
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
      />
    </div>
  );
}
