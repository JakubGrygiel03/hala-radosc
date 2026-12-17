import { images } from "./images";

/**
 * Ścieżki mediów dla /o-nas (treści tekstowe: `src/data/i18n/messages.ts`).
 * Autorski copy z halaradosc.pl / brief Ani — nie podmieniać na generyczny AI.
 */

export const aboutChapter = {
  // TODO: Ania — podmienić na archiwalne zdjęcie hali przed remontem (obecnie placeholder Stoczni)
  image: {
    src: "/images/hero-stocznia.webp",
    alt: "Stocznia Cesarska w Gdańsku — kontekst historyczny Hali Radość",
  },
} as const;

// TODO: Ania — 4 archiwalne zdjęcia przed i w trakcie remontu ze starego WP (obecnie placeholdery z galerii obiektu)
export const archivePhotos = [
  {
    src: images.heroExterior.src,
    alt: "Hala Radość na terenie Stoczni Cesarskiej",
  },
  {
    src: images.spaces.salaGlowna.src,
    alt: "Wnętrze Sali Głównej Hali Radość",
  },
  {
    src: images.pageHeroes.contact.src,
    alt: "Ceglana fasada i wejście do Hali Radość",
  },
  {
    src: images.spaces.foyer.src,
    alt: "Strefa wejściowa Hali Radość",
  },
] as const;
