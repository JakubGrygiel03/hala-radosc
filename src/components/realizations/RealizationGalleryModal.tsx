"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Realization } from "@/data/realizations";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { Button } from "@/components/ui/Button";

type Props = {
  item: Realization | null;
  isOpen: boolean;
  onClose: () => void;
};

export function RealizationGalleryModal({ item, isOpen, onClose }: Props) {
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const isLightboxVisible = isOpen && lightboxOpen;

  function handleClose() {
    setLightboxOpen(false);
    onClose();
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLightboxVisible) {
        event.preventDefault();
        setLightboxOpen(false);
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isLightboxVisible, onClose]);

  if (!isOpen || !item) return null;

  const copy = t.realizations.items[
    item.id as keyof typeof t.realizations.items
  ] ?? {
    categoryLabel: item.categoryLabel,
    title: item.title,
    summary: item.summary,
    fullDescription: item.fullDescription,
    zones: item.zones,
  };

  return (
    <>
      {createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="realization-gallery-title"
        className="fixed inset-0 z-[90] flex items-end justify-center bg-anthracite/70 p-0 sm:items-center sm:p-6"
        onClick={handleClose}
      >
        <div
          className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[2px] bg-paper shadow-2xl sm:rounded-[2px]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-border-light px-5 py-4 sm:px-7 sm:py-5">
            <div className="min-w-0">
              <p className="text-xs tracking-[0.08em] text-brick uppercase">
                {copy.categoryLabel}
              </p>
              <h2
                id="realization-gallery-title"
                className="font-display mt-1 text-xl font-semibold text-ink sm:text-2xl"
              >
                {copy.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-[2px] bg-anthracite text-paper transition-colors hover:bg-amarant"
              aria-label={t.realizations.closeGallery}
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            {copy.fullDescription ? (
              <p className="text-sm leading-relaxed text-muted md:text-base">
                {copy.fullDescription}
              </p>
            ) : null}
            {copy.zones.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {copy.zones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-[2px] border border-border-light bg-warm-white px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {item.gallery.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(index);
                    setLightboxOpen(true);
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron text-left"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    loading="lazy"
                    unoptimized={image.src.startsWith("data:")}
                    className="object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex size-7 items-center justify-center rounded-[2px] bg-anthracite/60 text-paper">
                    <Maximize2 className="size-3.5" aria-hidden />
                    <span className="sr-only">{t.spacesUi.zoom}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border-light px-5 py-4 sm:px-7">
            <Button
              href={`/wynajem?typ=${item.inquiryEventType}`}
              variant="primary"
              className="w-full sm:w-auto"
              onClick={handleClose}
            >
              {t.realizations.inquireSimilar}
            </Button>
          </div>
        </div>
      </div>,
      document.body,
      )}

      <ImageLightbox
        images={item.gallery}
        initialIndex={lightboxIndex}
        isOpen={isLightboxVisible}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}