"use client";

import Image from "next/image";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";

export function AboutIntro() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const copy = t.home.aboutIntro;

  return (
    <section
      className="section-pad bg-paper"
      aria-labelledby="about-intro-title"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="about-intro-title"
            className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] text-ink"
          >
            {copy.title}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>{copy.p1}</p>
            <p>{copy.p2}</p>
          </div>
          <Button href="/o-nas" variant="primary" className="mt-8">
            {copy.cta}
          </Button>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
          <Image
            src={content.home.aboutIntro.imageSrc}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            unoptimized={content.home.aboutIntro.imageSrc.startsWith("data:")}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
