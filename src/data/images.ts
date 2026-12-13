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
    alt: "Sala główna Hali Radość — industrialna przestrzeń eventowa ze sceną i widownią",
  },
  heroExterior: {
    src: "/images/hero-stocznia.webp",
    alt: "Hala Radość (Hala 40A) na terenie Stoczni Cesarskiej w Gdańsku — ujęcie z drona o złotej godzinie",
  },
  pageHeroes: {
    spaces: {
      src: "/images/hero-sala.webp",
      alt: "Sala główna Hali Radość — industrialna przestrzeń eventowa ze sceną i widownią",
    },
    contact: {
      src: "/images/hero-stocznia.webp",
      alt: "Stocznia Cesarska w Gdańsku — lokalizacja Hali Radość widziana z powietrza",
    },
    realizations: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Wejście do Hali Radość z gośćmi konferencji — ceglana fasada Hali 40A",
    },
  },
  spaces: {
    salaGlowna: {
      src: "/images/hero-sala.webp",
      alt: "Sala główna Hali Radość — układ teatralny ze sceną i widownią",
    },
    saleKonferencyjne: {
      src: "/images/sala-warsztaty.webp",
      alt: "Sala warsztatowa Hali Radość — spotkanie zespołu przy stole w bocznej sali",
    },
    foyer: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Strefa wejściowa Hali Radość — ceglane wejście i powitanie gości wydarzenia",
    },
    kawiarnia: {
      src: "/images/kawiarnia-barisci.webp",
      alt: "Kawiarnia Hali Radość — bariści za barem z menu kaw speciality",
      objectClassName: "object-[center_20%]",
    },
  },
  tech: {
    src: "/images/hero-sala.webp",
    alt: "Sala i scena Hali Radość — industrialna przestrzeń eventowa z zapleczem scenicznym",
  },
  realizations: {
    ukraineRecovery: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Konferencja UkraineRecovery w Hali Radość — goście przed wejściem do hali",
    },
    concert: {
      src: "/images/hero-sala.webp",
      alt: "Sala koncertowa Hali Radość gotowa na wydarzenie — scena i widownia",
    },
    openDay: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Dzień Otwarty przy Hali 40A — goście przed ceglanym wejściem Stoczni Cesarskiej",
    },
    workshop: {
      src: "/images/sala-warsztaty.webp",
      alt: "Warsztat firmowy w Hali Radość — spotkanie przy stole w sali bocznej",
    },
  },
  host: {
    src: "/images/hero-stocznia.webp",
    alt: "Stocznia Cesarska o złotej godzinie — kontekst historyczny Hali Radość",
  },
} as const;

export type ImageAsset = {
  src: string;
  alt: string;
  objectClassName?: string;
};
