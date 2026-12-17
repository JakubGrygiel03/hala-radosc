"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { images } from "@/data/images";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

/** Siatka 8 zdjęć — 2 kolumny na mobile/tablet, 4×2 od 1024 px. */
export function HomeGallery() {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = images.homeGallery.map((image) => ({
    src: image.src,
    alt: locale === "en" ? (image.altEn ?? image.alt) : image.alt,
    objectClassName: image.objectClassName,
  }));

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {items.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            aria-label={image.alt}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1023px) 50vw, 25vw"
              unoptimized={image.src.startsWith("data:")}
              className={cn("object-cover", image.objectClassName)}
            />
          </button>
        ))}
      </div>

      <ImageLightbox
        images={items}
        initialIndex={index}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
