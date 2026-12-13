import { images } from "./images";
import type { InquiryEventType } from "./inquiry";

export type RealizationCategory =
  | "konferencje"
  | "koncerty"
  | "kultura"
  | "warsztaty";

export type Realization = {
  id: string;
  title: string;
  category: RealizationCategory;
  categoryLabel: string;
  summary: string;
  format: string;
  zones: string[];
  scale: string;
  image: { src: string; alt: string };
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
];

export const realizations: Realization[] = [
  {
    id: "ukraine-recovery",
    title: "Konferencje międzynarodowe i biznesowe",
    category: "konferencje",
    categoryLabel: "Konferencje",
    summary:
      "Pełna sala, obsługa multimedialna i strefa networkingowa w foyer — m.in. formaty typu UkraineRecovery.",
    format: "Konferencja / kongres",
    zones: ["Sala Główna", "Foyer", "Kawiarnia"],
    scale: "duża / międzynarodowa",
    image: images.realizations.ukraineRecovery,
    inquiryEventType: "konferencja",
  },
  {
    id: "koncerty-na-zywo",
    title: "Koncerty i wieczory muzyczne",
    category: "koncerty",
    categoryLabel: "Koncerty",
    summary:
      "Klimatyczna scena, oświetlenie koncertowe i pełna widownia — akustyka sprawdzana co tydzień na żywo.",
    format: "Koncert / widowisko",
    zones: ["Sala Główna", "Foyer", "Kawiarnia"],
    scale: "średnia–duża",
    image: images.realizations.concert,
    inquiryEventType: "koncert",
  },
  {
    id: "dzien-otwarty",
    title: "Wydarzenia miejskie i kulturalne",
    category: "kultura",
    categoryLabel: "Kultura i Miasto",
    summary:
      "Dzień Otwarty Hali 40A, Noc Muzeów i inne formaty wpisane w mapę Stoczni Cesarskiej.",
    format: "Wydarzenie miejskie",
    zones: ["Sala Główna", "Foyer", "Sale Konferencyjne"],
    scale: "otwarte / miejskie",
    image: images.realizations.openDay,
    inquiryEventType: "wystawa",
  },
  {
    id: "warsztaty-firmowe",
    title: "Warsztaty i spotkania kameralne",
    category: "warsztaty",
    categoryLabel: "Warsztaty",
    summary:
      "Wykorzystanie sal konferencyjnych i kawiarni — od warsztatów zespołowych po spotkania all-hands.",
    format: "Szkolenie / warsztat",
    zones: ["Sale Konferencyjne", "Kawiarnia"],
    scale: "kameralna–średnia",
    image: images.realizations.workshop,
    inquiryEventType: "szkolenie",
  },
];
