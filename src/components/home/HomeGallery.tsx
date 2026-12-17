"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { images } from "@/data/images";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

export function HomeGallery() {
  const { t, locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = images.homeGallery.map((image) => ({
    src: image.src,
    alt: locale === "en" ? (image.altEn ?? image.alt) : image.alt,
    objectClassName: image.objectClassName,
  }));

  return (
    <section
      className="section-pad bg-warm-white"
      aria-labelledby="home-gallery-title"
    >
      <div className="container-site">
        <h2
          id="home-gallery-title"
          className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] text-ink"
        >
          {t.home.gallery.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {t.home.gallery.description}
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {items.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              className="group relative aspect-[4/5] overflow-hidden rounded-[2px] bg-iron text-left focus-visible:outline-offset-4 md:aspect-[4/3]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                unoptimized={image.src.startsWith("data:")}
                className={cn(
                  "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                  image.objectClassName,
                )}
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
    </section>
  );
}
