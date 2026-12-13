import { images } from "./images";

export type SpaceId =
  | "sala-glowna"
  | "sale-konferencyjne"
  | "foyer"
  | "kawiarnia";

export type SpaceLayout = {
  label: string;
  capacity: string;
};

export type Space = {
  id: SpaceId;
  name: string;
  shortName: string;
  order: number;
  description: string;
  uses: string[];
  layouts: SpaceLayout[];
  equipment: string[];
  image: { src: string; alt: string; objectClassName?: string };
};

export const spaces: Space[] = [
  {
    id: "sala-glowna",
    name: "Sala Główna (Koncertowa & Konferencyjna)",
    shortName: "Sala Główna",
    order: 1,
    description:
      "Serce Hali 40A. Przestronna, świetnie wygłuszona sala z profesjonalną sceną, oświetleniem scenicznym i pełną elastycznością aranżacji — od dużych konferencji biznesowych i gal po koncerty na żywo.",
    uses: ["Konferencje", "Koncerty", "Gale", "Premiery", "Nagrania wideo"],
    layouts: [
      {
        label: "Układ teatralny / konferencyjny",
        capacity:
          "Elastyczna konfiguracja dla kilkuset uczestników na płycie sali głównej",
      },
      {
        label: "Koncert stojący",
        capacity: "Otwarta płyta sali głównej ze sceną i pełnym zapleczem AV",
      },
      {
        label: "Układ bankietowy / okrągłe stoły",
          capacity: "Aranżacja dopasowana do scenariusza gal i spotkań firmowych",
      },
    ],
    equipment: [
      "Scena stała",
      "Nagłośnienie koncertowo-konferencyjne",
      "Oświetlenie sceniczne",
      "Projekcja / ekran",
    ],
    image: images.spaces.salaGlowna,
  },
  {
    id: "sale-konferencyjne",
    name: "Sale Konferencyjne i Warsztatowe",
    shortName: "Sale Konferencyjne",
    order: 2,
    description:
      "Kameralne, wydzielone przestrzenie idealne na panele równoległe (breakout rooms), szkolenia firmowe, warsztaty strategiczne lub zaplecze VIP / garderoby dla prelegentów i artystów.",
    uses: [
      "Szkolenia",
      "Spotkania zarządu",
      "Warsztaty",
      "Pokoje dla prelegentów",
    ],
    layouts: [
      {
        label: "Warsztatowy / U-kształt",
        capacity: "Kameralna aranżacja pod pracę zespołową i panele",
      },
      {
        label: "Szkoleniowy",
        capacity: "Układ pod prezentacje, szkolenia i ścieżki tematyczne",
      },
    ],
    equipment: ["Projektor / TV", "Wi-Fi", "Elastyczna aranżacja mebli"],
    image: images.spaces.saleKonferencyjne,
  },
  {
    id: "foyer",
    name: "Foyer & Strefa Powitalna",
    shortName: "Foyer",
    order: 3,
    description:
      "Przestronna, doświetlona strefa wejściowa z industrialnym charakterem. Idealna na rejestrację uczestników, stoiska wystawiennicze partnerów, networking w przerwach oraz wystawy fotografii i sztuki.",
    uses: [
      "Rejestracja gości",
      "Strefa Expo / partnerów",
      "Networking",
      "Wystawy",
    ],
    layouts: [
      {
        label: "Stójka / Expo",
        capacity: "Elastyczna powierzchnia pod stoiska i rejestrację",
      },
      {
        label: "Wystawa / galeria",
        capacity: "Przestrzeń pod ekspozycje i networking w przerwach",
      },
    ],
    equipment: [
      "Naturalne światło",
      "Miejsce na stoiska",
      "Strefa powitalna",
    ],
    image: images.spaces.foyer,
  },
  {
    id: "kawiarnia",
    name: "Kawiarnia & Strefa Cateringu",
    shortName: "Kawiarnia",
    order: 4,
    description:
      "Prawdziwa kawa speciality na miejscu i przestrzeń przygotowana pod przerwy kawowe oraz catering eventowy. Nadaje każdemu wydarzeniu ciepłą, gościnną atmosferę, która wyróżnia Halę Radość na tle chłodnych sal hotelowych.",
    uses: [
      "Przerwy kawowe",
      "Śniadania biznesowe",
      "Strefa relaksu",
      "Catering zewnętrzny",
    ],
    layouts: [
      {
        label: "Przerwa kawowa",
        capacity: "Obsługa pełnego eventu — kawa i strefa relaksu na miejscu",
      },
      {
        label: "Spotkanie kameralne",
        capacity: "Ciepła, gościnna aranżacja pod mniejsze formaty",
      },
    ],
    equipment: [
      "Kawa speciality",
      "Zaplecze cateringowe",
      "Strefa siedząca",
    ],
    image: images.spaces.kawiarnia,
  },
];

export const spacesById = Object.fromEntries(
  spaces.map((space) => [space.id, space]),
) as Record<SpaceId, Space>;
