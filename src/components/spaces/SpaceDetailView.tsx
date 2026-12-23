"use client";

import Link from "next/link";
import {
  Armchair,
  Building2,
  Camera,
  Clapperboard,
  Coffee,
  CookingPot,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Mic2,
  Monitor,
  Presentation,
  Ruler,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { SpaceId } from "@/data/spaces";
import {
  cmsSpaceToSpace,
  getCmsSpaceById,
  getVisibleCmsSpaces,
} from "@/lib/cms-adapters";
import { SpaceDetailMedia } from "@/components/spaces/SpaceDetailMedia";
import { Button } from "@/components/ui/Button";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { cn } from "@/lib/utils";

const overviewPhrasesBySpace: Record<
  SpaceId,
  { pl: string[]; en: string[] }
> = {
  "sala-glowna": {
    pl: ["250 osób", "ekran LED, nagłośnienie", "oświetlenie sceniczne"],
    en: ["250 guests", "LED screen, sound system", "stage lighting"],
  },
  "sale-konferencyjne": {
    pl: [
      "czterema salami o powierzchni od ok. 29 do ok. 39 m²",
      "Elastyczne możliwości ustawienia stołów i krzeseł",
      "wyposażenie multimedialne",
    ],
    en: [
      "four rooms ranging from approx. 29 to approx. 39 m²",
      "Flexible table and chair layouts",
      "multimedia equipment",
    ],
  },
  foyer: {
    pl: ["ok. 120 m²", "system nagłośnienia, telewizor oraz wygodne kanapy."],
    en: [
      "about 120 m²",
      "a sound system, a TV, and comfortable sofas",
    ],
  },
  kawiarnia: {
    pl: [
      "profesjonalny, dwugrupowy ekspres ciśnieniowy Rancilio",
      "obsługę strefy kawiarnianej",
    ],
    en: [
      "professional dual-group Rancilio espresso machine",
      "staff the café zone",
    ],
  },
};

const idealIcons: LucideIcon[] = [
  Mic2,
  Presentation,
  Handshake,
  GraduationCap,
  Sparkles,
  HeartHandshake,
  Clapperboard,
  Camera,
  Building2,
];

const specGroupIcons: Record<string, LucideIcon> = {
  "Wymiary i pojemność": Ruler,
  "Dimensions and capacity": Ruler,
  "Parametry przestrzeni": Ruler,
  "Space details": Ruler,
  "Wyposażenie techniczne": Monitor,
  "Technical equipment": Monitor,
  "Komfort i udogodnienia": Armchair,
  "Comfort and amenities": Armchair,
  "Organizacja i obsługa wydarzeń": Users,
  "Event organisation and support": Users,
  "Wyposażenie kawowe": Coffee,
  "Coffee equipment": Coffee,
  "Zaplecze kuchenne": CookingPot,
  "Kitchen facilities": CookingPot,
};

/** Lista płaska z CMS: wpis zaczynający się od "## " otwiera nowy blok. */
function TechSpecs({ items }: { items: string[] }) {
  const groups: { title: string; rows: string[] }[] = [];
  for (const item of items) {
    if (item.startsWith("## ")) {
      groups.push({ title: item.slice(3).trim(), rows: [] });
    } else {
      if (groups.length === 0) groups.push({ title: "", rows: [] });
      groups[groups.length - 1].rows.push(item);
    }
  }

  return (
    <div className="mt-7 grid gap-x-10 gap-y-8 border-t border-border-light pt-6 md:grid-cols-2">
      {groups.map((group, groupIndex) => {
        const Icon = specGroupIcons[group.title] ?? Ruler;
        return (
          <div key={`${groupIndex}-${group.title}`}>
            {group.title ? (
              <h3 className="font-display flex items-center gap-3 text-lg font-semibold text-ink">
                <Icon
                  className="size-6 shrink-0 text-amarant"
                  aria-hidden
                  strokeWidth={1.5}
                />
                {group.title}
              </h3>
            ) : null}
            <ul className="mt-3 divide-y divide-border-light">
              {group.rows.map((row) => (
                <li
                  key={row}
                  className="py-2 text-sm leading-relaxed text-muted md:text-[0.95rem]"
                >
                  {row}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

type Props = {
  spaceId: SpaceId;
};

export function SpaceDetailView({ spaceId }: Props) {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const cmsSpace = getCmsSpaceById(content, spaceId);
  const visibleSpaces = getVisibleCmsSpaces(content);
  const space = cmsSpace
    ? cmsSpaceToSpace(cmsSpace, locale)
    : null;
  const copy = t.spaceContent[spaceId];
  const ui = t.spacesUi;
  const overviewPhrases =
    overviewPhrasesBySpace[spaceId]?.[locale === "en" ? "en" : "pl"] ?? [];

  if (!space || !copy) {
    return null;
  }

  return (
    <>
      <section className="border-b border-border-light bg-paper pt-8 pb-10 md:pt-12 md:pb-14">
        <div className="container-site">
          <nav aria-label={ui.breadcrumbAria} className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/przestrzenie"
                  className="transition-colors hover:text-ink"
                >
                  {ui.breadcrumbSpaces}
                </Link>
              </li>
              <li aria-hidden className="text-border-light">
                /
              </li>
              <li className="font-medium text-ink">{copy.name}</li>
            </ol>
          </nav>

          <div
            className="mt-5 flex flex-wrap gap-1.5 border-b border-border-light pb-5"
            role="navigation"
            aria-label={ui.spaceSwitcherAria}
          >
            {visibleSpaces.map((item) => {
              const active = item.id === spaceId;
              const label = t.spaceContent[item.id]?.shortName ?? item.id;
              return (
                <Link
                  key={item.id}
                  href={`/przestrzenie/${item.id}`}
                  className={cn(
                    "rounded-[2px] px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-anthracite text-paper"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="mt-8 max-w-3xl md:mt-10">
            <p className="text-xs font-semibold tracking-[0.12em] text-brick uppercase">
              {copy.subtitle}
            </p>
            <h1 className="font-display mt-2 text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.08] text-ink">
              {copy.name}
            </h1>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted md:mt-6 md:space-y-5 md:text-[1.05rem]">
              {copy.overview.map((paragraph, index) => (
                <p key={`${spaceId}-overview-${index}`}>
                  <EmphasizedText
                    text={paragraph}
                    phrases={overviewPhrases}
                  />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SpaceDetailMedia
        spaceId={space.id}
        gallery={space.gallery}
        sanitaryGallery={space.sanitaryGallery}
        sanitaryIntro={copy.sanitaryIntro}
        floorPlans={space.floorPlans}
        floorPlansLead={copy.floorPlansLead}
        spaceName={copy.name}
      >
        <section
          className="bg-warm-white py-12 md:py-16"
          aria-labelledby="ideal-for-title"
        >
          <div className="container-site">
            <h2
              id="ideal-for-title"
              className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold text-ink"
            >
              {copy.idealForTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted md:text-[1.05rem]">
              {copy.idealForLead}
            </p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {copy.idealFor.map((item, index) => {
                const Icon = idealIcons[index % idealIcons.length];
                return (
                  <li
                    key={`${spaceId}-ideal-${index}`}
                    className="flex items-center gap-2.5 border border-border-light/80 bg-paper px-3 py-2.5"
                  >
                    <Icon
                      className="size-4 shrink-0 text-brick"
                      aria-hidden
                      strokeWidth={1.75}
                    />
                    <p className="text-sm font-medium leading-snug text-ink">
                      {item}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section
          className="bg-paper py-12 md:py-16"
          aria-labelledby="tech-specs-title"
        >
          <div className="container-site">
            <h2
              id="tech-specs-title"
              className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold text-ink"
            >
              {ui.technicalSpecs}
            </h2>
            <TechSpecs items={copy.technicalSpecs} />
          </div>
        </section>
      </SpaceDetailMedia>

      <section className="border-b border-white/15 bg-anthracite text-paper">
        <div className="container-site flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              {copy.ctaTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-dark md:text-base">
              {copy.ctaBody}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              href={`/wynajem?space=${space.id}`}
              variant="primary"
            >
              {ui.inquireAboutSpace}
            </Button>
            {copy.ctaShowRealizations ? (
              <Button href="/realizacje" variant="outline-light">
                {ui.viewPastEvents}
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
