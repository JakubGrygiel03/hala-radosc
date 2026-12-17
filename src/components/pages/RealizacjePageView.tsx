"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { RealizationsGrid } from "@/components/realizations/RealizationsGrid";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";
import { images } from "@/data/images";

export function RealizacjePageView() {
  const { t } = useLanguage();

  return (
    <>
      <CinematicHero
        title={t.realizationsPage.heroTitle}
        subtitle={t.realizationsPage.heroSubtitle}
        image={images.pageHeroes.realizations}
        meta={t.realizationsPage.heroMeta}
        actions={
          <Button href="/kontakt#konfigurator" variant="primary">
            {t.nav.checkAvailability}
          </Button>
        }
      />

      <section className="bg-warm-white py-10 md:py-14">
        <div className="container-site">
          <RealizationsGrid />
        </div>
      </section>
    </>
  );
}