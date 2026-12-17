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

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
              className="group block w-full rounded-[2px] text-left focus-visible:outline-offset-4"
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
                <div className="mt-3">
                  <p className="text-xs tracking-[0.08em] text-brick uppercase">
                    {copy.categoryLabel}
                  </p>
                  <h2 className="font-display mt-1.5 text-lg font-semibold text-ink md:text-xl">
                    {copy.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {copy.summary}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amarant transition-colors group-hover:text-amarant-hover">
                    <Images className="size-4" aria-hidden />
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
