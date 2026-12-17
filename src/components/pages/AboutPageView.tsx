"use client";

import Image from "next/image";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localize } from "@/lib/cms-messages";
import { Button } from "@/components/ui/Button";

export function AboutPageView() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const copy = t.about;

  return (
    <>
      <section
        className="bg-paper pt-8 pb-10 md:pt-10 md:pb-12"
        aria-labelledby="about-chapter-title"
      >
        <div className="container-site grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-brick uppercase">
              {copy.pageBadge}
            </p>
            <h1 className="font-display mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] text-ink">
              {copy.pageTitle}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted md:text-[1.05rem]">
              {copy.pageLead}
            </p>

            <h2
              id="about-chapter-title"
              className="font-display mt-6 text-[clamp(1.45rem,2.6vw,1.9rem)] font-semibold leading-[1.2] text-ink"
            >
              {copy.chapterTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted md:text-[1.05rem]">
              {copy.chapterBody}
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
                className={
                  index === 0
                    ? "text-[1.05rem] leading-relaxed text-ink md:text-lg"
                    : "text-base leading-relaxed text-muted md:text-[1.05rem]"
                }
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
                      <p key={`vision-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                  {closing ? (
                    <p className="font-display mt-8 text-[clamp(1.35rem,2.2vw,1.6rem)] leading-snug text-ink">
                      {closing}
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
          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 md:gap-3">
            {content.archivePhotos.map((photo, index) => (
              <div
                key={`${photo.src}-${index}`}
                className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron"
              >
                <Image
                  src={photo.src}
                  alt={localize(photo.alt, locale)}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  unoptimized={photo.src.startsWith("data:")}
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-paper py-10 md:py-12"
        aria-labelledby="about-highlights-title"
      >
        <div className="container-site">
          <h2
            id="about-highlights-title"
            className="font-display max-w-2xl text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] text-ink"
          >
            {copy.highlightsTitle}
          </h2>
          <ol className="mt-8 divide-y divide-border-light border-y border-border-light">
            {copy.highlights.map((item, index) => (
              <li
                key={`highlight-${index}`}
                className="grid gap-3 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:py-6"
              >
                <span className="font-mono-label text-sm text-brick">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-muted md:text-[1.05rem]">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-warm-white">
        <div className="container-site flex flex-col gap-6 border-t border-border-light py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-ink md:text-[1.75rem]">
              {copy.ctaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
              {copy.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/przestrzenie" variant="primary">
              {copy.ctaSpaces}
            </Button>
            <Button href="/wynajem" variant="secondary">
              {copy.ctaInquiry}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
