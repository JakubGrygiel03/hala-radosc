import { images } from "./images";
import type { InquiryEventType } from "./inquiry";

export type RealizationCategory =
  | "konferencje"
  | "koncerty"
  | "kultura"
  | "warsztaty"
  | "spotkania";

export type RealizationGalleryImage = {
  src: string;
  alt: string;
  altEn?: string;
  caption?: string;
};

export type Realization = {
  id: string;
  title: string;
  category: RealizationCategory;
  categoryLabel: string;
  summary: string;
  fullDescription: string;
  format: string;
  zones: string[];
  scale: string;
  image: { src: string; alt: string; altEn?: string };
  gallery: RealizationGalleryImage[];
  /** Prefill typu wydarzenia w konfiguratorze */
  inquiryEventType: InquiryEventType;
};

export const realizationCategories: Array<{
  id: "wszystkie" | RealizationCategory;
  label: string;
}> = [
  { id: "wszystkie", label: "Wszystkie" },
  { id: "konferencje", label: "Konferencje" },
  { id: "koncerty", label: "Koncerty" },
  { id: "kultura", label: "Kultura i Miasto" },
  { id: "warsztaty", label: "Warsztaty" },
  { id: "spotkania", label: "Spotkania kameralne" },
];

/** Placeholdery do czasu dedykowanych galerii wydarzeń od Ani. */
const coverConcert = {
  src: "/images/home/koncert-swiateczny.webp",
  alt: "Publiczność podczas koncertu w Hali Radość",
  altEn: "Audience during a concert at Hala Radość",
} as const;

const coverConference = {
  src: images.hero.src,
  alt: images.hero.alt,
  altEn: images.hero.altEn,
} as const;

const coverWelcome = {
  src: images.contactPhoto.src,
  alt: images.contactPhoto.alt,
  altEn: images.contactPhoto.altEn,
} as const;

const coverWorkshop = {
  src: images.spaces.saleKonferencyjne.src,
  alt: images.spaces.saleKonferencyjne.alt,
  altEn: images.spaces.saleKonferencyjne.altEn,
} as const;

const coverCafe = {
  src: images.spaces.kawiarnia.src,
  alt: images.spaces.kawiarnia.alt,
  altEn: images.spaces.kawiarnia.altEn,
} as const;

export const realizations: Realization[] = [
  // TODO: Ania — dedykowana galeria z ludźmi (koncert Michała Króla)
  {
    id: "koncert-michala-krola",
    title: "Koncert Michała Króla",
    category: "koncerty",
    categoryLabel: "Koncerty",
    summary:
      "Wieczór muzyczny na scenie Sali Koncertowej — pełna widownia i klimat industrialnego wnętrza.",
    fullDescription:
      "Koncert Michała Króla w Sali Koncertowej Hali Radość. Scena, oświetlenie i nagłośnienie obiektu stworzyły ciepłą, kameralną atmosferę wieczoru muzycznego. Goście korzystali także ze strefy foyer i kawiarnianej w przerwie.",
    format: "Koncert / widowisko",
    zones: ["Sala Koncertowa", "Foyer", "Kawiarnia"],
    scale: "średnia–duża",
    image: coverConcert,
    gallery: [
      {
        src: coverConcert.src,
        alt: "Koncert Michała Króla — Sala Koncertowa Hali Radość",
        altEn: "Michał Król concert — Concert Hall at Hala Radość",
      },
      {
        src: coverConference.src,
        alt: "Publiczność podczas wydarzenia w Hali Radość",
        altEn: "Audience during an event at Hala Radość",
      },
    ],
    inquiryEventType: "koncert",
  },
  // TODO: Ania — dedykowana galeria z ludźmi (UkraineRecovery)
  {
    id: "ukraine-recovery",
    title: "Event Ukraina / UkraineRecovery",
    category: "konferencje",
    categoryLabel: "Konferencje",
    summary:
      "Duża konferencja z obsługą multimedialną, rejestracją w foyer i strefą networkingową.",
    fullDescription:
      "Wydarzenie UkraineRecovery zgromadziło gości w Sali Koncertowej z pełnym zapleczem scenicznym i multimedialnym. Foyer służyło rejestracji i networkingowi, a przestrzeń kawiarniana — przerwom kawowym między sesjami.",
    format: "Konferencja / kongres",
    zones: ["Sala Koncertowa", "Foyer", "Kawiarnia"],
    scale: "duża / międzynarodowa",
    image: coverWelcome,
    gallery: [
      {
        src: coverWelcome.src,
        alt: "UkraineRecovery — powitanie gości w Hali Radość",
        altEn: "UkraineRecovery — welcoming guests at Hala Radość",
      },
      {
        src: coverConference.src,
        alt: "Goście wydarzenia w industrialnej przestrzeni Hali Radość",
        altEn: "Event guests in the industrial space of Hala Radość",
      },
    ],
    inquiryEventType: "konferencja",
  },
  // TODO: Ania — dedykowana galeria z ludźmi (konferencja psychologiczna)
  {
    id: "konferencja-psychologiczna",
    title: "Konferencja Psychologiczna",
    category: "konferencje",
    categoryLabel: "Konferencje",
    summary:
      "Format konferencyjny z panelem w sali głównej i ścieżkami warsztatowymi w salach bocznych.",
    fullDescription:
      "Konferencja psychologiczna połączyła wykłady w Sali Koncertowej z kameralnymi sesjami w salach konferencyjnych. Uczestnicy korzystali z foyer przy rejestracji oraz z przestrzeni kawiarnianej podczas przerw.",
    format: "Konferencja / warsztaty",
    zones: ["Sala Koncertowa", "Sale Konferencyjne", "Foyer", "Kawiarnia"],
    scale: "średnia–duża",
    image: coverConference,
    gallery: [
      {
        src: coverConference.src,
        alt: "Sala Koncertowa podczas konferencji psychologicznej",
        altEn: "Concert Hall during the psychology conference",
      },
      {
        src: coverWorkshop.src,
        alt: "Sala warsztatowa — sesja równoległa",
        altEn: "Workshop room — parallel session",
      },
      {
        src: coverCafe.src,
        alt: "Przestrzeń kawiarniana w przerwie konferencji",
        altEn: "Café space during a conference break",
      },
    ],
    inquiryEventType: "konferencja",
  },
  // TODO: Ania — dedykowana galeria z ludźmi (koncert Tomasza Żółtko)
  {
    id: "koncert-tomasza-zoltko",
    title: "Koncert Tomasza Żółtko",
    category: "koncerty",
    categoryLabel: "Koncerty",
    summary:
      "Koncert na żywo z pełnym zapleczem scenicznym Hali Radość i gościnną atmosferą foyer.",
    fullDescription:
      "Koncert Tomasza Żółtko wypełnił Salę Koncertową energią występu na żywo. Obiekt zapewnił scenę, nagłośnienie i oświetlenie, a foyer i przestrzeń kawiarniana dopełniły wieczór przed i po występie.",
    format: "Koncert / widowisko",
    zones: ["Sala Koncertowa", "Foyer", "Kawiarnia"],
    scale: "średnia–duża",
    image: {
      src: images.spaces.salaGlowna.src,
      alt: "Scena Hali Radość podczas koncertu Tomasza Żółtko",
      altEn: "Hala Radość stage during Tomasz Żółtko's concert",
    },
    gallery: [
      {
        src: images.spaces.salaGlowna.src,
        alt: "Scena Hali Radość podczas koncertu Tomasza Żółtko",
        altEn: "Hala Radość stage during Tomasz Żółtko's concert",
      },
      {
        src: coverConcert.src,
        alt: "Goście podczas wydarzenia muzycznego",
        altEn: "Guests during a music event",
      },
    ],
    inquiryEventType: "koncert",
  },
  // TODO: Ania — dedykowana galeria z ludźmi (festyn Dzień Dziecka)
  {
    id: "festyn-dzien-dziecka",
    title: "Festyn na Dzień Dziecka",
    category: "kultura",
    categoryLabel: "Kultura i Miasto",
    summary:
      "Otwarte wydarzenie rodzinne wpisane w życie Stoczni Cesarskiej i lokalnej społeczności.",
    fullDescription:
      "Festyn na Dzień Dziecka otworzył przestrzenie Hali Radość na rodziny i mieszkańców. Sala Koncertowa, foyer i sale boczne pracowały jako strefy atrakcji, spotkań i wspólnej zabawy w industrialnym klimacie obiektu.",
    format: "Wydarzenie miejskie / rodzinne",
    zones: ["Sala Koncertowa", "Foyer", "Sale Konferencyjne"],
    scale: "otwarte / miejskie",
    image: coverWelcome,
    gallery: [
      {
        src: coverWelcome.src,
        alt: "Festyn na Dzień Dziecka w Hali Radość",
        altEn: "Children's Day festival at Hala Radość",
      },
      {
        src: images.spaces.foyer.src,
        alt: "Wejście i Foyer wypełnione gośćmi festynu",
        altEn: "Entrance and foyer filled with festival guests",
      },
    ],
    inquiryEventType: "wystawa",
  },
  // TODO: Ania — dedykowana galeria z ludźmi (babyshower)
  {
    id: "kameralne-przyjecie-babyshower",
    title: "Kameralne przyjęcie / Babyshower",
    category: "spotkania",
    categoryLabel: "Spotkania kameralne",
    summary:
      "Ciepłe, kameralne przyjęcie w salach bocznych i przestrzeni kawiarnianej — bez hotelowego chłodu.",
    fullDescription:
      "Babyshower w kameralnej aranżacji sal konferencyjnych i przestrzeni kawiarnianej. Elastyczny układ mebli, możliwość cateringu zewnętrznego lub własnego oraz przyjazna atmosfera wyróżniają Halę Radość na tle typowych sal hotelowych.",
    format: "Spotkanie kameralne",
    zones: ["Sale Konferencyjne", "Kawiarnia"],
    scale: "kameralna",
    image: {
      src: "/images/home/nakryty-stol.webp",
      alt: "Kameralne przyjęcie — elegancko nakryty stół w Hali Radość",
      altEn: "Intimate gathering — elegantly set table at Hala Radość",
    },
    gallery: [
      {
        src: "/images/home/nakryty-stol.webp",
        alt: "Kameralne przyjęcie w Hali Radość",
        altEn: "Intimate gathering at Hala Radość",
      },
      {
        src: coverCafe.src,
        alt: "Przestrzeń kawiarniana podczas spotkania",
        altEn: "Café space during a gathering",
      },
    ],
    inquiryEventType: "szkolenie",
  },
];
