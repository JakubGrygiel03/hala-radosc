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
  altEn?: string;
  caption?: string;
  objectClassName?: string;
};

export type SpaceFloorPlan = {
  id: string;
  title: string;
  capacityLabel: string;
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageAltEn?: string;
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
  sanitaryGallery?: SpaceGalleryImage[];
  floorPlans: SpaceFloorPlan[];
  image: { src: string; alt: string; altEn?: string; objectClassName?: string };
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
        label: "Układ bankietowy",
        capacity: "13 stołów po 8 osób, 104 miejsca",
      },
      {
        label: "Układ mieszany: stoły i widownia",
        capacity: "146 miejsc",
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
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
        alt: "Sala koncertowa — widok na scenę i rzędy krzeseł",
        altEn: "Concert hall — view of the stage and rows of chairs",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-2.webp",
        alt: "Sala koncertowa z industrialnym sufitem i oświetleniem",
        altEn: "Concert hall with industrial ceiling and lighting",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-3.webp",
        alt: "Pusta sala koncertowa gotowa na aranżację wydarzenia",
        altEn: "Empty concert hall ready for event setup",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-4.webp",
        alt: "Widownia sali koncertowej w układzie teatralnym",
        altEn: "Concert hall seating in a theatre layout",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
        alt: "Sala koncertowa podczas wydarzenia z gośćmi",
        altEn: "Concert hall during an event with guests",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-6.webp",
        alt: "Detal sceny i oświetlenia w Sali Głównej",
        altEn: "Stage and lighting detail in the Main Hall",
        objectClassName: "object-[center_22%]",
      },
    ],
    floorPlans: [
      {
        id: "teatralny",
        title: "Układ teatralny / konferencyjny",
        capacityLabel: "250 miejsc",
        imageSrc: "/images/rzuty/sala-glowna-teatralny.webp",
        imageAlt: "Rzut Sali Głównej — układ teatralny / konferencyjny",
        imageAltEn: "Main Hall floor plan — theatre / conference layout",
      },
      {
        id: "bankietowy",
        title: "Układ bankietowy",
        capacityLabel: "13 stołów po 8 osób, 104 miejsca",
        imageSrc: "/images/rzuty/sala-glowna-bankietowy.webp",
        imageAlt: "Rzut Sali Głównej — układ bankietowy",
        imageAltEn: "Main Hall floor plan — banquet layout",
      },
      {
        id: "mieszany",
        title: "Układ mieszany: stoły i widownia",
        capacityLabel: "146 miejsc (7 stołów po 8 + 90 krzeseł)",
        imageSrc: "/images/rzuty/sala-glowna-mieszany.webp",
        imageAlt: "Rzut Sali Głównej — układ mieszany",
        imageAltEn: "Main Hall floor plan — mixed tables and seating",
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
        label: "Sala 1, układ szkoleniowy",
        capacity: "32 miejsca",
      },
      {
        label: "Sala 1, układ w podkowę",
        capacity: "15 miejsc",
      },
      {
        label: "Sala 2, wspólny stół",
        capacity: "18 miejsc",
      },
      {
        label: "Sale 3 i 4 połączone",
        capacity: "22 miejsca",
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
    technicalSpecs: [
      "4 wydzielone sale konferencyjne obok Sali Głównej",
      "Pojemność: do 30 osób na salę",
      "2 sale z ekranami interaktywnymi 86\"",
      "Możliwość połączenia sal 3 i 4 w jedną większą przestrzeń",
      "Elastyczna aranżacja mebli (szkoleniowa, U-kształt, warsztatowa)",
      "Dostęp do Wi-Fi",
      "Możliwość łączenia z wynajmem Sali Głównej i Foyer",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-1.webp",
        alt: "Sala konferencyjna 1 — układ szkoleniowy ze stołami",
        altEn: "Conference room 1 — training layout with tables",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-2.webp",
        alt: "Sala konferencyjna z długim stołem i krzesłami",
        altEn: "Conference room with a long table and chairs",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-3.webp",
        alt: "Kameralna sala warsztatowa w Hali Radość",
        altEn: "Intimate workshop room at Hala Radość",
        objectClassName: "object-[center_30%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-4.webp",
        alt: "Sala konferencyjna z ekranem i miejscami dla uczestników",
        altEn: "Conference room with a screen and participant seating",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-5.webp",
        alt: "Sala konferencyjna przygotowana na spotkanie zespołu",
        altEn: "Conference room prepared for a team meeting",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-6.webp",
        alt: "Połączone sale konferencyjne ze wspólnym stołem",
        altEn: "Combined conference rooms with a shared table",
        objectClassName: "object-[center_32%]",
      },
    ],
    floorPlans: [
      {
        id: "sala-1-rzedy",
        title: "Sala 1, układ szkoleniowy",
        capacityLabel: "32 miejsca",
        imageSrc: "/images/rzuty/sala-1-rzedy.webp",
        imageAlt: "Rzut Sali 1 — układ szkoleniowy",
        imageAltEn: "Room 1 floor plan — training layout",
      },
      {
        id: "sala-1-podkowa",
        title: "Sala 1, układ w podkowę",
        capacityLabel: "15 miejsc",
        imageSrc: "/images/rzuty/sala-1-podkowa.webp",
        imageAlt: "Rzut Sali 1 — układ w podkowę",
        imageAltEn: "Room 1 floor plan — U-shape layout",
      },
      {
        id: "sala-2-stol",
        title: "Sala 2, wspólny stół",
        capacityLabel: "18 miejsc",
        imageSrc: "/images/rzuty/sala-2-stol.webp",
        imageAlt: "Rzut Sali 2 — wspólny stół",
        imageAltEn: "Room 2 floor plan — shared table",
      },
      {
        id: "sale-3-4-stol",
        title: "Sale 3 i 4 połączone",
        capacityLabel: "22 miejsca",
        // TODO: Gosia poprawi wymiar 5.2 na rysunku.
        note: "TODO: Gosia poprawi wymiar 5.2 na rysunku.",
        imageSrc: "/images/rzuty/sale-3-4-stol.webp",
        imageAlt: "Rzut sal 3 i 4 połączonych",
        imageAltEn: "Combined rooms 3 and 4 floor plan",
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
    technicalSpecs: [
      "Bezpośrednie wejście z zewnątrz z poziomu parteru",
      "Industrialna, doświetlona strefa wejściowa",
      "Wbudowane nagłośnienie",
      "Elastyczna powierzchnia pod rejestrację i stoiska",
      "Możliwość łączenia z Salą Główną i Kawiarnią",
      "Dostępność bez barier (parter)",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/foyer/foyer-1.webp",
        alt: "Foyer Hali Radość — przestronna strefa wejściowa",
        altEn: "Hala Radość foyer — spacious entrance area",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-2.webp",
        alt: "Foyer z industrialnymi detalami i światłem dziennym",
        altEn: "Foyer with industrial details and daylight",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-3.webp",
        alt: "Strefa foyer przygotowana na rejestrację gości",
        altEn: "Foyer area prepared for guest registration",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-4.webp",
        alt: "Foyer Hali Radość — widok w głąb przestrzeni",
        altEn: "Hala Radość foyer — view deeper into the space",
      },
      {
        src: "/images/home/poznaj-nas.webp",
        alt: "Goście w przestrzeni Hali Radość przy foyer",
        altEn: "Guests in the Hala Radość space near the foyer",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-6.webp",
        alt: "Foyer podczas wydarzenia — networking gości",
        altEn: "Foyer during an event — guests networking",
        objectClassName: "object-[center_30%]",
      },
    ],
    sanitaryGallery: [
      {
        src: "/images/przestrzenie/foyer/zaplecze-sanitarne-1.webp",
        alt: "Zaplecze sanitarne — jasna toaleta z umywalkami",
        altEn: "Sanitary facilities — bright restroom with sinks",
        objectClassName: "object-[center_30%]",
      },
      {
        src: "/images/przestrzenie/foyer/zaplecze-sanitarne-2.webp",
        alt: "Zaplecze sanitarne — przestronna łazienka",
        altEn: "Sanitary facilities — spacious bathroom",
      },
      {
        src: "/images/przestrzenie/foyer/zaplecze-sanitarne-3.webp",
        alt: "Zaplecze sanitarne — czyste stanowiska umywalek",
        altEn: "Sanitary facilities — clean sink stations",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/foyer/zaplecze-sanitarne-4.webp",
        alt: "Zaplecze sanitarne — detal wykończenia łazienki",
        altEn: "Sanitary facilities — bathroom finish detail",
        objectClassName: "object-[center_32%]",
      },
    ],
    floorPlans: [],
    image: images.spaces.foyer,
  },
  {
    id: "kawiarnia",
    name: "Kawiarnia",
    shortName: "Kawiarnia",
    subtitle: "Przestrzeń kawiarniana",
    order: 4,
    description:
      "Przestrzeń kawiarniana z możliwością obsługi baristycznej, organizacji przerw kawowych oraz współpracy z cateringiem zewnętrznym lub wniesienia własnego cateringu przez organizatora.",
    overview: [
      "Kawiarnia Hali Radość to przestrzeń kawiarniana — ciepła, gościnna strefa towarzysząca wydarzeniom w obiekcie.",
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
      "Strefa siedząca",
    ],
    idealFor: [
      "Przerwy kawowe przy konferencjach i szkoleniach",
      "Obsługa baristyczna podczas eventów",
      "Strefa relaksu dla gości",
      "Współpraca z cateringiem zewnętrznym lub własnym",
    ],
    technicalSpecs: [
      "Przestrzeń kawiarniana",
      "Zestaw baristyczny",
      "2 lodówki i zamrażarka",
      "Możliwość obsługi baristycznej",
      "Organizacja przerw kawowych przy wydarzeniach",
      "Współpraca z cateringiem zewnętrznym lub wniesienie własnego cateringu przez organizatora",
      "Strefa siedząca / relaksu",
      "Możliwość łączenia z wynajmem innych stref obiektu",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-1.webp",
        alt: "Przestrzeń kawiarniana — bar i strefa dla gości",
        altEn: "Café space — bar and guest area",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-2.webp",
        alt: "Detal baru kawowego w Hali Radość",
        altEn: "Coffee bar detail at Hala Radość",
        objectClassName: "object-[center_25%]",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-3.webp",
        alt: "Strefa siedząca w przestrzeni kawiarnianej",
        altEn: "Seating area in the café space",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-4.webp",
        alt: "Blat i wyposażenie strefy kawowej",
        altEn: "Counter and equipment in the coffee area",
        objectClassName: "object-[center_30%]",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-5.webp",
        alt: "Przestrzeń kawiarniana gotowa na przerwę kawową",
        altEn: "Café space ready for a coffee break",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-6.webp",
        alt: "Kawiarnia Hali Radość — industrialne wnętrze",
        altEn: "Hala Radość café — industrial interior",
        objectClassName: "object-[center_32%]",
      },
    ],
    floorPlans: [],
    image: images.spaces.kawiarnia,
  },
];

export const spacesById = Object.fromEntries(
  spaces.map((space) => [space.id, space]),
) as Record<SpaceId, Space>;

export function isSpaceId(value: string): value is SpaceId {
  return value in spacesById;
}
