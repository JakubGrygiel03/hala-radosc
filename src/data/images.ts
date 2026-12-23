/**
 * ZDJĘCIA HALI RADOŚĆ — lokalne assety z paczki Ani
 * =================================================
 * W kodzie ścieżki BEZ sufiksu rozmiaru (-480/-960/…). Loader wybiera plik z manifestu.
 * Poza <Image> (OG, metadata) wskazuj istniejący plik (np. og-hala-radosc.jpg).
 */

export type ImageAsset = {
  src: string;
  alt: string;
  altEn?: string;
  objectClassName?: string;
};

export const images = {
  logo: {
    black: {
      src: "/images/logo-hala-radosc-black.png",
      alt: "Logo Hala Radość",
      altEn: "Hala Radość logo",
    },
    white: {
      src: "/images/logo-hala-radosc-white.png",
      alt: "Logo Hala Radość",
      altEn: "Hala Radość logo",
    },
  },
  og: {
    src: "/images/og-hala-radosc.jpg",
    alt: "Hala Radość — przestrzeń eventowa w Stoczni Cesarskiej",
    altEn: "Hala Radość — event venue at the Imperial Shipyard",
  },
  hero: {
    src: "/images/hero/konferencja-widownia.webp",
    alt: "Widownia podczas konferencji w Sali Głównej Hali Radość",
    altEn: "Audience during a conference in the Main Hall of Hala Radość",
  },
  aboutIntro: {
    src: "/images/home/poznaj-nas.webp",
    alt: "Goście i atmosfera Hali Radość — poznaj naszą przestrzeń",
    altEn: "Guests and atmosphere at Hala Radość — meet our venue",
  },
  location: {
    src: "/images/lokalizacja/hala-z-drona-pinezka.webp",
    alt: "Hala Radość na terenie Stoczni Cesarskiej — widok z drona z oznaczoną lokalizacją",
    altEn: "Hala Radość at the Imperial Shipyard — drone view with location pin",
  },
  contactPhoto: {
    src: "/images/hero/powitanie-w-hali.webp",
    alt: "Powitanie gości przy wejściu do Hali Radość",
    altEn: "Welcoming guests at the entrance to Hala Radość",
  },
  wynajemHero: {
    src: "/images/konferencja-ukraine.webp",
    alt: "Goście przed ceglaną fasadą Hali Radość podczas wydarzenia",
    altEn: "Guests outside the brick façade of Hala Radość during an event",
  },
  pageHeroes: {
    spaces: {
      src: "/images/home/blok-sala-koncertowa.webp",
      alt: "Sala koncertowa Hali Radość — widok na scenę i widownię",
      altEn: "Hala Radość concert hall — view of the stage and seating",
    },
    contact: {
      src: "/images/hero/powitanie-w-hali.webp",
      alt: "Powitanie gości przy wejściu do Hali Radość",
      altEn: "Welcoming guests at the entrance to Hala Radość",
    },
    realizations: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
      alt: "Sala koncertowa Hali Radość przygotowana na wydarzenie",
      altEn: "Hala Radość concert hall set up for an event",
    },
  },
  spaces: {
    salaGlowna: {
      src: "/images/home/blok-sala-koncertowa.webp",
      alt: "Sala koncertowa Hali Radość — scena i pusta widownia",
      altEn: "Hala Radość concert hall — stage and empty seating",
    },
    saleKonferencyjne: {
      src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-3.webp",
      alt: "Sala konferencyjna Hali Radość — stół i krzesła w kameralnym wnętrzu",
      altEn: "Hala Radość conference room — table and chairs in an intimate interior",
      objectClassName: "object-[center_65%]",
    },
    foyer: {
      src: "/images/przestrzenie/foyer/foyer-1.webp",
      alt: "Foyer Hali Radość — przestronna strefa wejściowa",
      altEn: "Hala Radość foyer — spacious entrance area",
    },
    kawiarnia: {
      src: "/images/przestrzenie/kawiarnia/kawiarnia-1.webp",
      alt: "Przestrzeń kawiarniana Hali Radość — bar i strefa siedząca",
      altEn: "Hala Radość café space — bar and seating area",
    },
  },
  /** Placeholdery okładek realizacji — pełna podmiana w zadaniu 005. */
  realizations: {
    ukraineRecovery: {
      src: "/images/konferencja-ukraine.webp",
      alt: "Goście przed wejściem do Hali Radość podczas konferencji",
      altEn: "Guests outside Hala Radość during a conference",
    },
    concert: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
      alt: "Sala koncertowa Hali Radość przygotowana na wydarzenie",
      altEn: "Hala Radość concert hall set up for an event",
    },
    openDay: {
      src: "/images/hero/konferencja-widownia.webp",
      alt: "Widownia podczas wydarzenia w Hali Radość",
      altEn: "Audience during an event at Hala Radość",
    },
    workshop: {
      src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-2.webp",
      alt: "Sala konferencyjna podczas warsztatu",
      altEn: "Conference room during a workshop",
      objectClassName: "object-[center_28%]",
    },
  },
  homeGallery: [
    {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
      alt: "Sala koncertowa z widokiem na scenę i rzędy krzeseł",
      altEn: "Concert hall with a view of the stage and rows of chairs",
    },
    {
      src: "/images/home/koncert-swiateczny.webp",
      alt: "Publiczność podczas koncertu świątecznego w Hali Radość",
      altEn: "Audience during a Christmas concert at Hala Radość",
      objectClassName: "object-[center_40%]",
    },
    {
      src: "/images/home/zespol-kawiarni.webp",
      alt: "Zespół przy barze w przestrzeni kawiarnianej Hali Radość",
      altEn: "Team at the bar in the café space of Hala Radość",
    },
    {
      src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-2.webp",
      alt: "Kameralna sala konferencyjna z długim stołem",
      altEn: "Intimate conference room with a long table",
      objectClassName: "object-[center_70%]",
    },
    {
      src: "/images/home/wejscie-do-hali.webp",
      alt: "Wejście do Hali Radość — ceglana fasada i drzwi",
      altEn: "Entrance to Hala Radość — brick façade and doors",
      objectClassName: "object-[center_25%]",
    },
    {
      src: "/images/przestrzenie/foyer/foyer-1.webp",
      alt: "Foyer Hali Radość z industrialnym charakterem",
      altEn: "Hala Radość foyer with an industrial character",
    },
    {
      src: "/images/przestrzenie/foyer/zaplecze-sanitarne-1.webp",
      alt: "Zaplecze sanitarne Hali Radość — czysta, jasna toaleta",
      altEn: "Sanitary facilities at Hala Radość — clean, bright restroom",
      objectClassName: "object-[center_30%]",
    },
    {
      src: "/images/home/nakryty-stol.webp",
      alt: "Elegancko nakryty stół w Hali Radość",
      altEn: "Elegantly set table at Hala Radość",
      objectClassName: "object-[center_35%]",
    },
  ] as ImageAsset[],
};
