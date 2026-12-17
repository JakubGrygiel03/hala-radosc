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

export type SpaceGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type SpaceFloorPlan = {
  id: string;
  title: string;
  capacityLabel: string;
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type Space = {
  id: SpaceId;
  name: string;
  shortName: string;
  subtitle: string;
  order: number;
  description: string;
  overview: string[];
  uses: string[];
  layouts: SpaceLayout[];
  equipment: string[];
  idealFor: string[];
  technicalSpecs: string[];
  gallery: SpaceGalleryImage[];
  floorPlans: SpaceFloorPlan[];
  image: { src: string; alt: string; objectClassName?: string };
};

export const spaces: Space[] = [
  {
    id: "sala-glowna",
    name: "Sala Koncertowa",
    shortName: "Sala Koncertowa",
    subtitle: "Sala Główna Hali Radość",
    order: 1,
    description:
      "Największa przestrzeń Hali Radość. Przestronna sala ze sceną, oświetleniem scenicznym i pełną elastycznością aranżacji — od konferencji i gal po koncerty na żywo.",
    overview: [
      "Sala koncertowa to największa przestrzeń Hali Radość, łącząca industrialny charakter wnętrza z nowoczesnym zapleczem technicznym i scenicznym.",
      "Przestronna sala, mieszcząca do 250 osób, wyposażona w ekran LED, nagłośnienie oraz oświetlenie sceniczne, stwarza doskonałe warunki do realizacji wydarzeń muzycznych, biznesowych, kulturalnych i edukacyjnych.",
      "Elastyczne możliwości aranżacji pozwalają dostosować przestrzeń do indywidualnych potrzeb organizatorów i charakteru wydarzenia.",
    ],
    uses: ["Konferencje", "Koncerty", "Gale", "Premiery", "Nagrania wideo"],
    layouts: [
      {
        label: "Układ teatralny / konferencyjny",
        capacity: "Do 250 osób",
      },
      {
        label: "Układ koncertowy",
        capacity: "Konfiguracja indywidualna",
      },
      {
        label: "Układ bankietowy / warsztatowy",
        capacity: "Konfiguracja indywidualna",
      },
    ],
    equipment: [
      "Scena na podwyższeniu",
      "Ekran LED 6 × 3 m",
      "Nagłośnienie i oświetlenie sceniczne",
      "Mikrofony przewodowe i bezprzewodowe",
    ],
    idealFor: [
      "Koncerty i występy artystyczne",
      "Konferencje i kongresy",
      "Eventy i integracje firmowe",
      "Szkolenia i warsztaty",
      "Wystawy i wydarzenia kulturalne",
      "Gale i akcje charytatywne",
      "Projekcje filmowe",
      "Produkcje filmowe i fotograficzne",
    ],
    // TODO: Ania — dokładna powierzchnia sali i wymiary sceny (na WP też puste placeholdery)
    technicalSpecs: [
      "Pojemność sali: do 250 osób",
      "Ekran LED o wymiarach 6 × 3 m",
      "System nagłośnienia scenicznego",
      "System oświetlenia scenicznego",
      "Scena na podwyższeniu",
      "Mikrofony przewodowe i bezprzewodowe",
      "Możliwość indywidualnej aranżacji widowni",
      "Zaplecze dla artystów i prelegentów (garderoba / green room)",
      "Dostęp do Wi-Fi i łącza kablowego",
      "Klimatyzacja, ogrzewanie i wentylacja",
      "Możliwość zapewnienia obsługi technicznej (lub praca własnej ekipy z opiekunem Hali)",
      "Dostępność dla osób z niepełnosprawnościami (parter bez barier + przystosowana toaleta)",
      "Dostęp do miejsc parkingowych i bezpośredni podjazd pod boczne wejście do załadunku",
    ],
    // TODO: Ania — 3–6 zdjęć PUSTEJ Sali Koncertowej (obecnie mieszanka event/placeholder)
    gallery: [
      {
        src: images.spaces.salaGlowna.src,
        alt: "Sala Koncertowa Hali Radość — widok na scenę i płytę sali",
      },
      {
        src: images.hero.src,
        alt: "Sala Koncertowa podczas wydarzenia z pełną widownią",
      },
      {
        src: images.heroExterior.src,
        alt: "Hala Radość na terenie Stoczni Cesarskiej — budynek z zewnątrz",
      },
    ],
    floorPlans: [
      // TODO: Gosia — rzuty PNG/JPG (teatralny / koncertowy / bankietowy) + dokładne pojemności z rysunków
      {
        id: "teatralny",
        title: "Układ teatralny / konferencyjny",
        capacityLabel: "Do 250 osób",
        note: "Ustawienie widowni i sceny dopasujemy do programu wydarzenia.",
        imageSrc: undefined,
      },
      {
        id: "koncertowy",
        title: "Układ koncertowy",
        capacityLabel: "Konfiguracja indywidualna",
        note: "Otwarta płyta sali ze sceną — aranżacja pod charakter występu.",
        imageSrc: undefined,
      },
      {
        id: "bankietowy",
        title: "Układ bankietowy / warsztatowy",
        capacityLabel: "Konfiguracja indywidualna",
        note: "Stoły, strefy pracy i komunikacja — układ pod Twój scenariusz.",
        imageSrc: undefined,
      },
    ],
    image: images.spaces.salaGlowna,
  },
  {
    id: "sale-konferencyjne",
    name: "Sale Konferencyjne",
    shortName: "Sale Konferencyjne",
    subtitle: "Kameralne sale warsztatowe i breakout",
    order: 2,
    description:
      "Cztery kameralne sale (do 30 osób każda) na szkolenia, warsztaty, panele równoległe oraz zaplecze dla prelegentów i artystów — z możliwością połączenia sal 3 i 4.",
    overview: [
      "Sale konferencyjne Hali Radość to cztery kameralne, wydzielone pomieszczenia — każde do 30 osób — idealne na szkolenia, warsztaty i ścieżki tematyczne towarzyszące większym wydarzeniom.",
      "Dwie sale wyposażone są w ekrany interaktywne 86\". Sale 3 i 4 można połączyć w jedną większą przestrzeń. Sprawdzają się jako breakout rooms przy konferencjach w Sali Głównej, a także samodzielnie — na spotkania zarządu, sesje strategiczne lub zaplecze VIP.",
    ],
    uses: [
      "Szkolenia",
      "Spotkania zarządu",
      "Warsztaty",
      "Pokoje dla prelegentów",
    ],
    layouts: [
      {
        label: "Warsztatowy / U-kształt",
        capacity: "Do 30 osób na salę",
      },
      {
        label: "Szkoleniowy",
        capacity: "Do 30 osób na salę · sale 3+4 do połączenia",
      },
    ],
    equipment: [
      "4 sale konferencyjne (do 30 osób każda)",
      "2 sale z ekranami interaktywnymi 86\"",
      "Możliwość połączenia sal 3 i 4",
      "Wi-Fi",
      "Elastyczna aranżacja mebli",
    ],
    idealFor: [
      "Szkolenia i warsztaty",
      "Spotkania zarządu i sesje strategiczne",
      "Panele równoległe (breakout rooms)",
      "Zaplecze VIP / pokoje dla prelegentów",
    ],
    // TODO: Ania — dokładna łączna powierzchnia sal konferencyjnych (m²)
    technicalSpecs: [
      "4 wydzielone sale konferencyjne obok Sali Głównej",
      "Pojemność: do 30 osób na salę",
      "2 sale z ekranami interaktywnymi 86\"",
      "Możliwość połączenia sal 3 i 4 w jedną większą przestrzeń",
      "Elastyczna aranżacja mebli (szkoleniowa, U-kształt, warsztatowa)",
      "Dostęp do Wi-Fi",
      "Możliwość łączenia z wynajmem Sali Głównej i Foyer",
    ],
    // TODO: Ania — zdjęcia pustych sal konferencyjnych
    gallery: [
      {
        src: images.spaces.saleKonferencyjne.src,
        alt: "Sala konferencyjna Hali Radość — układ warsztatowy",
      },
    ],
    floorPlans: [
      // TODO: Gosia — rzut sal konferencyjnych
      {
        id: "warsztatowy",
        title: "Układ warsztatowy / U-kształt",
        capacityLabel: "Do 30 osób na salę",
        note: "Układ dopasujemy do wielkości grupy i formatu pracy.",
        imageSrc: undefined,
      },
      {
        id: "szkoleniowy",
        title: "Układ szkoleniowy",
        capacityLabel: "Do 30 osób · sale 3+4 do połączenia",
        note: "Ustawienie pod prezentacje, szkolenia i ścieżki tematyczne.",
        imageSrc: undefined,
      },
    ],
    image: images.spaces.saleKonferencyjne,
  },
  {
    id: "foyer",
    name: "Foyer",
    shortName: "Foyer",
    subtitle: "Strefa powitalna i networking",
    order: 3,
    description:
      "Przestronna strefa wejściowa z industrialnym charakterem — na rejestrację, stoiska partnerów, networking i wystawy.",
    overview: [
      "Foyer Hali Radość to przestronna, doświetlona strefa wejściowa z industrialnym charakterem — pierwsze wrażenie Twoich gości.",
      "Sprawdza się przy rejestracji uczestników, stoiskach partnerskich, networkingu w przerwach oraz kameralnych wystawach fotografii i sztuki.",
    ],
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
        capacity: "Przestrzeń pod ekspozycje i networking",
      },
    ],
    equipment: [
      "Naturalne światło",
      "Wbudowane nagłośnienie",
      "Miejsce na stoiska",
      "Strefa powitalna",
    ],
    idealFor: [
      "Rejestracja i powitanie gości",
      "Strefa Expo / stoiska partnerów",
      "Networking w przerwach",
      "Wystawy i ekspozycje",
    ],
    // TODO: Ania — dokładna powierzchnia Foyer (m²)
    technicalSpecs: [
      "Bezpośrednie wejście z zewnątrz z poziomu parteru",
      "Industrialna, doświetlona strefa wejściowa",
      "Wbudowane nagłośnienie",
      "Elastyczna powierzchnia pod rejestrację i stoiska",
      "Możliwość łączenia z Salą Główną i Kawiarnią",
      "Dostępność bez barier (parter)",
    ],
    // TODO: Ania — zdjęcia pustego Foyer
    gallery: [
      {
        src: images.spaces.foyer.src,
        alt: "Foyer Hali Radość — strefa wejściowa",
      },
    ],
    floorPlans: [
      // TODO: Gosia — rzut Foyer
      {
        id: "expo",
        title: "Układ stójka / Expo",
        capacityLabel: "Konfiguracja indywidualna",
        note: "Rozstaw rejestracji i stoisk dopasujemy do scenariusza wydarzenia.",
        imageSrc: undefined,
      },
    ],
    image: images.spaces.foyer,
  },
  {
    id: "kawiarnia",
    name: "Kawiarnia",
    shortName: "Kawiarnia",
    subtitle: "Przestrzeń kawiarniana i zaplecze sanitarne",
    order: 4,
    description:
      "Przestrzeń kawiarniana z możliwością obsługi baristycznej, organizacji przerw kawowych oraz współpracy z cateringiem zewnętrznym lub wniesienia własnego cateringu przez organizatora.",
    overview: [
      "Kawiarnia Hali Radość to przestrzeń kawiarniana z zapleczem sanitarnym — ciepła, gościnna strefa towarzysząca wydarzeniom w obiekcie.",
      "Możliwa jest obsługa baristyczna oraz organizacja przerw kawowych. Catering na wydarzenie realizujemy we współpracy z firmami zewnętrznymi albo poprzez wniesienie własnego cateringu przez organizatora.",
    ],
    uses: [
      "Przerwy kawowe",
      "Obsługa baristyczna",
      "Strefa relaksu",
      "Catering zewnętrzny lub własny",
    ],
    layouts: [
      {
        label: "Przerwa kawowa",
        capacity: "Strefa kawowa i relaksu przy wydarzeniu",
      },
      {
        label: "Spotkanie kameralne",
        capacity: "Ciepła aranżacja pod mniejsze formaty",
      },
    ],
    equipment: [
      "Zestaw baristyczny",
      "2 lodówki i zamrażarka",
      "Zaplecze sanitarne",
      "Strefa siedząca",
    ],
    idealFor: [
      "Przerwy kawowe przy konferencjach i szkoleniach",
      "Obsługa baristyczna podczas eventów",
      "Strefa relaksu dla gości",
      "Współpraca z cateringiem zewnętrznym lub własnym",
    ],
    // TODO: Ania — dokładna powierzchnia Kawiarni (m²)
    technicalSpecs: [
      "Przestrzeń kawiarniana z zapleczem sanitarnym",
      "Zestaw baristyczny",
      "2 lodówki i zamrażarka",
      "Możliwość obsługi baristycznej",
      "Organizacja przerw kawowych przy wydarzeniach",
      "Współpraca z cateringiem zewnętrznym lub wniesienie własnego cateringu przez organizatora",
      "Strefa siedząca / relaksu",
      "Możliwość łączenia z wynajmem innych stref obiektu",
    ],
    // TODO: Ania — zdjęcia pustej przestrzeni kawiarnianej
    gallery: [
      {
        src: images.spaces.kawiarnia.src,
        alt: "Przestrzeń kawiarniana Hali Radość",
      },
    ],
    floorPlans: [
      // TODO: Gosia — rzut przestrzeni kawiarnianej
      {
        id: "kawowa",
        title: "Układ przerwy kawowej",
        capacityLabel: "Konfiguracja indywidualna",
        note: "Rozstaw strefy kawowej i siedzeń dopasujemy do liczby gości.",
        imageSrc: undefined,
      },
    ],
    image: images.spaces.kawiarnia,
  },
];

export const spacesById = Object.fromEntries(
  spaces.map((space) => [space.id, space]),
) as Record<SpaceId, Space>;

export function isSpaceId(value: string): value is SpaceId {
  return value in spacesById;
}
