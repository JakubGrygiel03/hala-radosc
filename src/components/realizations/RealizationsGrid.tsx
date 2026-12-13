"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  realizationCategories,
  realizations,
  type RealizationCategory,
} from "@/data/realizations";
import { cn } from "@/lib/utils";

export function RealizationsGrid() {
  const [filter, setFilter] = useState<"wszystkie" | RealizationCategory>(
    "wszystkie",
  );

  const items = useMemo(() => {
    if (filter === "wszystkie") return realizations;
    return realizations.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      <div
        className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border-light"
        role="group"
        aria-label="Filtr kategorii realizacji"
      >
        {realizationCategories.map((category) => {
          const active = filter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={cn(
                "border-b-2 pb-3 text-sm font-medium transition-colors",
                active
                  ? "border-amarant text-ink"
                  : "border-transparent text-muted hover:text-ink",
              )}
              aria-pressed={active}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        {items.map((item, index) => (
          <article
            key={item.id}
            className={cn(index === 0 && filter === "wszystkie" && "sm:col-span-2")}
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-[2px]",
                index === 0 && filter === "wszystkie"
                  ? "aspect-[16/9]"
                  : "aspect-[4/3]",
              )}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4">
              <p className="text-xs tracking-[0.08em] text-brick uppercase">
                {item.categoryLabel} · {item.scale}
              </p>
              <h2 className="font-display mt-2 text-xl font-semibold text-ink md:text-2xl">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.summary}
              </p>
              <p className="mt-4 text-xs text-muted">
                <span className="font-semibold text-ink">Format: </span>
                {item.format}
              </p>
              <p className="mt-1 text-xs text-muted">
                <span className="font-semibold text-ink">Strefy: </span>
                {item.zones.join(", ")}
              </p>
              <Link
                href={`/kontakt?typ=${item.inquiryEventType}#konfigurator`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amarant hover:text-amarant-hover"
              >
                Zorganizuj podobne wydarzenie
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="mt-10 text-center text-muted">
          Brak realizacji w tej kategorii.
        </p>
      ) : null}
    </div>
  );
}
