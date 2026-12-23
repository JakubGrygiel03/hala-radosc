"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Accessibility,
  CalendarCheck,
  DoorOpen,
  Factory,
  LayoutGrid,
  Truck,
} from "lucide-react";
import {
  aboutBeforeAfter,
  aboutFinishedHall,
  archivePhotos,
} from "@/data/about";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localize } from "@/lib/cms-messages";
import { Button } from "@/components/ui/Button";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

const highlightIcons = [
  DoorOpen,
  Accessibility,
  Truck,
  Factory,
  LayoutGrid,
  CalendarCheck,
] as const;

export function AboutPageView() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const copy = t.about;
  const chapterPhrases =
    locale === "pl"
      ? [
          "Stoczni Cesarskiej w Gdańsku",
          "miejsce, które łączy przeszłość z teraźniejszością",
        ]
      : [
          "Gdańsk's Imperial Shipyard",
          "connecting past and present",
        ];
  const visionPhrases =
    locale === "pl"
      ? [
          "współczesne potrzeby miasta i jego mieszkańców",
          "wielofunkcyjną przestrzeń społeczno-kulturalną",
          "W 2025 roku wizja stała się rzeczywistością",
          "Chcemy, aby każde kolejne wydarzenie było częścią nowej historii tego budynku.",
        ]
      : [
          "contemporary needs of the city and its residents",
          "multifunctional community and cultural space",
          "In 2025 the vision became reality",
          "We want every next event to become part of this building's new story.",
        ];
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages = useMemo(() => {
    const renovation = (
      content.archivePhotos.length > 0 ? content.archivePhotos : archivePhotos
    ).map((photo) => ({
      src: photo.src,
      alt:
        "alt" in photo && typeof photo.alt === "object"
          ? localize(photo.alt, locale)
          : locale === "en"
            ? ((photo as { altEn?: string }).altEn ??
              (photo as { alt: string }).alt)
            : (photo as { alt: string }).alt,
    }));
    return [
      ...renovation,
      {
        src: aboutFinishedHall.src,
        alt:
          locale === "en"
            ? aboutFinishedHall.altEn
            : aboutFinishedHall.alt,
      },
    ];
  }, [content.archivePhotos, locale]);

  const gridPhotos = (
    content.archivePhotos.length > 0 ? content.archivePhotos : [...archivePhotos]
  ).slice(1);

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  return (
    <>
      <section
        className="bg-paper pt-8 pb-10 md:pt-10 md:pb-12"
        aria-labelledby="about-page-title"
      >
        <div className="container-site grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div>
            {copy.pageBadge ? (
              <p className="text-xs font-semibold tracking-[0.12em] text-brick uppercase">
                {copy.pageBadge}
              </p>
            ) : null}
            <h1
              id="about-page-title"
              className="font-display mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] text-ink"
            >
              {copy.pageTitle}
            </h1>
            {copy.pageLead ? (
              <p className="mt-3 text-base leading-relaxed text-muted md:text-[1.05rem]">
                {copy.pageLead}
              </p>
            ) : null}
            {copy.chapterTitle ? (
              <h2 className="font-display mt-6 text-[clamp(1.45rem,2.6vw,1.9rem)] font-semibold leading-[1.2] text-ink">
                {copy.chapterTitle}
              </h2>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-muted md:text-[1.05rem]">
              <EmphasizedText text={copy.chapterBody} phrases={chapterPhrases} />
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
            <Image
              src={content.about.chapterImageSrc}
              alt={copy.chapterImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized={content.about.chapterImageSrc.startsWith("data:")}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section
        className="bg-warm-white py-10 md:py-12"
        aria-labelledby="about-history-title"
      >
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="about-history-title"
            className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ink lg:col-span-4"
          >
            {copy.historyTitle}
          </h2>
          <div className="space-y-5 lg:col-span-8">
            {copy.historyParagraphs.map((paragraph, index) => (
              <p
                key={`history-${index}`}
                className="text-base leading-relaxed text-muted md:text-[1.05rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-paper py-10 md:py-12"
        aria-labelledby="about-vision-title"
      >
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="about-vision-title"
            className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ink lg:col-span-4"
          >
            {copy.visionTitle}
          </h2>
          <div className="lg:col-span-8">
            {(() => {
              const paragraphs = copy.visionBody
                .split(/\n\n+/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean);
              const closing = paragraphs[paragraphs.length - 1];
              const columns = paragraphs.slice(0, -1);
              return (
                <>
                  <div className="space-y-5 text-base leading-relaxed text-muted md:text-[1.05rem] lg:columns-2 lg:gap-10 [&>p]:break-inside-avoid">
                    {columns.map((paragraph, index) => (
                      <p key={`vision-${index}`}>
                        <EmphasizedText
                          text={paragraph}
                          phrases={visionPhrases}
                        />
                      </p>
                    ))}
                  </div>
                  {closing ? (
                    <p className="font-display mt-8 text-[clamp(1.35rem,2.2vw,1.6rem)] leading-snug text-amarant">
                      <EmphasizedText text={closing} phrases={visionPhrases} />
                    </p>
                  ) : null}
                </>
              );
            })()}
          </div>
        </div>
      </section>

      <section
        className="bg-anthracite py-10 text-paper md:py-12"
        aria-labelledby="about-archive-title"
      >
        <div className="container-site">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2
              id="about-archive-title"
              className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15]"
            >
              {copy.archiveTitle}
            </h2>
            <p className="max-w-sm text-sm text-muted-dark">{copy.archiveLead}</p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {(
              [
                {
                  src: aboutBeforeAfter.before.src,
                  alt:
                    locale === "en"
                      ? aboutBeforeAfter.before.altEn
                      : aboutBeforeAfter.before.alt,
                  label: locale === "en" ? "Before adaptation" : "Przed adaptacją",
                  lightboxIndex: 0,
                },
                {
                  src: aboutBeforeAfter.after.src,
                  alt:
                    locale === "en"
                      ? aboutBeforeAfter.after.altEn
                      : aboutBeforeAfter.after.alt,
                  label: locale === "en" ? "After adaptation" : "Po adaptacji",
                  lightboxIndex: lightboxImages.length - 1,
                },
              ] as const
            ).map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => openLightbox(item.lightboxIndex)}
                className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 left-3 rounded-[2px] bg-anthracite/80 px-2.5 py-1 text-xs font-semibold tracking-wide text-paper">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {gridPhotos.map((photo, index) => {
              const alt =
                "alt" in photo && typeof photo.alt === "object"
                  ? localize(photo.alt, locale)
                  : locale === "en"
                    ? ((photo as { altEn?: string }).altEn ??
                      (photo as { alt: string }).alt)
                    : (photo as { alt: string }).alt;
              return (
                <button
                  key={`${photo.src}-${index}`}
                  type="button"
                  onClick={() => openLightbox(index + 1)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4"
                >
                  <Image
                    src={photo.src}
                    alt={alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                    unoptimized={photo.src.startsWith("data:")}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="bg-paper py-10 md:py-12"
        aria-labelledby="about-highlights-title"
      >
        <div className="container-site grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col">
            <h2
              id="about-highlights-title"
              className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ink"
            >
              {copy.highlightsTitle}
            </h2>
            <div className="relative mt-6 aspect-[4/3] flex-1 overflow-hidden rounded-[2px] bg-iron lg:min-h-0 lg:aspect-auto">
              <Image
                src="/images/przestrzenie/foyer/foyer-1.webp"
                alt={
                  locale === "en"
                    ? "Foyer with tables, orange chairs, and a large industrial window"
                    : "Foyer ze stolikami, pomarańczowymi krzesłami i dużym oknem"
                }
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <ul className="flex flex-col justify-center divide-y divide-border-light border-y border-border-light">
            {copy.highlights.map((highlight, index) => {
              const Icon = highlightIcons[index % highlightIcons.length];
              const [lead, ...rest] = highlight.split(" – ");
              return (
                <li
                  key={`highlight-${index}`}
                  className="flex gap-4 py-4 md:gap-5 md:py-5"
                >
                  <Icon
                    className="mt-0.5 size-5 shrink-0 text-brick"
                    aria-hidden
                    strokeWidth={1.5}
                  />
                  <p className="text-[1rem] leading-relaxed text-ink">
                    {rest.length > 0 ? (
                      <>
                        <strong>{lead}</strong> – {rest.join(" – ")}
                      </>
                    ) : (
                      highlight
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-b border-white/15 bg-anthracite text-paper">
        <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold md:text-[1.75rem]">
              {copy.ctaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-dark md:text-base">
              {copy.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/wynajem" variant="primary">
              {copy.ctaInquiry}
            </Button>
            <Button href="/przestrzenie" variant="outline-light">
              {copy.ctaSpaces}
            </Button>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
