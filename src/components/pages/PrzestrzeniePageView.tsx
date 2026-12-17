"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getVisibleCmsSpaces } from "@/lib/cms-adapters";
import { localize } from "@/lib/cms-messages";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";

export function PrzestrzeniePageView() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const spaces = getVisibleCmsSpaces(content);

  return (
    <>
      <CinematicHero
        title={t.spacesPage.heroTitle}
        subtitle={t.spacesPage.heroSubtitle}
        image={images.pageHeroes.spaces}
        meta={t.spacesPage.heroMeta}
        actions={
          <Button href="/#konfigurator" variant="primary">
            {t.nav.checkAvailability}
          </Button>
        }
      />

      <section className="bg-paper py-12 md:py-16">
        <div className="container-site">
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
            {spaces.map((space) => {
              const spaceCopy = t.spaceContent[space.id];
              return (
                <Link
                  key={space.id}
                  href={`/przestrzenie/${space.id}`}
                  className="group block focus-visible:outline-offset-4"
                >
                  <article>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-iron shadow-[0_18px_40px_-28px_rgba(18,20,23,0.4)]">
                      <Image
                        src={space.image.src}
                        alt={localize(space.image.alt, locale)}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        unoptimized={space.image.src.startsWith("data:")}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-[0.1em] text-brick uppercase">
                      {spaceCopy?.subtitle}
                    </p>
                    <h2 className="font-display mt-1.5 text-xl font-semibold text-ink md:text-2xl">
                      {spaceCopy?.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-[0.95rem]">
                      {spaceCopy?.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amarant transition-colors group-hover:text-amarant-hover">
                      {t.spacesPage.exploreDetails}
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
