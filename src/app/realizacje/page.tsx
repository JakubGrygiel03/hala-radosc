import type { Metadata } from "next";
import { RealizationsGrid } from "@/components/realizations/RealizationsGrid";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Realizacje",
  description:
    "Portfolio wydarzeń w Hali Radość: konferencje międzynarodowe, koncerty, wydarzenia miejskie i warsztaty firmowe w Stoczni Cesarskiej.",
  alternates: { canonical: "/realizacje" },
};

export default function RealizacjePage() {
  return (
    <>
      <CinematicHero
        title="Realizacje w Hali Radość"
        subtitle="Od konferencji międzynarodowych po koncerty na żywo i wydarzenia miejskie w Stoczni Cesarskiej — dowód, że obiekt żyje."
        image={images.pageHeroes.realizations}
        meta="Konferencje · Koncerty · Kultura · Warsztaty"
        actions={
          <Button href="/kontakt#konfigurator" variant="primary">
            Zapytaj o termin
          </Button>
        }
      />

      <section className="section-pad bg-warm-white">
        <div className="container-site">
          <RealizationsGrid />
        </div>
      </section>
    </>
  );
}
