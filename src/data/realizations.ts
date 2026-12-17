import type { InquiryEventType } from "./inquiry";

export type RealizationCategory =
  | "koncerty"
  | "konferencje"
  | "bankiety"
  | "warsztaty"
  | "okolicznosciowe"
  | "kultura";

export type RealizationGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Realization = {
  id: string;
  title: string;
  categories: RealizationCategory[];
  categoryLabel: string;
  summary: string;
  fullDescription: string;
  format: string;
  zones: string[];
  image: { src: string; alt: string };
  gallery: RealizationGalleryImage[];
  published: boolean;
  inquiryEventType: InquiryEventType;
};

export const realizationCategories: Array<{
  id: "wszystkie" | RealizationCategory;
  label: string;
}> = [
  { id: "wszystkie", label: "Wszystkie" },
  { id: "koncerty", label: "Koncerty" },
  { id: "konferencje", label: "Konferencje" },
  { id: "bankiety", label: "Bankiety" },
  { id: "warsztaty", label: "Warsztaty" },
  { id: "okolicznosciowe", label: "Okolicznościowe" },
  { id: "kultura", label: "Kultura" },
];

function categoryLabel(categories: RealizationCategory[]): string {
  const labels: Record<RealizationCategory, string> = {
    koncerty: "Koncerty",
    konferencje: "Konferencje",
    bankiety: "Bankiety",
    warsztaty: "Warsztaty",
    okolicznosciowe: "Okolicznościowe",
    kultura: "Kultura",
  };
  return categories.map((c) => labels[c]).join(" · ");
}

export const realizations: Realization[] = [
  {
    id: "swiateczny-koncert-michala-krola",
    title: "Świąteczny koncert Michała Króla",
    categories: ["koncerty", "kultura"],
    categoryLabel: categoryLabel(["koncerty", "kultura"]),
    summary:
      "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
    fullDescription:
      "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
    format: "Koncert świąteczny",
    zones: ["Sala koncertowa", "Foyer"],
    image: {
      src: "/images/home/koncert-swiateczny.webp",
      alt: "Publiczność podczas świątecznego koncertu w Hali Radość",
    },
    gallery: [
      {
        src: "/images/home/koncert-swiateczny.webp",
        alt: "Publiczność podczas świątecznego koncertu w Hali Radość",
      },
    ],
    published: true,
    inquiryEventType: "koncert",
  },
  {
    id: "dzien-otwarty-hali-radosc",
    title: "Dzień Otwarty Hali Radość",
    categories: ["kultura", "okolicznosciowe"],
    categoryLabel: categoryLabel(["kultura", "okolicznosciowe"]),
    summary:
      "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
    fullDescription:
      "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
    format: "Wydarzenie otwarte",
    zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
    image: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-4.webp",
      alt: "Sala koncertowa Hali Radość podczas Dnia Otwartego",
    },
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-4.webp",
        alt: "Sala koncertowa Hali Radość podczas Dnia Otwartego",
      },
    ],
    published: true,
    inquiryEventType: "wystawa",
  },
  {
    id: "ukraine-recovery",
    title: "Ukraine Recovery",
    categories: ["konferencje"],
    categoryLabel: categoryLabel(["konferencje"]),
    summary:
      "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
    fullDescription:
      "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
    format: "Konferencja międzynarodowa",
    zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
    image: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-6.webp",
      alt: "Sala koncertowa podczas konferencji Ukraine Recovery",
    },
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-6.webp",
        alt: "Sala koncertowa podczas konferencji Ukraine Recovery",
      },
      {
        src: "/images/konferencja-ukraine.webp",
        alt: "Goście przed wejściem do Hali Radość podczas Ukraine Recovery",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-4.webp",
        alt: "Foyer Hali Radość podczas konferencji Ukraine Recovery",
      },
    ],
    published: true,
    inquiryEventType: "konferencja",
  },
  {
    id: "baby-shower",
    title: "Baby shower",
    categories: ["okolicznosciowe"],
    categoryLabel: categoryLabel(["okolicznosciowe"]),
    summary:
      "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
    fullDescription:
      "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
    format: "Przyjęcie okolicznościowe",
    zones: ["Foyer", "Kawiarnia"],
    image: {
      src: "/images/przestrzenie/foyer/foyer-1.webp",
      alt: "Foyer Hali Radość — miejsce na kameralne przyjęcie",
    },
    gallery: [
      {
        src: "/images/przestrzenie/foyer/foyer-1.webp",
        alt: "Foyer Hali Radość — miejsce na kameralne przyjęcie",
      },
    ],
    published: false,
    inquiryEventType: "gala",
  },
  {
    id: "brunch-w-foyer",
    title: "Brunch w foyer",
    categories: ["bankiety", "okolicznosciowe"],
    categoryLabel: categoryLabel(["bankiety", "okolicznosciowe"]),
    summary:
      "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
    fullDescription:
      "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
    format: "Spotkanie brunchowe",
    zones: ["Foyer", "Kawiarnia"],
    image: {
      src: "/images/przestrzenie/foyer/foyer-3.webp",
      alt: "Foyer Hali Radość przygotowane na brunch",
    },
    gallery: [
      {
        src: "/images/przestrzenie/foyer/foyer-3.webp",
        alt: "Foyer Hali Radość przygotowane na brunch",
      },
    ],
    published: false,
    inquiryEventType: "gala",
  },
  {
    id: "konferencja-psychologiczna",
    title: "Konferencja psychologiczna o zdrowiu psychicznym dzieci",
    categories: ["konferencje"],
    categoryLabel: categoryLabel(["konferencje"]),
    summary:
      "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
    fullDescription:
      "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
    format: "Konferencja edukacyjna",
    zones: ["Sala koncertowa", "Foyer", "Kawiarnia"],
    image: {
      src: "/images/hero/konferencja-widownia.webp",
      alt: "Widownia podczas konferencji w Hali Radość",
    },
    gallery: [
      {
        src: "/images/hero/konferencja-widownia.webp",
        alt: "Widownia podczas konferencji w Hali Radość",
      },
    ],
    published: true,
    inquiryEventType: "konferencja",
  },
  {
    id: "kameralne-koncerty",
    title: "Kameralne koncerty",
    categories: ["koncerty", "kultura"],
    categoryLabel: categoryLabel(["koncerty", "kultura"]),
    summary:
      "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
    fullDescription:
      "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
    format: "Koncert kameralny",
    zones: ["Sala koncertowa"],
    image: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
      alt: "Sala koncertowa Hali Radość gotowa na kameralny koncert",
    },
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
        alt: "Sala koncertowa Hali Radość gotowa na kameralny koncert",
      },
    ],
    published: false,
    inquiryEventType: "koncert",
  },
  {
    id: "koncerty-chorale",
    title: "Koncerty chóralne",
    categories: ["koncerty", "kultura"],
    categoryLabel: categoryLabel(["koncerty", "kultura"]),
    summary:
      "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
    fullDescription:
      "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
    format: "Koncert chóralny",
    zones: ["Sala koncertowa", "Foyer"],
    image: {
      src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
      alt: "Sala koncertowa Hali Radość — przestrzeń na koncert chóralny",
    },
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
        alt: "Sala koncertowa Hali Radość — przestrzeń na koncert chóralny",
      },
    ],
    published: false,
    inquiryEventType: "koncert",
  },
];
