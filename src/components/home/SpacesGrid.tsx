"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HomeGallery } from "@/components/home/HomeGallery";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getVisibleCmsSpaces } from "@/lib/cms-adapters";
import { localize } from "@/lib/cms-messages";
import { spacesById } from "@/data/spaces";
import { cn } from "@/lib/utils";

export function SpacesGrid() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const spaces = getVisibleCmsSpaces(content);
  const descriptionPhrases =
    locale === "pl"
      ? [
          "Odkryj nasze przestrzenie i znajdź miejsce idealne do realizacji swoich pomysłów.",
        ]
      : [
          "Explore our spaces and find the ideal setting for your ideas.",
        ];

  return (
    <section
      id="przestrzenie"
      className="section-anchor scroll-mt-header bg-warm-white"
      aria-labelledby="przestrzenie-title"
    >
      <div className="container-site">
        <SectionHeading
          id="przestrzenie-title"
          title={t.home.spacesGrid.title}
          description={
            <EmphasizedText
              text={t.home.spacesGrid.description}
              phrases={descriptionPhrases}
            />
          }
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {spaces.map((space) => {
            const name = localize(space.name, locale);
            const objectClassName = spacesById[space.id]?.image.objectClassName;
            return (
              <Link
                key={space.id}
                href={`/przestrzenie/${space.id}`}
                className="group block focus-visible:outline-offset-4"
              >
                <article className="relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[2px] bg-iron sm:aspect-[4/3]">
                  <Image
                    src={space.image.src}
                    alt={localize(space.image.alt, locale)}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    unoptimized={space.image.src.startsWith("data:")}
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                      objectClassName,
                    )}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                    aria-hidden
                  />
                  <div className="relative p-5 md:p-6">
                    <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                      {name}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/90">
                      {t.home.spacesGrid.tileDescriptions[space.id]}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 rounded-[2px] bg-amarant px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-amarant-hover">
                      {t.home.spacesGrid.exploreCta}
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>

        <div className="mt-4">
          <HomeGallery />
        </div>
      </div>
    </section>
  );
}
