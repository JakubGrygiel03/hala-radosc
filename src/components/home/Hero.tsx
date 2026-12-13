import { heroContent } from "@/data/content";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";

export function Hero() {
  return (
    <CinematicHero
      size="home"
      title={heroContent.title}
      subtitle={heroContent.subtitle}
      image={images.hero}
      imagePosition="center 45%"
      meta={heroContent.badge}
      actions={
        <>
          <Button href={heroContent.primaryCta.href} variant="primary">
            {heroContent.primaryCta.label}
          </Button>
          <Button
            href={heroContent.secondaryCta.href}
            variant="outline-light"
          >
            {heroContent.secondaryCta.label}
          </Button>
        </>
      }
    />
  );
}
