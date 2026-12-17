"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";

export function Hero() {
  const { t } = useLanguage();

  return (
    <CinematicHero
      size="home"
      title={t.home.hero.title}
      subtitle={t.home.hero.subtitle}
      image={images.hero}
      imagePosition="center 40%"
      meta={t.home.hero.badge}
      actions={
        <>
          <Button href="/#konfigurator" variant="primary">
            {t.home.hero.primaryCta}
          </Button>
          <Button href="/#przestrzenie" variant="outline-light">
            {t.home.hero.secondaryCta}
          </Button>
        </>
      }
    />
  );
}