/**
 * ZDJĘCIA HALI RADOŚĆ — lokalne assety z halaradosc.pl
 * =====================================================
 * Wszystkie pliki w `/public/images/`.
 * Po spotkaniu z biurem: podmień pliki 1:1 zachowując nazwy albo zaktualizuj `src` poniżej.
 *
 * Zasada: kolejne duże kadry na homepage nie powtarzają tego samego pliku.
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
    src: "/images/hero-stocznia.webp",
    alt: "Hala Radość (Hala 40A) na terenie Stoczni Cesarskiej w Gdańsku — ujęcie z drona o złotej godzinie",
  },
  heroExterior: {
    src: "/images/hero-stocznia.webp",
    alt: "Hala Radość (Hala 40A) na terenie Stoczni Cesarskiej w Gdańsku — ujęcie z drona o złotej godzinie",
  },
  pageHeroes: {
    spaces: {
      src: "/images/hero-stocznia.webp",
      alt: "Stocznia Cesarska w Gdańsku — lokalizacja Hali Radość widziana z powietrza",
    },
    contact: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Wejście do Hali Radość z gośćmi — ceglana fasada Hali 40A",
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
      src: "/images/kawiarnia-bar.webp",
      alt: "Strefa kawiarniana w klimacie industrialnym — bar kawowy z kawą speciality",
    },
  },
  tech: {
    src: "/images/hero-sala.webp",
    alt: "Sala i scena Hali Radość — industrialna przestrzeń eventowa z zapleczem scenicznym",
    // Inny kadr niż w SpacesExplorer — bliżej sceny / AV
    objectClassName: "object-[center_28%]",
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
      src: "/images/hero-stocznia.webp",
      alt: "Stocznia Cesarska — kontekst miejskich wydarzeń przy Hali 40A",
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
