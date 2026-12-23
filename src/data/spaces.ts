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
        label: "Układ teatralny/konferencyjny",
        capacity: "Do 250 osób",
      },
      {
        label: "Układ bankietowy",
        capacity: "90–120 miejsc (12–15 stołów po 6–10 miejsc)",
      },
      {
        label: "Układ mieszany: stoły i widownia",
        capacity: "140–155 miejsc",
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
      "## Wymiary i pojemność",
      "Pojemność sali: do 250 osób",
      "Powierzchnia sali ze sceną: ok. 323 m²",
      "Powierzchnia sali bez sceny: ok. 263 m² (18,5 × 14,2 m)",
      "Scena na podwyższeniu: 12 × 5 m (60 m²)",
      "## Wyposażenie techniczne",
      "Ekran LED o wymiarach 6 × 3 m",
      "System nagłośnienia scenicznego",
      "System oświetlenia scenicznego",
      "Mikrofony przewodowe i bezprzewodowe",
      "## Komfort i udogodnienia",
      "Klimatyzacja i wentylacja",
      "Dostęp do Wi-Fi",
      "Dostępność dla osób z niepełnosprawnościami",
      "Dostęp do miejsc parkingowych",
      "## Organizacja i obsługa wydarzeń",
      "Możliwość indywidualnej aranżacji widowni",
      "Zaplecze dla artystów i prelegentów",
      "Opiekun obiektu podczas wydarzenia",
      "Możliwość zapewnienia obsługi technicznej",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
        alt: "Sala koncertowa — widok na scenę i rzędy krzeseł",
        altEn: "Concert hall — view of the stage and rows of chairs",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-2.webp",
        alt: "Widok z sceny na rzędy krzeseł i stanowisko techniczne",
        altEn: "View from the stage toward seating rows and the tech desk",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-3.webp",
        alt: "Scena z ekranem LED, perkusją w kabinie i rzędami krzeseł",
        altEn: "Stage with LED screen, drum booth, and rows of chairs",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-4.webp",
        alt: "Widownia sali koncertowej w układzie teatralnym",
        altEn: "Concert hall seating in a theatre layout",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-5.webp",
        alt: "Publiczność na widowni sali koncertowej podczas wydarzenia",
        altEn: "Audience seated in the concert hall during an event",
      },
      {
        src: "/images/przestrzenie/sala-glowna/sala-koncertowa-6.webp",
        alt: "Panel dyskusyjny na scenie przed ekranem LED",
        altEn: "Discussion panel on stage in front of the LED screen",
        objectClassName: "object-[center_22%]",
      },
    ],
    floorPlans: [
      {
        id: "teatralny",
        title: "Układ teatralny/konferencyjny",
        capacityLabel: "250 miejsc",
        imageSrc: "/images/rzuty/sala-glowna-teatralny.webp",
        imageAlt: "Rzut Sali Głównej — układ teatralny / konferencyjny",
        imageAltEn: "Main Hall floor plan — theatre / conference layout",
      },
      {
        id: "bankietowy",
        title: "Układ bankietowy",
        capacityLabel: "90–120 miejsc (12–15 stołów po 6–10 miejsc)",
        imageSrc: "/images/rzuty/sala-glowna-bankietowy.webp",
        imageAlt: "Rzut Sali Głównej — układ bankietowy",
        imageAltEn: "Main Hall floor plan — banquet layout",
      },
      {
        id: "mieszany",
        title: "Układ mieszany: stoły i widownia",
        capacityLabel: "140–155 miejsc (6–9 stołów po 6–10 miejsc + 90 krzeseł)",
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
    subtitle: "Kameralne sale warsztatowe",
    order: 2,
    description:
      "Cztery kameralne sale (29-39 m², do 40 osób) na szkolenia, warsztaty i spotkania, z możliwością połączenia dwóch sal w ok. 58 m².",
    overview: [
      "Sale konferencyjne Hali Radość to kameralne, funkcjonalne przestrzenie, łączące industrialny charakter wnętrz z nowoczesnym wyposażeniem i komfortowymi warunkami do pracy, nauki oraz spotkań biznesowych.",
      "Dysponujemy czterema salami o powierzchni od ok. 29 do ok. 39 m², mieszczącymi do 40 osób w zależności od konfiguracji. Dwie z sal można ze sobą połączyć, tworząc większą przestrzeń o powierzchni ok. 58 m².",
      "Elastyczne możliwości ustawienia stołów i krzeseł oraz dostępne wyposażenie multimedialne pozwalają dostosować wnętrza do charakteru wydarzenia i indywidualnych potrzeb organizatora.",
      "Przestrzenie doskonale sprawdzają się podczas szkoleń, warsztatów, prezentacji, spotkań biznesowych i kameralnych konferencji, a także jako dodatkowe sale podczas większych wydarzeń organizowanych w Hali Radość.",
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
      "4 sale konferencyjne (do 40 osób każda)",
      "2 sale z ekranami interaktywnymi 86\"",
      "Możliwość połączenia sal 3 i 4",
      "Wi-Fi",
      "Elastyczna aranżacja mebli",
    ],
    idealFor: [
      "Szkolenia i warsztaty",
      "Spotkania biznesowe",
      "Kameralne konferencje i seminaria",
      "Prezentacje produktowe",
      "Spotkania zespołowe i integracyjne",
      "Panele dyskusyjne",
      "Kursy i wydarzenia edukacyjne",
      "Spotkania networkingowe",
    ],
    technicalSpecs: [
      "## Wymiary i pojemność",
      "Liczba sal konferencyjnych: 4",
      "Sala 1: ok. 39 m² (6,6 × 5,9 m)",
      "Sala 2: ok. 31 m² (5,2 × 5,9 m)",
      "Sala 3: ok. 29 m² (5,2 × 5,6 m)",
      "Sala 4: ok. 29 m² (5,1 × 5,6 m)",
      "Sale 3 i 4 po połączeniu: ok. 58 m²",
      "Pojemność: do 40 osób, zależnie od konfiguracji",
      "## Wyposażenie techniczne",
      "Monitory interaktywne 86\" w salach nr 1 i 2",
      "System nagłośnienia – głośniki i mikrofony",
      "Dostęp do projektora",
      "Dostęp do Wi-Fi",
      "## Komfort i udogodnienia",
      "Klimatyzacja i wentylacja",
      "Dostępność dla osób z niepełnosprawnościami",
      "Dostęp do miejsc parkingowych",
      "## Organizacja i obsługa wydarzeń",
      "Indywidualna aranżacja stołów i krzeseł",
      "Opiekun obiektu podczas wydarzenia",
      "Możliwość zapewnienia obsługi technicznej",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-1.webp",
        alt: "Sala spotkań — puste wnętrze z klawiszami i lustrem przy ścianie",
        altEn: "Meeting room — empty interior with a keyboard and a mirror by the wall",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-2.webp",
        alt: "Spotkanie przy długim stole — widok przez okrągłe okno w drzwiach",
        altEn: "Meeting around a long table — view through a round door window",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-3.webp",
        alt: "Sala spotkań z klawiszami, mikrofonem i lustrem",
        altEn: "Meeting room with a keyboard, microphone, and mirror",
        objectClassName: "object-[center_30%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-4.webp",
        alt: "Drzwi Sali spotkań 3 z okrągłym oknem i tabliczką",
        altEn: "Meeting room 3 door with a round window and room plaque",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-5.webp",
        alt: "Przestronna sala z sofą, pufami i stolikami przy ściance przesuwnej",
        altEn: "Spacious room with a sofa, bean bags, and tables by a folding partition",
        objectClassName: "object-[center_28%]",
      },
      {
        src: "/images/przestrzenie/sale-konferencyjne/sala-konferencyjna-6.webp",
        alt: "Otwarte drzwi Sali spotkań 1 z okrągłym oknem",
        altEn: "Open meeting room 1 door with a round window",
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
        // TODO: Gosia poprawi wymiar 5.2 na rysunku (nie pokazywać na stronie).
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
      "Otwarta, wielofunkcyjna przestrzeń ok. 120 m² — rejestracja, networking, wystawy i uzupełnienie większych eventów.",
    overview: [
      "Foyer Hali Radość to otwarta, wielofunkcyjna przestrzeń o powierzchni ok. 120 m², łącząca industrialny charakter wnętrza z komfortową atmosferą sprzyjającą spotkaniom i integracji. Duże, industrialne okna zapewniają dostęp do naturalnego światła, podkreślając wyjątkowy charakter historycznej architektury.",
      "Przestrzeń wyposażona jest w system nagłośnienia, telewizor oraz wygodne kanapy. Możliwość indywidualnego ustawienia stołów prostokątnych i okrągłych pozwala dostosować wnętrze do różnorodnych formatów wydarzeń.",
      "Foyer doskonale sprawdza się zarówno jako samodzielna przestrzeń eventowa, jak i uzupełnienie większych wydarzeń organizowanych w Hali Radość. Może pełnić funkcję strefy rejestracji, szatni, przestrzeni wypoczynkowej, networkingowej czy cateringowej.",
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
      "Spotkania networkingowe",
      "Bankiety i przyjęcia",
      "Wystawy i wernisaże",
      "Targi i prezentacje produktowe",
      "Spotkania biznesowe i integracje firmowe",
      "Warsztaty i wydarzenia kreatywne",
      "Przerwy kawowe i strefy cateringowe",
      "Strefy partnerskie i ekspozycyjne",
    ],
    technicalSpecs: [
      "## Parametry przestrzeni",
      "Powierzchnia foyer: ok. 120 m²",
      "Otwarta, wielofunkcyjna przestrzeń",
      "Duże industrialne okna i światło dzienne",
      "## Wyposażenie techniczne",
      "System nagłośnienia",
      "Telewizor",
      "Stoły prostokątne i okrągłe",
      "Krzesła i kanapy",
      "## Komfort i udogodnienia",
      "Bezpośrednie wejście do obiektu",
      "Dostęp do zaplecza sanitarnego",
      "Toaleta przystosowana do potrzeb osób z niepełnosprawnościami",
      "Dostęp do miejsc parkingowych",
      "## Organizacja i obsługa wydarzeń",
      "Indywidualna aranżacja przestrzeni",
      "Możliwość organizacji rejestracji i szatni",
      "Strefy relaksu, networkingu i przerw kawowych",
      "Opiekun obiektu podczas wydarzenia",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/foyer/foyer-1.webp",
        alt: "Foyer ze stolikami, pomarańczowymi krzesłami i dużym oknem",
        altEn: "Foyer with tables, orange chairs, and a large industrial window",
      },
      {
        src: "/images/przestrzenie/foyer/foyer-2.webp",
        alt: "Strefa wypoczynkowa foyer — sofa, stolik i telewizor na ścianie",
        altEn: "Foyer lounge — sofa, side table, and wall-mounted TV",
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
    subtitle: "Strefa kawy i cateringu",
    order: 4,
    description:
      "Przestrzeń kawiarniana z możliwością obsługi baristycznej, organizacji przerw kawowych oraz współpracy z cateringiem zewnętrznym lub wniesienia własnego cateringu przez organizatora.",
    overview: [
      "Kawiarnia Hali Radość to przestrzeń kawiarniana stanowiąca integralną część obiektu eventowego. W połączeniu z foyer tworzy komfortowe warunki do organizacji przerw kawowych, poczęstunków i spotkań towarzyszących wydarzeniom.",
      "Sercem kawiarni jest profesjonalny, dwugrupowy ekspres ciśnieniowy Rancilio, dzięki któremu uczestnicy wydarzeń mogą delektować się świeżo przygotowaną kawą. Zapewniamy również obsługę baristyczną, dostosowaną do charakteru i skali wydarzenia.",
      "Podczas wydarzeń istnieje możliwość organizacji przerw kawowych, poczęstunku oraz pełnych posiłków. Preferowaną formą obsługi gastronomicznej jest catering zewnętrzny, który organizator może zapewnić we własnym zakresie lub przy naszym wsparciu. Dysponujemy również zapleczem kuchennym umożliwiającym przygotowanie i serwowanie poczęstunku w określonym zakresie. Szczegóły oraz dostępne możliwości ustalamy indywidualnie, w zależności od charakteru i potrzeb wydarzenia.",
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
      "Ekspres Rancilio",
      "Młynek, ekspresy przelewowe, warniki",
      "Blaty, lodówki, zamrażarka, zmywarka",
    ],
    idealFor: [
      "Przerwy kawowe podczas konferencji i szkoleń",
      "Profesjonalna obsługa baristyczna",
      "Śniadania biznesowe",
      "Strefy cateringowe i bufety",
      "Poczęstunki podczas wydarzeń firmowych",
      "Bankiety i spotkania integracyjne",
      "Warsztaty kawowe i degustacje",
      "Wsparcie dla firm cateringowych",
    ],
    technicalSpecs: [
      "## Wyposażenie kawowe",
      "Dwugrupowy ekspres ciśnieniowy Rancilio",
      "Automatyczny młynek do kawy",
      "Ekspresy przelewowe",
      "Elektryczne warniki do wody",
      "## Zaplecze kuchenne",
      "Blaty robocze o łącznej długości ok. 10 m",
      "Dwie lodówki i zamrażarka",
      "Zmywarka",
      "Piekarnik i płyta indukcyjna",
      "Ceramiczna zastawa stołowa",
      "## Wyposażenie techniczne",
      "System nagłośnienia",
      "Telewizor do wyświetlania np. menu",
      "## Organizacja i obsługa wydarzeń",
      "Możliwość zapewnienia obsługi baristycznej",
      "Organizacja przerw kawowych",
      "Możliwość współpracy z cateringiem zewnętrznym",
      "Przestrzeń dla gości w foyer",
    ],
    gallery: [
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-1.webp",
        alt: "Barista przy ekspresie ciśnieniowym w kawiarni",
        altEn: "Barista at the espresso machine in the café",
      },
      {
        src: "/images/przestrzenie/kawiarnia/kawiarnia-2.webp",
        alt: "Stanowisko kawowe — ekspres, młynek i półki z kawą",
        altEn: "Coffee station — espresso machine, grinder, and coffee shelves",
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
