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
  image: { src: string; alt: string };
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

export const realizations: Realization[] = [
  // TODO: Ania — okładka + galeria z ludźmi (koncert Michała Króla) + doprecyzowanie opisu/stref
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
    image: images.realizations.concert,
    gallery: [
      {
        src: images.realizations.concert.src,
        alt: "Koncert Michała Króla — Sala Koncertowa Hali Radość",
      },
      {
        src: images.hero.src,
        alt: "Publiczność podczas wydarzenia w Hali Radość",
      },
    ],
    inquiryEventType: "koncert",
  },
  // TODO: Ania — okładka + galeria z ludźmi (UkraineRecovery) + doprecyzowanie opisu/stref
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
    image: images.realizations.ukraineRecovery,
    gallery: [
      {
        src: images.realizations.ukraineRecovery.src,
        alt: "UkraineRecovery — goście przed wejściem do Hali Radość",
      },
      {
        src: images.hero.src,
        alt: "Goście wydarzenia w industrialnej przestrzeni Hali Radość",
      },
    ],
    inquiryEventType: "konferencja",
  },
  // TODO: Ania — okładka + galeria z ludźmi (konferencja psychologiczna) + doprecyzowanie opisu/stref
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
    image: images.spaces.salaGlowna,
    gallery: [
      {
        src: images.spaces.salaGlowna.src,
        alt: "Sala Koncertowa podczas konferencji psychologicznej",
      },
      {
        src: images.spaces.saleKonferencyjne.src,
        alt: "Sala warsztatowa — sesja równoległa",
      },
      {
        src: images.spaces.kawiarnia.src,
        alt: "Przestrzeń kawiarniana w przerwie konferencji",
      },
    ],
    inquiryEventType: "konferencja",
  },
  // TODO: Ania — okładka + galeria z ludźmi (koncert Tomasza Żółtko) + doprecyzowanie opisu/stref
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
    image: images.tech,
    gallery: [
      {
        src: images.tech.src,
        alt: "Scena Hali Radość podczas koncertu Tomasza Żółtko",
      },
      {
        src: images.hero.src,
        alt: "Goście podczas wydarzenia muzycznego",
      },
    ],
    inquiryEventType: "koncert",
  },
  // TODO: Ania — okładka + galeria z ludźmi (festyn Dzień Dziecka) + doprecyzowanie opisu/stref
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
    image: images.realizations.openDay,
    gallery: [
      {
        src: images.realizations.openDay.src,
        alt: "Festyn na Dzień Dziecka w Hali Radość",
      },
      {
        src: images.spaces.foyer.src,
        alt: "Wejście i Foyer wypełnione gośćmi festynu",
      },
    ],
    inquiryEventType: "wystawa",
  },
  // TODO: Ania — okładka + galeria z ludźmi (babyshower) + doprecyzowanie opisu/stref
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
    image: images.realizations.workshop,
    gallery: [
      {
        src: images.realizations.workshop.src,
        alt: "Kameralne przyjęcie w sali warsztatowej Hali Radość",
      },
      {
        src: images.spaces.kawiarnia.src,
        alt: "Przestrzeń kawiarniana podczas spotkania",
      },
    ],
    inquiryEventType: "szkolenie",
  },
];
