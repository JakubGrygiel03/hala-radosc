"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { images } from "@/data/images";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

/** Lekki przewijany pas — bez autoplay / auto-animacji. */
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
      <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:thin] md:-mx-0 md:px-0">
        <div className="flex w-max gap-3 md:gap-4">
          {items.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              className="relative h-44 w-36 shrink-0 overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4 sm:h-52 sm:w-44 md:h-56 md:w-52"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="208px"
                unoptimized={image.src.startsWith("data:")}
                className={cn("object-cover", image.objectClassName)}
              />
            </button>
          ))}
        </div>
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
