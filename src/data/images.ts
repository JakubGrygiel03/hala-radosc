/**
 * ZDJĘCIA HALI RADOŚĆ — lokalne assety z halaradosc.pl
 * =====================================================
 * Wszystkie pliki w `/public/images/`.
 * Po spotkaniu z biurem: podmień pliki 1:1 zachowując nazwy albo zaktualizuj `src` poniżej.
 */

export const images = {
  logo: {
    black: {
      src: "/images/logo-hala-radosc-black.png",
      alt: "Logo Hala Radość",
    },
    white: {
      src: "/images/logo-hala-radosc-white.png",
      alt: "Logo Hala Radość",
    },
  },
  hero: {
    src: "/images/hero-sala.webp",
    alt: "Sala główna Hali Radość — industrialna przestrzeń eventowa gotowa na wydarzenie",
  },
  heroExterior: {
    src: "/images/hero-stocznia.webp",
    alt: "Hala Radość (Hala 40A) na terenie Stoczni Cesarskiej w Gdańsku",
  },
  pageHeroes: {
    spaces: {
      src: "/images/space-sala.webp",
      alt: "Sala główna Hali Radość — industrialna przestrzeń eventowa",
    },
    contact: {
      src: "/images/space-foyer.webp",
      alt: "Foyer Hali Radość — strefa powitalna gotowa na gości wydarzenia",
    },
    realizations: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Konferencja w Hali Radość — pełna sala i profesjonalne zaplecze",
    },
  },
  spaces: {
    salaGlowna: {
      src: "/images/space-sala.webp",
      alt: "Sala główna Hali Radość — układ teatralny ze sceną i widownią",
    },
    saleKonferencyjne: {
      src: "/images/space-konferencje.webp",
      alt: "Sala konferencyjna Hali Radość — rzędy krzeseł gotowe na szkolenie lub panel",
    },
    foyer: {
      src: "/images/space-foyer.webp",
      alt: "Foyer Hali Radość — strefa stołów, networking i powitanie gości",
    },
    kawiarnia: {
      src: "/images/space-kawiarnia.webp",
      alt: "Kawiarnia Hali Radość — bar kawowy i zespół na miejscu",
    },
  },
  tech: {
    src: "/images/space-sala.webp",
    alt: "Sala i scena Hali Radość — industrialna przestrzeń eventowa",
  },
  realizations: {
    ukraineRecovery: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Konferencja UkraineRecovery w Hali Radość",
    },
    concert: {
      src: "/images/space-sala.webp",
      alt: "Sala koncertowa Hali Radość gotowa na wydarzenie",
    },
    openDay: {
      src: "/images/dzien-otwarty.webp",
      alt: "Dzień Otwarty Hali 40A w Stoczni Cesarskiej",
    },
    workshop: {
      src: "/images/warsztaty.webp",
      alt: "Spotkanie kameralne i networking w przestrzeni Hali Radość",
    },
  },
  host: {
    src: "/images/space-sala.webp",
    alt: "Wnętrze Hali Radość — industrialna hala eventowa",
  },
} as const;

export type ImageAsset = {
  src: string;
  alt: string;
};
