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

        <div className="mt-10">
          <HomeGallery />
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {spaces.map((space) => {
            const name = localize(space.name, locale);
            const description = localize(space.description, locale);
            const objectClassName = spacesById[space.id]?.image.objectClassName;
            return (
              <Link
                key={space.id}
                href={`/przestrzenie/${space.id}`}
                className="group block focus-visible:outline-offset-4"
              >
                <article>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-iron">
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
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-ink md:text-2xl">
                    {name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                    {description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amarant transition-colors group-hover:text-amarant-hover">
                    {t.home.spacesGrid.exploreCta}
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
