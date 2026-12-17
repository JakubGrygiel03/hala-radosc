"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { SpaceFloorPlan, SpaceGalleryImage, SpaceId } from "@/data/spaces";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

type Props = {
  spaceId: SpaceId;
  gallery: SpaceGalleryImage[];
  floorPlans: SpaceFloorPlan[];
  spaceName: string;
};

export function SpaceDetailMedia({
  spaceId,
  gallery,
  floorPlans,
  spaceName,
}: Props) {
  const { t } = useLanguage();
  const ui = t.spacesUi;
  const localizedPlans = t.spaceContent[spaceId].floorPlans;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const planById = useMemo(
    () => Object.fromEntries(localizedPlans.map((plan) => [plan.id, plan])),
    [localizedPlans],
  );

  const floorPlanImages = useMemo(
    () =>
      floorPlans
        .filter((plan) => plan.imageSrc)
        .map((plan) => {
          const localized = planById[plan.id];
          const title = localized?.title ?? plan.title;
          const capacityLabel = localized?.capacityLabel ?? plan.capacityLabel;
          return {
            src: plan.imageSrc as string,
            alt: plan.imageAlt ?? `${title} — ${ui.floorPlanAltSuffix} ${spaceName}`,
            caption: `${title} · ${capacityLabel}`,
          };
        }),
    [floorPlans, planById, spaceName, ui.floorPlanAltSuffix],
  );

  const lightboxImages = useMemo(
    () => [
      ...gallery.map((image) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
      })),
      ...floorPlanImages,
    ],
    [gallery, floorPlanImages],
  );

  function openGallery(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  function openFloorPlan(planId: string) {
    const plan = floorPlans.find((item) => item.id === planId);
    if (!plan?.imageSrc) return;
    const offset = gallery.length;
    const planIndex = floorPlanImages.findIndex(
      (image) => image.src === plan.imageSrc,
    );
    if (planIndex < 0) return;
    setLightboxIndex(offset + planIndex);
    setLightboxOpen(true);
  }

  return (
    <>
      <section
        className="bg-paper py-12 md:py-14"
        aria-labelledby="space-gallery-title"
      >
        <div className="container-site">
          <h2
            id="space-gallery-title"
            className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold text-ink"
          >
            {ui.photoGallery}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {gallery.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => openGallery(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized={image.src.startsWith("data:")}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[2px] bg-anthracite/70 px-2.5 py-1.5 text-xs font-medium text-paper opacity-90 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden />
                  {ui.zoom}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-anthracite py-12 text-paper md:py-16"
        aria-labelledby="space-plans-title"
      >
        <div className="container-site">
          <h2
            id="space-plans-title"
            className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-semibold"
          >
            {ui.floorPlans}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-dark md:text-base">
            {ui.floorPlansLead}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {floorPlans.map((plan) => {
              const localized = planById[plan.id];
              const title = localized?.title ?? plan.title;
              const capacityLabel =
                localized?.capacityLabel ?? plan.capacityLabel;
              const note =
                localized?.note ??
                localized?.layoutFallbackNote ??
                plan.note ??
                localizedPlans[0]?.layoutFallbackNote;

              return plan.imageSrc ? (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => openFloorPlan(plan.id)}
                  className="group overflow-hidden rounded-[2px] border border-white/15 bg-iron text-left transition-colors hover:border-white/30"
                >
                  <div className="relative aspect-[4/3] bg-anthracite">
                    <Image
                      src={plan.imageSrc}
                      alt={plan.imageAlt ?? title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized={plan.imageSrc.startsWith("data:")}
                      className="object-contain p-4"
                    />
                  </div>
                  <div className="border-t border-white/10 px-5 py-4">
                    <p className="font-display text-lg font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-brick">{capacityLabel}</p>
                    {note ? (
                      <p className="mt-2 text-sm text-muted-dark">{note}</p>
                    ) : null}
                  </div>
                </button>
              ) : (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-[2px] border border-white/15 bg-iron/80 px-5 py-6"
                >
                  <div>
                    <p className="font-mono-label text-[0.65rem] tracking-[0.12em] text-brick uppercase">
                      {ui.layoutLabel}
                    </p>
                    <h3 className="font-display mt-3 text-xl font-semibold">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-brick">
                      {capacityLabel}
                    </p>
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-muted-dark">
                    {note}
                  </p>
                </div>
              );
            })}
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