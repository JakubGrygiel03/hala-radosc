"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { SpaceFloorPlan, SpaceGalleryImage, SpaceId } from "@/data/spaces";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

type Props = {
  spaceId: SpaceId;
  gallery: SpaceGalleryImage[];
  sanitaryGallery?: SpaceGalleryImage[];
  sanitaryIntro?: string[];
  floorPlans: SpaceFloorPlan[];
  floorPlansLead?: string;
  spaceName: string;
  /** Treść między rzutami sali a zapleczem sanitarnym. */
  children?: ReactNode;
};

export function SpaceDetailMedia({
  spaceId,
  gallery,
  sanitaryGallery = [],
  sanitaryIntro,
  floorPlans,
  floorPlansLead,
  spaceName,
  children,
}: Props) {
  const { t, locale } = useLanguage();
  const ui = t.spacesUi;
  const sanitaryPhrases =
    locale === "pl"
      ? [
          "toaleta w pełni przystosowana do potrzeb osób z niepełnosprawnościami",
        ]
      : ["fully accessible restroom"];
  const localizedPlans = t.spaceContent[spaceId].floorPlans;
  const plansWithImages = floorPlans.filter((plan) => plan.imageSrc);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const planById = useMemo(
    () => Object.fromEntries(localizedPlans.map((plan) => [plan.id, plan])),
    [localizedPlans],
  );

  const floorPlanImages = useMemo(
    () =>
      plansWithImages.map((plan) => {
        const localized = planById[plan.id];
        const title = localized?.title ?? plan.title;
        const capacityLabel = localized?.capacityLabel ?? plan.capacityLabel;
        return {
          src: plan.imageSrc as string,
          alt: plan.imageAlt ?? `${title} — ${ui.floorPlanAltSuffix} ${spaceName}`,
          caption: `${title} – ${capacityLabel}`,
        };
      }),
    [plansWithImages, planById, spaceName, ui.floorPlanAltSuffix],
  );

  const lightboxImages = useMemo(
    () => [
      ...gallery.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
      })),
      ...sanitaryGallery.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
      })),
      ...floorPlanImages,
    ],
    [gallery, sanitaryGallery, floorPlanImages],
  );

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  function openFloorPlan(planId: string) {
    const plan = floorPlans.find((item) => item.id === planId);
    if (!plan?.imageSrc) return;
    const offset = gallery.length + sanitaryGallery.length;
    const planIndex = floorPlanImages.findIndex(
      (image) => image.src === plan.imageSrc,
    );
    if (planIndex < 0) return;
    openLightbox(offset + planIndex);
  }

  return (
    <>
      <section
        className="bg-paper pt-6 pb-12 md:pt-8 md:pb-14"
        aria-labelledby="space-gallery-title"
      >
        <div className="container-site">
          <h2 id="space-gallery-title" className="sr-only">
            {ui.photoGallery}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {gallery.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized={image.src.startsWith("data:")}
                  className={cn(
                    "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                    image.objectClassName,
                  )}
                />
                <span className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center rounded-[2px] bg-anthracite/60 text-paper transition-colors group-hover:bg-anthracite/85">
                  <Maximize2 className="size-4" aria-hidden />
                  <span className="sr-only">{ui.zoom}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {plansWithImages.length > 0 ? (
        <section
          className="bg-paper py-12 md:py-16"
          aria-labelledby="space-plans-title"
        >
          <div className="container-site">
            <h2
              id="space-plans-title"
              className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold text-ink"
            >
              {ui.floorPlans}
            </h2>
            {floorPlansLead ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {floorPlansLead}
              </p>
            ) : null}
            {t.spaceContent[spaceId].floorPlansNote ? (
              <p className="mt-3 text-sm font-bold text-ink italic md:text-base">
                {t.spaceContent[spaceId].floorPlansNote}
              </p>
            ) : null}

            <div
              className={cn(
                "mt-8 grid gap-4",
                plansWithImages.length === 4
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {plansWithImages.map((plan) => {
                const localized = planById[plan.id];
                const title = localized?.title ?? plan.title;
                const capacityLabel =
                  localized?.capacityLabel ?? plan.capacityLabel;
                const note = localized?.note ?? plan.note;

                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => openFloorPlan(plan.id)}
                    className="group overflow-hidden rounded-[2px] border border-border-light bg-white text-left transition-colors hover:border-brick/40"
                  >
                    <div className="relative aspect-[4/3] bg-white">
                      <Image
                        src={plan.imageSrc as string}
                        alt={plan.imageAlt ?? title}
                        fill
                        sizes={
                          plansWithImages.length === 4
                            ? "(max-width: 640px) 100vw, 50vw"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        }
                        unoptimized={(plan.imageSrc as string).startsWith(
                          "data:",
                        )}
                        className="object-contain p-4"
                      />
                    </div>
                    <div className="border-t border-border-light px-5 py-4">
                      <p className="font-display text-lg font-semibold text-ink">
                        {title}
                      </p>
                      <p className="mt-1 text-sm text-brick">{capacityLabel}</p>
                      {note ? (
                        <p className="mt-2 text-sm text-muted">{note}</p>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {children}

      {sanitaryGallery.length > 0 ? (
        <section
          className="bg-warm-white py-12 md:py-14"
          aria-labelledby="space-sanitary-title"
        >
          <div className="container-site">
            <h2
              id="space-sanitary-title"
              className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold text-ink"
            >
              {ui.sanitaryGallery}
            </h2>
            {sanitaryIntro && sanitaryIntro.length > 0 ? (
              <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-muted md:text-base">
                {sanitaryIntro.map((paragraph, index) => (
                  <p key={`sanitary-intro-${index}`}>
                    <EmphasizedText
                      text={paragraph}
                      phrases={sanitaryPhrases}
                    />
                  </p>
                ))}
              </div>
            ) : null}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {sanitaryGallery.map((image, index) => (
                <button
                  key={`${image.src}-sanitary-${index}`}
                  type="button"
                  onClick={() => openLightbox(gallery.length + index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4 lg:aspect-[3/4]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized={image.src.startsWith("data:")}
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                      image.objectClassName,
                    )}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center rounded-[2px] bg-anthracite/60 text-paper transition-colors group-hover:bg-anthracite/85">
                    <Maximize2 className="size-4" aria-hidden />
                    <span className="sr-only">{ui.zoom}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ImageLightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
