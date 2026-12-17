import type { ExtraNeed, GuestRange, InquiryEventType } from "../inquiry";
import type { RealizationCategory } from "../realizations";
import type { SpaceId } from "../spaces";
import type { Locale } from "./types";

export type SpaceFloorPlanMessage = {
  id: string;
  title: string;
  capacityLabel: string;
  note?: string;
  layoutFallbackNote?: string;
};

export type SpaceContentEntry = {
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  overview: string[];
  idealFor: string[];
  technicalSpecs: string[];
  floorPlans: SpaceFloorPlanMessage[];
};

export type RealizationItemMessage = {
  title: string;
  summary: string;
  fullDescription: string;
  categoryLabel: string;
  zones: string[];
  format: string;
};

export type FaqItemMessage = {
  question: string;
  answer: string;
};

export type Messages = {
  common: {
    languageSwitch: string;
    venueName: string;
    districtLine: string;
    districtLineLong: string;
    notSpecified: string;
    yes: string;
    no: string;
    flexible: string;
    none: string;
  };
  nav: {
    about: string;
    spaces: string;
    events: string;
    venueHire: string;
    location: string;
    contact: string;
    checkAvailability: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    mobileNav: string;
    homeAria: string;
  };
  footer: {
    blurb: string;
    navigation: string;
    directContact: string;
    openMaps: string;
    socialMedia: string;
    privacy: string;
    copyright: string;
    addressFull: string;
  };
  home: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
    };
    aboutIntro: {
      title: string;
      p1: string;
      p2: string;
      cta: string;
      imageAlt: string;
    };
    gallery: {
      title: string;
      description: string;
    };
    spacesGrid: {
      title: string;
      description: string;
      exploreCta: string;
    };
    realizationsPreview: {
      title: string;
      description: string;
      cta: string;
    };
    organizeCta: {
      title: string;
      paragraphs: string[];
      cta: string;
    };
    contactTeaser: {
      title: string;
      body: string;
      faqCta: string;
    };
  };
  about: {
    pageBadge: string;
    pageTitle: string;
    pageLead: string;
    chapterTitle: string;
    chapterBody: string;
    chapterImageAlt: string;
    historyTitle: string;
    historyParagraphs: string[];
    visionTitle: string;
    visionBody: string;
    sundayNote: string;
    archiveTitle: string;
    archiveLead: string;
    highlightsTitle: string;
    highlights: string[];
    ctaTitle: string;
    ctaBody: string;
    ctaSpaces: string;
    ctaInquiry: string;
  };
  spacesPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroMeta: string;
    exploreDetails: string;
  };
  spacesUi: {
    breadcrumbAria: string;
    breadcrumbSpaces: string;
    spaceSwitcherAria: string;
    photoGallery: string;
    sanitaryGallery: string;
    floorPlans: string;
    floorPlansLead: string;
    layoutLabel: string;
    idealFor: string;
    viewPastEvents: string;
    technicalSpecs: string;
    bookDatePrefix: string;
    bookDateBody: string;
    inquireAboutSpace: string;
    zoom: string;
    floorPlanAltSuffix: string;
  };
  spaceContent: Record<SpaceId, SpaceContentEntry>;
  realizationsPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroMeta: string;
  };
  realizations: {
    categories: Record<"wszystkie" | RealizationCategory, string>;
    categoryFilterAria: string;
    viewPhotos: string;
    closeGallery: string;
    inquireSimilar: string;
    emptyCategory: string;
    items: Record<string, RealizationItemMessage>;
  };
  inquiry: {
    heading: string;
    description: string;
    steps: { event: string; spaces: string; contact: string };
    whatPlanning: string;
    guestCount: string;
    whichSpaces: string;
    extraSupport: string;
    preferredDate: string;
    flexibleDate: string;
    preferredHours: string;
    hoursPlaceholder: string;
    flexibleHours: string;
    siteVisitLabel: string;
    siteVisitHint: string;
    fields: {
      fullName: string;
      organization: string;
      email: string;
      phone: string;
      notes: string;
      notesPlaceholder: string;
    };
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    briefTitle: string;
    briefLabels: {
      type: string;
      guests: string;
      zones: string;
      extras: string;
      date: string;
      hours: string;
      siteVisit: string;
      contact: string;
      email: string;
    };
    briefHeader: string;
    briefFlexibleDate: string;
    briefFlexibleHours: string;
    mailtoSubject: string;
    responseTime: string;
    successTitle: string;
    successDemo: string;
    copied: string;
    copyBrief: string;
    openMailto: string;
    sendAnother: string;
    back: string;
    next: string;
    submit: string;
    submitting: string;
    errors: {
      eventType: string;
      guestRange: string;
      spaces: string;
      preferredDate: string;
      preferredHours: string;
      fullName: string;
      email: string;
      phone: string;
      consent: string;
      form: string;
      copyFailed: string;
    };
    eventTypes: Record<
      InquiryEventType,
      { label: string; description: string }
    >;
    guestRanges: Record<GuestRange, string>;
    spaceOptions: Record<SpaceId, string>;
    extras: Record<ExtraNeed, string>;
  };
  location: {
    title: string;
    lead: string;
    driversLabel: string;
    drivers: string;
    transitLabel: string;
    transit: string;
    parkingLabel: string;
    parking: string;
    openMaps: string;
    mapIframeTitle: string;
    faqTitle: string;
  };
  faq: Record<string, FaqItemMessage>;
  kontakt: {
    title: string;
    subtitle: string;
    sectionTitle: string;
    faqTitle: string;
    toWynajem: string;
    toDirections: string;
    email: string;
    phone: string;
    address: string;
  };
  wynajem: {
    title: string;
    subtitle: string;
    fillInquiry: string;
    callUs: string;
    email: string;
    phone: string;
    address: string;
    districtMeta: string;
    bottomLead: string;
    toKontaktFaq: string;
    toDirections: string;
  };
  privacy: {
    title: string;
    intro: string;
    whatDataTitle: string;
    whatDataBody: string;
    purposeTitle: string;
    purposeBody: string;
    basisTitle: string;
    basisBody: string;
    rightsTitle: string;
    rightsBody: string;
    disclaimer: string;
  };
  lightbox: {
    close: string;
    previous: string;
    next: string;
    dialogLabel: string;
  };
};

const plSpaceContent: Record<SpaceId, SpaceContentEntry> = {
  "sala-glowna": {
    name: "Sala Koncertowa",
    shortName: "Sala Koncertowa",
    subtitle: "Sala Główna Hali Radość",
    description:
      "Największa przestrzeń Hali Radość. Przestronna sala ze sceną, oświetleniem scenicznym i pełną elastycznością aranżacji — od konferencji i gal po koncerty na żywo.",
    overview: [
      "Sala koncertowa to największa przestrzeń Hali Radość, łącząca industrialny charakter wnętrza z nowoczesnym zapleczem technicznym i scenicznym.",
      "Przestronna sala, mieszcząca do 250 osób, wyposażona w ekran LED, nagłośnienie oraz oświetlenie sceniczne, stwarza doskonałe warunki do realizacji wydarzeń muzycznych, biznesowych, kulturalnych i edukacyjnych.",
      "Elastyczne możliwości aranżacji pozwalają dostosować przestrzeń do indywidualnych potrzeb organizatorów i charakteru wydarzenia.",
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
    floorPlans: [
      {
        id: "teatralny",
        title: "Układ teatralny / konferencyjny",
        capacityLabel: "250 miejsc",
      },
      {
        id: "bankietowy",
        title: "Układ bankietowy",
        capacityLabel: "13 stołów po 8 osób, 104 miejsca",
      },
      {
        id: "mieszany",
        title: "Układ mieszany: stoły i widownia",
        capacityLabel: "146 miejsc (7 stołów po 8 + 90 krzeseł)",
      },
    ],
  },
  "sale-konferencyjne": {
    name: "Sale Konferencyjne",
    shortName: "Sale Konferencyjne",
    subtitle: "Kameralne sale warsztatowe i breakout",
    description:
      "Cztery kameralne sale (ok. 40 m², do 40 osób) na szkolenia, warsztaty i spotkania — z możliwością połączenia dwóch sal w ok. 70 m².",
    overview: [
      "Sale konferencyjne Hali Radość to kameralne, funkcjonalne przestrzenie, łączące industrialny charakter wnętrz z nowoczesnym wyposażeniem i komfortowymi warunkami do pracy, nauki oraz spotkań biznesowych.",
      "Dysponujemy czterema salami o powierzchni ok. 40 m² każda, mieszczącymi do 40 osób w zależności od konfiguracji. Dwie z sal można ze sobą połączyć, tworząc większą przestrzeń o powierzchni ok. 70 m².",
      "Elastyczne możliwości ustawienia stołów i krzeseł oraz dostępne wyposażenie multimedialne pozwalają dostosować wnętrza do charakteru wydarzenia i indywidualnych potrzeb organizatora.",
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
      "Liczba sal konferencyjnych: 4",
      "Powierzchnia każdej sali: ok. 40 m²",
      "Pojemność sali: do 40 osób, w zależności od konfiguracji",
      "Możliwość połączenia dwóch sal w przestrzeń o powierzchni ok. 70 m²",
      "Duże monitory interaktywne 86\" w salach nr 1 i 2",
      "System nagłośnienia – głośniki i mikrofony",
      "Możliwość indywidualnej aranżacji stołów i krzeseł",
      "Dostęp do Wi-Fi",
      "Klimatyzacja i wentylacja",
      "Możliwość zapewnienia obsługi technicznej wydarzenia",
      "Dostępność dla osób z niepełnosprawnościami",
      "Dostęp do miejsc parkingowych",
    ],
    floorPlans: [
      {
        id: "sala-1-rzedy",
        title: "Sala 1, układ szkoleniowy",
        capacityLabel: "32 miejsca",
      },
      {
        id: "sala-1-podkowa",
        title: "Sala 1, układ w podkowę",
        capacityLabel: "15 miejsc",
      },
      {
        id: "sala-2-stol",
        title: "Sala 2, wspólny stół",
        capacityLabel: "18 miejsc",
      },
      {
        id: "sale-3-4-stol",
        title: "Sale 3 i 4 połączone",
        capacityLabel: "22 miejsca",
        note: "TODO: Gosia poprawi wymiar 5.2 na rysunku.",
      },
    ],
  },
  foyer: {
    name: "Foyer",
    shortName: "Foyer",
    subtitle: "Strefa powitalna i networking",
    description:
      "Otwarta, wielofunkcyjna przestrzeń ok. 120 m² — rejestracja, networking, wystawy i uzupełnienie większych eventów.",
    overview: [
      "Foyer Hali Radość to otwarta, wielofunkcyjna przestrzeń o powierzchni ok. 120 m², łącząca industrialny charakter wnętrza z komfortową atmosferą sprzyjającą spotkaniom i integracji. Duże, industrialne okna zapewniają dostęp do naturalnego światła, podkreślając wyjątkowy charakter historycznej architektury.",
      "Przestrzeń wyposażona jest w system nagłośnienia, telewizor oraz wygodne kanapy. Możliwość indywidualnego ustawienia stołów prostokątnych i okrągłych pozwala dostosować wnętrze do różnorodnych formatów wydarzeń.",
      "Foyer doskonale sprawdza się zarówno jako samodzielna przestrzeń eventowa, jak i uzupełnienie większych wydarzeń organizowanych w Hali Radość.",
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
      "Powierzchnia foyer: ok. 120 m²",
      "System nagłośnienia",
      "Telewizor multimedialny",
      "Duże industrialne okna zapewniające dostęp do naturalnego światła",
      "Wyposażenie wypoczynkowe – kanapy",
      "Możliwość ustawienia stołów prostokątnych i okrągłych",
      "Możliwość indywidualnej aranżacji przestrzeni",
      "Możliwość organizacji szatni i rejestracji uczestników",
      "Dostęp do Wi-Fi",
      "Klimatyzacja i wentylacja",
      "Dostępność dla osób z niepełnosprawnościami",
      "Dostęp do miejsc parkingowych",
    ],
    floorPlans: [],
  },
  kawiarnia: {
    name: "Kawiarnia",
    shortName: "Kawiarnia",
    subtitle: "Przestrzeń kawiarniana",
    description:
      "Przestrzeń kawiarniana z możliwością obsługi baristycznej, organizacji przerw kawowych oraz współpracy z cateringiem zewnętrznym lub wniesienia własnego cateringu przez organizatora.",
    overview: [
      "Kawiarnia Hali Radość to przestrzeń kawiarniana z zapleczem sanitarnym — ciepła, gościnna strefa towarzysząca wydarzeniom w obiekcie.",
      "Na miejscu jest zestaw baristyczny oraz 2 lodówki i zamrażarka. Możliwa jest obsługa baristyczna oraz organizacja przerw kawowych. Catering na wydarzenie realizujemy we współpracy z firmami zewnętrznymi albo poprzez wniesienie własnego cateringu przez organizatora.",
    ],
    idealFor: [
      "Przerwy kawowe przy konferencjach i szkoleniach",
      "Obsługa baristyczna podczas eventów",
      "Strefa relaksu dla gości",
      "Współpraca z cateringiem zewnętrznym lub własnym",
    ],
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
    floorPlans: [],
  },
};

const enSpaceContent: Record<SpaceId, SpaceContentEntry> = {
  "sala-glowna": {
    name: "Concert Hall",
    shortName: "Concert Hall",
    subtitle: "Main Hall of Hala Radość",
    description:
      "The largest space at Hala Radość. A generous hall with a stage, stage lighting, and full layout flexibility — from conferences and galas to live concerts.",
    overview: [
      "The concert hall is the largest space at Hala Radość, combining industrial character with modern technical and stage infrastructure.",
      "The spacious hall seats up to 250 guests and is equipped with an LED screen, sound system, and stage lighting — ideal for musical, business, cultural, and educational events.",
      "Flexible layout options let us tailor the space to your programme and the character of your event.",
    ],
    idealFor: [
      "Concerts and live performances",
      "Conferences and congresses",
      "Corporate events and team integrations",
      "Training sessions and workshops",
      "Exhibitions and cultural events",
      "Galas and charity events",
      "Film screenings",
      "Film and photo productions",
    ],
    technicalSpecs: [
      "Hall capacity: up to 250 guests",
      "LED screen measuring 6 × 3 m",
      "Stage sound system",
      "Stage lighting system",
      "Raised stage",
      "Wired and wireless microphones",
      "Custom audience layout options",
      "Backstage for artists and speakers (dressing room / green room)",
      "Wi-Fi and wired connectivity",
      "Air conditioning, heating, and ventilation",
      "Optional in-house technical support (or your crew with a Hala technician on site)",
      "Accessibility (step-free ground floor + adapted restroom)",
      "Parking access and direct drive-up to the side entrance for load-in",
    ],
    floorPlans: [
      {
        id: "teatralny",
        title: "Theatre / conference layout",
        capacityLabel: "250 seats",
      },
      {
        id: "bankietowy",
        title: "Banquet layout",
        capacityLabel: "13 tables of 8, 104 seats",
      },
      {
        id: "mieszany",
        title: "Mixed layout: tables and seating",
        capacityLabel: "146 seats (7 tables of 8 + 90 chairs)",
      },
    ],
  },
  "sale-konferencyjne": {
    name: "Conference Rooms",
    shortName: "Conference Rooms",
    subtitle: "Intimate workshop & breakout rooms",
    description:
      "Four intimate rooms (approx. 40 m², up to 40 guests) for training, workshops, and meetings — with two rooms combinable into approx. 70 m².",
    overview: [
      "The conference rooms at Hala Radość are intimate, functional spaces combining an industrial interior with modern equipment and comfortable conditions for work, learning, and business meetings.",
      "We have four rooms of about 40 m² each, seating up to 40 guests depending on configuration. Two rooms can be combined into a larger space of about 70 m².",
      "Flexible table and chair layouts plus multimedia equipment make it easy to adapt the rooms to the event and organiser needs.",
    ],
    idealFor: [
      "Training sessions and workshops",
      "Business meetings",
      "Intimate conferences and seminars",
      "Product presentations",
      "Team meetings and integrations",
      "Discussion panels",
      "Courses and educational events",
      "Networking meetings",
    ],
    technicalSpecs: [
      "Number of conference rooms: 4",
      "Area of each room: approx. 40 m²",
      "Capacity: up to 40 guests, depending on configuration",
      "Two rooms can be combined into approx. 70 m²",
      "Large 86\" interactive monitors in rooms 1 and 2",
      "Sound system — speakers and microphones",
      "Flexible table and chair layouts",
      "Wi-Fi access",
      "Air conditioning and ventilation",
      "Optional technical support for the event",
      "Accessibility for people with disabilities",
      "Parking access",
    ],
    floorPlans: [
      {
        id: "sala-1-rzedy",
        title: "Room 1, training layout",
        capacityLabel: "32 seats",
      },
      {
        id: "sala-1-podkowa",
        title: "Room 1, U-shape layout",
        capacityLabel: "15 seats",
      },
      {
        id: "sala-2-stol",
        title: "Room 2, shared table",
        capacityLabel: "18 seats",
      },
      {
        id: "sale-3-4-stol",
        title: "Rooms 3 and 4 combined",
        capacityLabel: "22 seats",
        note: "TODO: Gosia will correct the 5.2 dimension on the drawing.",
      },
    ],
  },
  foyer: {
    name: "Foyer",
    shortName: "Foyer",
    subtitle: "Welcome & networking zone",
    description:
      "An open, multifunctional space of approx. 120 m² — registration, networking, exhibitions, and support for larger events.",
    overview: [
      "The foyer at Hala Radość is an open, multifunctional space of about 120 m², combining an industrial interior with a comfortable atmosphere for meetings and networking. Large industrial windows bring in daylight and highlight the historic architecture.",
      "The space has a sound system, a TV, and comfortable sofas. Rectangular and round tables can be arranged to suit different event formats.",
      "The foyer works well both as a standalone event space and as a complement to larger events at Hala Radość.",
    ],
    idealFor: [
      "Networking meetings",
      "Banquets and receptions",
      "Exhibitions and vernissages",
      "Fairs and product presentations",
      "Business meetings and corporate integrations",
      "Workshops and creative events",
      "Coffee breaks and catering zones",
      "Partner and exhibition zones",
    ],
    technicalSpecs: [
      "Foyer area: approx. 120 m²",
      "Sound system",
      "Multimedia TV",
      "Large industrial windows with natural light",
      "Lounge seating — sofas",
      "Rectangular and round table options",
      "Flexible space layout",
      "Cloakroom and guest registration options",
      "Wi-Fi access",
      "Air conditioning and ventilation",
      "Accessibility for people with disabilities",
      "Parking access",
    ],
    floorPlans: [],
  },
  kawiarnia: {
    name: "Café",
    shortName: "Café",
    subtitle: "Café space",
    description:
      "A café space with optional barista service, coffee breaks, and external or client-provided catering.",
    overview: [
      "The café at Hala Radość is a café space — a warm, welcoming zone alongside events in the venue.",
      "On site: a barista setup plus 2 refrigerators and a freezer. Optional barista service and coffee breaks are available. Event catering is arranged with external partners or through catering brought in by the organiser.",
    ],
    idealFor: [
      "Coffee breaks during conferences and training",
      "Barista service during events",
      "Relaxation zone for guests",
      "External or client-provided catering",
    ],
    technicalSpecs: [
      "Café space",
      "Barista setup",
      "2 refrigerators and a freezer",
      "Optional barista service",
      "Coffee breaks during events",
      "External catering or catering provided by the organiser",
      "Seating / relaxation zone",
      "Can be combined with hire of other zones",
    ],
    floorPlans: [],
  },
};

const plMessages: Messages = {
  common: {
    languageSwitch: "Wybierz język",
    venueName: "Hala Radość",
    districtLine: "Stocznia Cesarska · Gdańsk",
    districtLineLong: "Hala Radość, Stocznia Cesarska, Gdańsk",
    notSpecified: "nie wskazano",
    yes: "Tak",
    no: "Nie",
    flexible: "elastyczny",
    none: "brak",
  },
  nav: {
    about: "O nas",
    spaces: "Przestrzenie",
    events: "Nasze realizacje",
    venueHire: "Wynajem",
    location: "Lokalizacja",
    contact: "Kontakt i FAQ",
    checkAvailability: "Zapytaj o event",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    mainNav: "Główna nawigacja",
    mobileNav: "Menu mobilne",
    homeAria: "Hala Radość — strona główna",
  },
  footer: {
    blurb:
      "Industrialna przestrzeń eventowa w sercu Gdańskiej Stoczni — konferencje, koncerty, bankiety i wydarzenia z energią.",
    navigation: "Nawigacja",
    directContact: "Kontakt bezpośredni",
    openMaps: "Otwórz w Google Maps",
    socialMedia: "Social Media",
    privacy: "Polityka prywatności",
    copyright: "© 2026 Hala Radość · Gdańsk",
    addressFull:
      "Hala Radość, ul. Dokowa 1, Stocznia Cesarska, 80-863 Gdańsk",
  },
  home: {
    hero: {
      badge: "Stocznia Cesarska · Gdańsk",
      title: "Industrialna przestrzeń eventowa w sercu Gdańskiej Stoczni.",
      subtitle:
        "Historyczna wręgownia (~800 m²) z zapleczem scenicznym, konferencyjnym i kawiarnianym — na koncerty, konferencje, gale i eventy z energią.",
      primaryCta: "Zapytaj o termin i wycenę",
      secondaryCta: "Poznaj przestrzenie",
    },
    aboutIntro: {
      title: "Poznaj nas!",
      p1: "Hala Radość to nowoczesna, industrialna przestrzeń eventowa w centrum Gdańska na Stoczni Cesarskiej – idealna na koncerty, konferencje, warsztaty, wydarzenia kulturalne, firmowe i społeczne.",
      p2: "W odrestaurowanej hali stoczniowej tworzymy miejsce pełne życia, pasji i radości – odwiedź nas i wynajmij przestrzeń na swoje wydarzenie!",
      cta: "Dowiedz się więcej o nas",
      imageAlt:
        "Goście i atmosfera Hali Radość — poznaj naszą przestrzeń",
    },
    gallery: {
      title: "Hala Radość w kadrach",
      description:
        "Sala, foyer, kawiarnia i wydarzenia — zobacz, jak żyje nasza przestrzeń.",
    },
    spacesGrid: {
      title: "Przestrzenie Hali Radość",
      description:
        "Industrialna architektura, nowoczesne wyposażenie i różnorodność wnętrz pozwalają dostosować Halę Radość do charakteru i potrzeb Twojego wydarzenia. Odkryj nasze przestrzenie i znajdź miejsce idealne do realizacji swoich pomysłów.",
      exploreCta: "Zobacz więcej",
    },
    realizationsPreview: {
      title: "Zobacz wydarzenia, które organizowaliśmy",
      description:
        "Każde wydarzenie nadaje naszej przestrzeni nowy charakter. Zobacz, jak różnorodne inicjatywy, pomysły i aranżacje znajdują swoje miejsce w Hali Radość. Poznaj nasze dotychczasowe realizacje i zainspiruj się możliwościami, jakie oferujemy.",
      cta: "Zobacz realizowane eventy",
    },
    organizeCta: {
      title: "Zorganizuj swoje wydarzenie w Hali Radość!",
      paragraphs: [
        "Szukasz wyjątkowej przestrzeni na konferencję, szkolenie, spotkanie biznesowe, koncert lub wydarzenie o zupełnie innym charakterze?",
        "Jesteśmy otwarci na różnorodne pomysły i indywidualne potrzeby organizatorów. Chętnie pokażemy Ci nasze przestrzenie, przedstawimy możliwości aranżacyjne i techniczne oraz pomożemy dopasować ofertę do charakteru Twojego wydarzenia.",
        "Wypełnij formularz kontaktowy i opowiedz nam o swoich planach. Skontaktujemy się z Tobą, aby omówić szczegóły, sprawdzić dostępność terminów i przygotować indywidualną ofertę. Z przyjemnością umówimy się również na spotkanie i prezentację Hali Radość na żywo.",
      ],
      cta: "Zapytaj nas o swój event",
    },
    contactTeaser: {
      title: "Kontakt",
      body: "Planujesz wydarzenie i chcesz zobaczyć Halę Radość na żywo? Skontaktuj się z nami, aby umówić się na indywidualną prezentację przestrzeni, poznać nasze możliwości i omówić szczegóły współpracy.",
      faqCta: "Zobacz najczęściej zadawane pytania",
    },
  },
  about: {
    pageBadge: "Hala Radość",
    pageTitle: "O nas",
    pageLead:
      "Industrialna przestrzeń eventowa w sercu Stoczni Cesarskiej — miejsce, które łączy historię budynku z życiem miasta.",
    chapterTitle: "Nowy rozdział stoczniowej historii",
    chapterBody:
      "W samym sercu Stoczni Cesarskiej w Gdańsku, w przestrzeni naznaczonej wieloletnią historią przemysłu stoczniowego, powstała Hala Radość – miejsce, które łączy przeszłość z teraźniejszością, industrialną architekturę z nowoczesnością, a przede wszystkim ludzi z ich pomysłami.",
    chapterImageAlt:
      "Hala Radość przed remontem — historyczne wnętrze wręgowni",
    historyTitle: "Miejsce z historią",
    historyParagraphs: [
      "Hala Radość mieści się w zabytkowym budynku dawnej Stoczni Gdańskiej, oznaczonym numerem 40A. Przestrzeń, znana niegdyś jako Wręgownia, a później jako Hala Wydziału Produkcji Oprzyrządowania i Narzędziownia, przez lata stanowiła część infrastruktury przemysłowej stoczni.",
      "Jej architektura, charakterystyczna konstrukcja i industrialne wnętrze przypominają o pierwotnym przeznaczeniu budynku i jego związku z historią Gdańska.",
      "Dziś, wraz z przemianami zachodzącymi na terenach postoczniowych, hala zyskała zupełnie nową funkcję, zachowując jednocześnie swoją autentyczność i niepowtarzalny charakter.",
    ],
    visionTitle: "Od wizji do rzeczywistości",
    visionBody:
      "U podstaw projektu Hali Radość pojawiła się wizja stworzenia miejsca, które będzie odpowiadało na współczesne potrzeby miasta i jego mieszkańców. Przestrzeni, w której będą mogły spotykać się różne środowiska, pokolenia, inicjatywy i pomysły. Od początku zależało nam na wykorzystaniu potencjału historycznego budynku i nadaniu mu nowej funkcji. Chcieliśmy stworzyć wielofunkcyjną przestrzeń społeczno-kulturalną, która będzie sprzyjała organizacji wydarzeń, rozwojowi kultury, działalności biznesowej i budowaniu relacji.\n\nRealizacja tej wizji wymagała kompleksowego procesu adaptacji – od przygotowania dokumentacji i projektów architektonicznych, przez prace remontowe, aż po wyposażenie i aranżację wnętrz. Jednym z najważniejszych założeń było zachowanie równowagi pomiędzy autentycznym, industrialnym charakterem budynku a nowoczesnością i funkcjonalnością przestrzeni.\n\nPowstanie Hali Radość to efekt wielu miesięcy pracy, wspólnego zaangażowania, pasji i dbałości o szczegóły. W realizację projektu zaangażowało się wiele osób, które swoimi umiejętnościami, doświadczeniem i pracą przyczyniły się do przemiany tego miejsca.\n\nW 2025 roku wizja stała się rzeczywistością. Dawna hala przemysłowa zyskała nowe życie, stając się nowoczesną, wielofunkcyjną przestrzenią spotkań i wydarzeń, która wpisuje się w zmieniający się krajobraz postoczniowego Gdańska.\n\nDziś Hala Radość to przestrzeń otwarta na biznes, kulturę, kreatywność i inicjatywy społeczne. Miejsce, w którym mogą odbywać się konferencje, koncerty, szkolenia, warsztaty, wystawy i projekty artystyczne. Chcemy, aby każde kolejne wydarzenie było częścią nowej historii tego budynku.\n\nRewitalizacja to dla nas coś więcej niż odnowienie historycznych murów. To nadanie im nowego znaczenia, przywrócenie życia i stworzenie przestrzeni, która będzie służyć ludziom przez kolejne lata.",
    sundayNote:
      "Od poniedziałku do soboty Hala służy wydarzeniom komercyjnym i kulturalnym, a w niedziele rano odbywają się tu spotkania Kościoła Radość.",
    archiveTitle: "Przemiana miejsca",
    archiveLead: "Od industrialnej wręgowni do żywej przestrzeni eventowej.",
    highlightsTitle: "Co wyróżnia Halę Radość?",
    highlights: [
      "Bezpośrednie wejście z zewnątrz z poziomu parteru (bez przechodzenia przez galerię handlową).",
      "Wszystko na jednym poziomie — pełna dostępność bez barier (podjazd) i w pełni przystosowana toaleta dla osób z niepełnosprawnościami.",
      "Wygodny podjazd autem lub busem pod oba wejścia (główne do Foyer oraz boczne prowadzące bezpośrednio na Salę Główną).",
      "Wysoki sufit w Sali Głównej — dużo przestrzeni, oddechu i swobody realizacji scenicznej.",
      "Elastyczny wynajem pojedynczej strefy lub dowolnej kombinacji + bezpłatna wizja lokalna przed rezerwacją.",
    ],
    ctaTitle: "Zobacz przestrzenie i zapytaj o termin",
    ctaBody:
      "Porównaj strefy obiektu albo od razu wyślij zapytanie o wynajem.",
    ctaSpaces: "Przestrzenie",
    ctaInquiry: "Zapytaj o termin",
  },
  spacesPage: {
    heroTitle: "Cztery strefy. Jedna elastyczna hala eventowa.",
    heroSubtitle:
      "Wynajmij pojedynczą przestrzeń, dowolną kombinację albo cały obiekt — dopasujemy układ do Twojego wydarzenia.",
    heroMeta: "Sala · Foyer · Konferencje · Kawiarnia",
    exploreDetails: "Zobacz szczegóły",
  },
  spacesUi: {
    breadcrumbAria: "Okruszki",
    breadcrumbSpaces: "Przestrzenie",
    spaceSwitcherAria: "Szybkie przełączanie stref",
    photoGallery: "Zdjęcia przestrzeni",
    sanitaryGallery: "Zaplecze sanitarne",
    floorPlans: "Rzuty i układy sali",
    floorPlansLead:
      "Wybrane scenariusze aranżacji — ustawienie sali dopasujemy do charakteru Twojego wydarzenia.",
    layoutLabel: "Układ",
    idealFor: "Idealne na wynajem",
    viewPastEvents: "Zobacz nasze realizacje",
    technicalSpecs: "Informacje techniczne",
    bookDatePrefix: "Zarezerwuj termin —",
    bookDateBody:
      "Możesz wynająć samą tę strefę albo połączyć ją z innymi przestrzeniami obiektu. Przed rezerwacją chętnie umówimy bezpłatną wizję lokalną.",
    inquireAboutSpace: "Zapytaj o tę przestrzeń",
    zoom: "Powiększ",
    floorPlanAltSuffix: "rzut",
  },
  spaceContent: plSpaceContent,
  realizationsPage: {
    heroTitle: "Realizacje w Hali Radość",
    heroSubtitle:
      "Od konferencji międzynarodowych po koncerty na żywo i wydarzenia okolicznościowe w Stoczni Cesarskiej — dowód, że obiekt żyje.",
    heroMeta: "Koncerty · Konferencje · Bankiety · Kultura",
  },
  realizations: {
    categories: {
      wszystkie: "Wszystkie",
      koncerty: "Koncerty",
      konferencje: "Konferencje",
      bankiety: "Bankiety",
      warsztaty: "Warsztaty",
      okolicznosciowe: "Okolicznościowe",
      kultura: "Kultura",
    },
    categoryFilterAria: "Filtr kategorii realizacji",
    viewPhotos: "Zobacz zdjęcia",
    closeGallery: "Zamknij galerię",
    inquireSimilar: "Zapytaj o podobne wydarzenie",
    emptyCategory: "Brak realizacji w tej kategorii.",
    items: {
      "swiateczny-koncert-michala-krola": {
        title: "Świąteczny koncert Michała Króla",
        categoryLabel: "Koncerty · Kultura",
        summary:
          "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
        fullDescription:
          "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
        format: "Koncert świąteczny",
        zones: ["Sala koncertowa", "Foyer"],
      },
      "dzien-otwarty-hali-radosc": {
        title: "Dzień Otwarty Hali Radość",
        categoryLabel: "Kultura · Okolicznościowe",
        summary:
          "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
        fullDescription:
          "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
        format: "Wydarzenie otwarte",
        zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
      },
      "ukraine-recovery": {
        title: "Ukraine Recovery",
        categoryLabel: "Konferencje",
        summary:
          "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
        fullDescription:
          "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
        format: "Konferencja międzynarodowa",
        zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
      },
      "baby-shower": {
        title: "Baby shower",
        categoryLabel: "Okolicznościowe",
        summary:
          "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
        fullDescription:
          "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
        format: "Przyjęcie okolicznościowe",
        zones: ["Foyer", "Kawiarnia"],
      },
      "brunch-w-foyer": {
        title: "Brunch w foyer",
        categoryLabel: "Bankiety · Okolicznościowe",
        summary:
          "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
        fullDescription:
          "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
        format: "Spotkanie brunchowe",
        zones: ["Foyer", "Kawiarnia"],
      },
      "konferencja-psychologiczna": {
        title: "Konferencja psychologiczna o zdrowiu psychicznym dzieci",
        categoryLabel: "Konferencje",
        summary:
          "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
        fullDescription:
          "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
        format: "Konferencja edukacyjna",
        zones: ["Sala koncertowa", "Foyer", "Kawiarnia"],
      },
      "kameralne-koncerty": {
        title: "Kameralne koncerty",
        categoryLabel: "Koncerty · Kultura",
        summary:
          "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
        fullDescription:
          "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
        format: "Koncert kameralny",
        zones: ["Sala koncertowa"],
      },
      "koncerty-chorale": {
        title: "Koncerty chóralne",
        categoryLabel: "Koncerty · Kultura",
        summary:
          "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
        fullDescription:
          "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
        format: "Koncert chóralny",
        zones: ["Sala koncertowa", "Foyer"],
      },
    },
  },
  inquiry: {
    heading: "Konfigurator zapytania o event",
    description:
      "Trzy krótkie kroki — gotowy brief zamiast pustego maila. Zajmuje około 45 sekund.",
    steps: { event: "Wydarzenie", spaces: "Przestrzenie", contact: "Kontakt" },
    whatPlanning: "Co planujesz?",
    guestCount: "Szacowana liczba gości",
    whichSpaces: "Jakie strefy potrzebujesz?",
    extraSupport: "Dodatkowe wsparcie",
    preferredDate: "Preferowany termin",
    flexibleDate: "Termin elastyczny",
    preferredHours: "Preferowane godziny",
    hoursPlaceholder: "np. 09:00 – 17:00",
    flexibleHours: "Godziny elastyczne",
    siteVisitLabel:
      "Chcę umówić bezpłatną wizję lokalną przed rezerwacją",
    siteVisitHint:
      "Pokażemy obiekt i wspólnie dopasujemy układ stref.",
    fields: {
      fullName: "Imię i nazwisko",
      organization: "Firma / Organizacja (opcjonalnie)",
      email: "E-mail",
      phone: "Telefon",
      notes: "Uwagi (opcjonalnie)",
      notesPlaceholder:
        "Np. wizja lokalna, rider techniczny, catering...",
    },
    consentBefore: "Wyrażam zgodę na kontakt w sprawie tego zapytania. Szczegóły w ",
    consentLink: "Polityce prywatności",
    consentAfter: ".",
    briefTitle: "Twój brief wydarzenia",
    briefLabels: {
      type: "Typ",
      guests: "Goście",
      zones: "Strefy",
      extras: "Dodatki",
      date: "Termin",
      hours: "Godziny",
      siteVisit: "Wizja lokalna",
      contact: "Kontakt",
      email: "E-mail",
    },
    briefHeader: "Zapytanie o wynajem — Hala Radość",
    briefFlexibleDate: "termin elastyczny",
    briefFlexibleHours: "Godziny elastyczne",
    mailtoSubject: "Zapytanie o wynajem — Hala Radość",
    responseTime: "Odpowiadamy zwykle w ciągu 24 godzin roboczych.",
    successTitle: "Dziękujemy — brief jest gotowy",
    successDemo:
      "Tryb podglądu: skopiuj brief lub otwórz go w programie pocztowym. Na wersji produkcyjnej zapytanie trafia automatycznie na kontakt@halaradosc.pl.",
    copied: "Skopiowano",
    copyBrief: "Skopiuj treść zapytania",
    openMailto: "Otwórz w programie pocztowym",
    sendAnother: "Wyślij kolejne zapytanie",
    back: "Wstecz",
    next: "Dalej",
    submit: "Wyślij zapytanie o dostępność",
    submitting: "Wysyłanie…",
    errors: {
      eventType: "Wybierz typ wydarzenia.",
      guestRange: "Wybierz liczbę gości.",
      spaces: "Wybierz przynajmniej jedną strefę.",
      preferredDate: "Podaj datę albo zaznacz termin elastyczny.",
      preferredHours:
        "Podaj preferowane godziny albo zaznacz godziny elastyczne.",
      fullName: "Podaj imię i nazwisko.",
      email: "Podaj poprawny adres e-mail.",
      phone: "Podaj numer telefonu.",
      consent: "Wymagana zgoda na kontakt.",
      form: "Nie udało się wysłać zapytania.",
      copyFailed: "Nie udało się skopiować — zaznacz tekst ręcznie.",
    },
    eventTypes: {
      konferencja: {
        label: "Konferencja / Kongres",
        description: "Scena, multimedia, foyer na rejestrację",
      },
      koncert: {
        label: "Koncert / Widowisko",
        description: "Scena, światło, akustyka na żywo",
      },
      szkolenie: {
        label: "Szkolenie / Warsztat",
        description: "Sale boczne, kawa, kameralny klimat",
      },
      gala: {
        label: "Gala / Bankiet",
        description: "Układ stołów, kawiarnia, atmosfera",
      },
      wystawa: {
        label: "Wystawa / Inne",
        description: "Foyer, Expo, formaty otwarte",
      },
    },
    guestRanges: {
      "do-50": "do 50",
      "50-150": "50–150",
      "150-300": "150–300",
      "300-plus": "300+",
    },
    spaceOptions: {
      "sala-glowna": "Sala Koncertowa",
      "sale-konferencyjne": "Sale Konferencyjne",
      foyer: "Foyer / Strefa Expo",
      kawiarnia: "Kawiarnia / Przerwa kawowa",
    },
    extras: {
      naglosnienie: "Nagłośnienie i oświetlenie",
      obsluga: "Obsługa techniczna / realizator",
      streaming: "Transmisja online / streaming",
      catering: "Wsparcie cateringowe",
    },
  },
  location: {
    title: "Lokalizacja",
    lead: "Hala Radość znajduje się na historycznych terenach Stoczni Cesarskiej w Gdańsku, w bezpośrednim sąsiedztwie Europejskiego Centrum Solidarności. Centralna lokalizacja oraz dogodny dostęp do komunikacji miejskiej umożliwiają sprawny dojazd zarówno mieszkańcom Trójmiasta, jak i gościom spoza miasta.",
    driversLabel: "Dojazd samochodem i parking: ",
    drivers:
      "Goście Hali Radość mogą skorzystać z parkingu bezpośrednio przy budynku oraz dużego parkingu SC3, znajdującego się w pobliżu, przy ul. Dokowej 1. Dla uczestników wydarzeń dostępna jest możliwość bezpłatnego parkowania. Wystarczy zarejestrować numer rejestracyjny pojazdu na tablecie znajdującym się w foyer Hali. Czas bezpłatnego postoju wskazany jest podczas rejestracji.",
    transitLabel: "Dojazd komunikacją miejską: ",
    transit:
      "Tramwaj i autobus: przystanki Europejskie Centrum Solidarności, Plac Solidarności oraz Dworzec Główny. SKM i kolej: stacje Gdańsk Stocznia oraz Gdańsk Główny.",
    parkingLabel: "Adres: ",
    parking: "ul. Dokowa 1, 80-863 Gdańsk",
    openMaps: "Wyznacz trasę w Google Maps",
    mapIframeTitle:
      "Mapa dojazdu do Hali Radość — Stocznia Cesarska, Gdańsk",
    faqTitle: "Najczęstsze pytania",
  },
  faq: {
    "rodzaje-wydarzen": {
      question: "Jakiego rodzaju wydarzenia można organizować w Hali Radość?",
      answer:
        "Hala Radość to wielofunkcyjna przestrzeń eventowa w sercu Stoczni Cesarskiej w Gdańsku. Organizujemy i udostępniamy nasze wnętrza na konferencje, koncerty, szkolenia, warsztaty, spotkania biznesowe, gale, wydarzenia integracyjne oraz inicjatywy kulturalne i społeczne. Jesteśmy również otwarci na niestandardowe pomysły.",
    },
    "dni-wynajmu": {
      question: "W jakie dni można wynająć Halę Radość?",
      answer:
        "Nasze przestrzenie są dostępne do wynajęcia od poniedziałku do soboty oraz w niedziele w godzinach popołudniowych. Dostępność konkretnego terminu ustalamy indywidualnie.",
    },
    "koszt-wynajmu": {
      question: "Ile kosztuje wynajem przestrzeni?",
      answer:
        "Każde wydarzenie jest inne, dlatego oferty wynajmu przygotowujemy indywidualnie. Cena zależy od wybranych przestrzeni, czasu trwania wydarzenia, liczby uczestników oraz dodatkowych potrzeb technicznych i organizacyjnych. Wypełnij formularz kontaktowy, a przygotujemy ofertę dopasowaną do Twoich planów.",
    },
    "wybrane-przestrzenie": {
      question: "Czy można wynająć tylko wybrane przestrzenie?",
      answer:
        "Tak! W zależności od charakteru i skali wydarzenia możesz wynająć pojedynczą salę, połączyć kilka przestrzeni lub skorzystać z całego obiektu. Chętnie pomożemy Ci wybrać rozwiązanie najlepiej odpowiadające Twoim potrzebom.",
    },
    "wyposazenie-techniczne": {
      question: "Czy Hala posiada własne wyposażenie techniczne?",
      answer:
        "Tak. Hala Radość dysponuje nowoczesnym zapleczem technicznym, które umożliwia realizację różnorodnych wydarzeń biznesowych, muzycznych i kulturalnych. Szczegółowe informacje dotyczące wyposażenia poszczególnych sal znajdziesz w zakładce „Przestrzenie”.",
    },
    "obsluga-techniczna": {
      question: "Czy zapewniacie obsługę techniczną wydarzenia?",
      answer:
        "Tak. Zakres obsługi technicznej ustalamy indywidualnie, w zależności od charakteru wydarzenia oraz potrzeb organizatora. Możemy zapewnić wsparcie w zakresie realizacji dźwięku, oświetlenia i multimediów. Podczas każdego wydarzenia na miejscu obecny jest również opiekun obiektu, który czuwa nad jego prawidłowym funkcjonowaniem i służy bieżącym wsparciem organizacyjnym.",
    },
    aranzacja: {
      question:
        "Czy można dostosować aranżację przestrzeni do charakteru wydarzenia?",
      answer:
        "Oczywiście! Nasze wnętrza dają różnorodne możliwości aranżacyjne. Ustawienie widowni, stołów oraz pozostałych elementów wyposażenia możemy dostosować do formatu wydarzenia, liczby uczestników i indywidualnych potrzeb organizatora.",
    },
    "catering-kawiarnia": {
      question: "Czy istnieje możliwość organizacji cateringu i przerw kawowych?",
      answer:
        "Tak. Na terenie Hali Radość znajduje się strefa kawiarniana, która doskonale sprawdza się podczas przerw kawowych, poczęstunków i spotkań networkingowych. Współpracujemy również z zewnętrznymi firmami cateringowymi, a zakres obsługi gastronomicznej ustalamy w zależności od potrzeb wydarzenia.",
    },
    "wizja-lokalna": {
      question: "Czy można obejrzeć przestrzenie przed dokonaniem rezerwacji?",
      answer:
        "Jak najbardziej! Chętnie zaprosimy Cię na indywidualną prezentację Hali Radość, podczas której pokażemy dostępne przestrzenie, przedstawimy ich możliwości i przy dobrej kawie porozmawiamy o Twoich planach.",
    },
    "rezerwacja-terminu": {
      question: "Jak zarezerwować termin wydarzenia?",
      answer:
        "Skontaktuj się z nami telefonicznie, mailowo lub za pośrednictwem formularza dostępnego na stronie. Sprawdzimy dostępność wybranego terminu, omówimy szczegóły wydarzenia i przygotujemy indywidualną ofertę. Po zaakceptowaniu warunków współpracy przejdziemy do finalizacji rezerwacji.",
    },
  },
  kontakt: {
    title: "Kontakt i FAQ",
    subtitle:
      "Planujesz wydarzenie i chcesz zobaczyć Halę Radość na żywo? Skontaktuj się z nami, aby umówić się na indywidualną prezentację przestrzeni, poznać nasze możliwości i omówić szczegóły współpracy.",
    sectionTitle: "Kontakt",
    faqTitle: "Najczęściej zadawane pytania",
    toWynajem: "Zapytaj o event",
    toDirections: "Jak do nas dojechać?",
    email: "E-mail",
    phone: "Telefon",
    address: "Adres",
  },
  wynajem: {
    title: "Porozmawiajmy o Twoim wydarzeniu",
    subtitle:
      "Wypełnij konfigurator albo napisz / zadzwoń bezpośrednio. Chętnie umówimy się na prezentację na żywo przy dobrej kawie.",
    fillInquiry: "Wypełnij zapytanie",
    callUs: "Zadzwoń",
    email: "E-mail",
    phone: "Telefon",
    address: "Adres",
    districtMeta: "Stocznia Cesarska · Gdańsk",
    bottomLead: "Masz pytania o dojazd albo chcesz najpierw przeczytać FAQ?",
    toKontaktFaq: "Kontakt i FAQ",
    toDirections: "Jak do nas dojechać?",
  },
  privacy: {
    title: "Polityka prywatności",
    // TODO: Ania/biuro — oficjalne dane administratora RODO (pełna nazwa podmiotu, NIP/KRS, adres siedziby)
    intro:
      "Administratorem danych przekazanych przez formularz zapytania na stronie halaradosc.pl jest Hala Radość, kontakt: kontakt@halaradosc.pl.",
    whatDataTitle: "Jakie dane zbieramy?",
    whatDataBody:
      "Imię i nazwisko, adres e-mail, numer telefonu, nazwa organizacji (opcjonalnie) oraz treść zapytania o wynajem (typ wydarzenia, liczba gości, wybrane strefy, termin, uwagi).",
    purposeTitle: "W jakim celu?",
    purposeBody:
      "Wyłącznie w celu odpowiedzi na zapytanie o dostępność i wycenę wynajmu Hali Radość oraz — jeśli wyrazisz zgodę — kontaktu związanego z organizacją wydarzenia.",
    basisTitle: "Podstawa i okres",
    basisBody:
      "Przetwarzanie odbywa się na podstawie zgody oraz prawnie uzasadnionego interesu (obsługa zapytań B2B). Dane przechowujemy przez okres niezbędny do obsługi zapytania i ewentualnej współpracy, nie dłużej niż wymagają przepisy.",
    rightsTitle: "Twoje prawa",
    rightsBody:
      "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania oraz cofnięcia zgody. W sprawie realizacji praw napisz na",
    disclaimer:
      "Niniejsza polityka ma charakter uproszczony i może zostać uzupełniona po wdrożeniu produkcyjnym wspólnie z biurem Hali Radość.",
  },
  lightbox: {
    close: "Zamknij",
    previous: "Poprzednie zdjęcie",
    next: "Następne zdjęcie",
    dialogLabel: "Powiększone zdjęcie",
  },
};

const enMessages: Messages = {
  common: {
    languageSwitch: "Choose language",
    venueName: "Hala Radość",
    districtLine: "Imperial Shipyard · Gdańsk",
    districtLineLong:
      "Hala Radość, Imperial Shipyard (Stocznia Cesarska), Gdańsk",
    notSpecified: "not specified",
    yes: "Yes",
    no: "No",
    flexible: "flexible",
    none: "none",
  },
  nav: {
    about: "About Us",
    spaces: "Spaces",
    events: "Our Events",
    venueHire: "Venue Hire",
    location: "Location",
    contact: "Contact & FAQ",
    checkAvailability: "Inquire about an event",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile menu",
    homeAria: "Hala Radość — home",
  },
  footer: {
    blurb:
      "An industrial event venue in the heart of Gdańsk's Imperial Shipyard — for conferences, concerts, galas, and vibrant gatherings.",
    navigation: "Navigation",
    directContact: "Direct contact",
    openMaps: "Open in Google Maps",
    socialMedia: "Social Media",
    privacy: "Privacy Policy",
    copyright: "© 2026 Hala Radość · Gdańsk",
    addressFull:
      "Hala Radość, ul. Dokowa 1, Imperial Shipyard (Stocznia Cesarska), 80-863 Gdańsk",
  },
  home: {
    hero: {
      badge: "Imperial Shipyard · Gdańsk",
      title:
        "An industrial event venue in the heart of Gdańsk's Imperial Shipyard.",
      subtitle:
        "A historic shipyard hall (~800 m²) with stage, conference, and café facilities — built for concerts, conferences, galas, and high-energy events.",
      primaryCta: "Request a date & quote",
      secondaryCta: "Explore spaces",
    },
    aboutIntro: {
      title: "Get to know us",
      p1: "Hala Radość is a modern, industrial event space in the heart of Gdańsk's Imperial Shipyard – ideal for concerts, conferences, workshops, as well as cultural, corporate, and community events.",
      p2: "Inside a restored shipyard hall, we create a place full of life, passion, and joy – visit us and book the space for your next event!",
      cta: "Learn more about us",
      imageAlt:
        "Guests and atmosphere at Hala Radość — meet our venue",
    },
    gallery: {
      title: "Hala Radość in frames",
      description:
        "Hall, foyer, café, and events — see how our space comes alive.",
    },
    spacesGrid: {
      title: "Spaces at Hala Radość",
      description:
        "Industrial architecture, modern equipment, and versatile interiors let us tailor Hala Radość to the character and needs of your event. Explore our spaces and find the ideal setting for your ideas.",
      exploreCta: "Explore space",
    },
    realizationsPreview: {
      title: "See the events we have hosted",
      description:
        "Every event gives our space a new character. See how diverse initiatives, ideas, and layouts find their place at Hala Radość. Explore our past events and get inspired.",
      cta: "See hosted events",
    },
    organizeCta: {
      title: "Host your event at Hala Radość!",
      paragraphs: [
        "Looking for a distinctive space for a conference, training session, business meeting, concert, or something entirely different?",
        "We welcome varied ideas and individual organiser needs. We will gladly show you our spaces, present layout and technical options, and help match an offer to your event.",
        "Fill in the contact form and tell us about your plans. We will get back to you to discuss details, check dates, and prepare an individual offer. We are also happy to arrange a live tour of Hala Radość.",
      ],
      cta: "Ask us about your event",
    },
    contactTeaser: {
      title: "Contact",
      body: "Planning an event and want to see Hala Radość in person? Get in touch to arrange a personal tour, learn what we offer, and discuss collaboration details.",
      faqCta: "See frequently asked questions",
    },
  },
  about: {
    pageBadge: "Hala Radość",
    pageTitle: "About Us",
    pageLead:
      "Industrial event venue in the heart of the Imperial Shipyard — a place connecting the building's history with city life.",
    chapterTitle: "A new chapter of shipyard history",
    chapterBody:
      "In the very heart of Gdańsk's Imperial Shipyard, in a place shaped by decades of shipbuilding industry, Hala Radość was born — connecting past and present, industrial architecture with modernity, and above all people with their ideas.",
    chapterImageAlt:
      "Hala Radość before renovation — historic frame-shop interior",
    historyTitle: "A place with history",
    historyParagraphs: [
      "Hala Radość occupies a historic building of the former Gdańsk Shipyard, designated Building 40A. Once known as the Framing Hall (Wręgownia), later the Tooling Production and Toolroom hall, for many years it formed part of the shipyard's industrial infrastructure.",
      "Its architecture, distinctive structure, and industrial interior recall the building's original purpose and its link to Gdańsk's history.",
      "Today, as the post-shipyard area transforms, the hall has gained an entirely new function while keeping its authenticity and unique character.",
    ],
    visionTitle: "From vision to reality",
    visionBody:
      "The Hala Radość project began with a vision of a place that meets the contemporary needs of the city and its residents — where different communities, generations, initiatives, and ideas can meet. From the start we wanted to unlock the historic building's potential and give it a new role: a multifunctional community and cultural space for events, culture, business, and relationships.\n\nRealising that vision required a comprehensive adaptation — from documentation and architectural design, through renovation works, to fitting out and furnishing the interiors. One of the key principles was keeping the balance between the building's authentic industrial character and modern, functional space.\n\nHala Radość is the result of many months of work, shared commitment, passion, and attention to detail. Many people contributed their skills, experience, and labour to transform this place.\n\nIn 2025 the vision became reality. The former industrial hall gained new life as a modern, multifunctional venue for meetings and events — part of the changing landscape of post-shipyard Gdańsk.\n\nToday Hala Radość is open to business, culture, creativity, and community initiatives. A place for conferences, concerts, training sessions, workshops, exhibitions, and artistic projects. We want every next event to become part of this building's new story.\n\nFor us, revitalisation is more than restoring historic walls. It means giving them new meaning, bringing life back, and creating a space that will serve people for years to come.",
    sundayNote:
      "From Monday to Saturday, the hall hosts commercial and cultural events; on Sunday mornings, it is home to Kościół Radość gatherings.",
    archiveTitle: "Transformation of the space",
    archiveLead: "From industrial framing hall to a living event venue.",
    highlightsTitle: "What sets Hala Radość apart?",
    highlights: [
      "Direct street-level entrance on the ground floor (no shopping gallery to pass through).",
      "Everything on one level — full step-free access (drive-up) and a fully adapted accessible restroom.",
      "Convenient car or bus access to both entrances (main Foyer entrance and the side entrance leading straight to the Main Hall).",
      "High ceiling in the Main Hall — room to breathe and freedom for stage production.",
      "Flexible hire of a single zone or any combination + complimentary site visit before booking.",
    ],
    ctaTitle: "Explore spaces and request a date",
    ctaBody:
      "Compare the venue's zones or send a hire inquiry straight away.",
    ctaSpaces: "Spaces",
    ctaInquiry: "Request a date",
  },
  spacesPage: {
    heroTitle: "Four zones. One flexible event hall.",
    heroSubtitle:
      "Hire a single space, any combination, or the whole venue — we will tailor the layout to your event.",
    heroMeta: "Hall · Foyer · Conferences · Café",
    exploreDetails: "Explore details",
  },
  spacesUi: {
    breadcrumbAria: "Breadcrumb",
    breadcrumbSpaces: "Spaces",
    spaceSwitcherAria: "Quick zone switcher",
    photoGallery: "Space photos",
    sanitaryGallery: "Sanitary facilities",
    floorPlans: "Floor plans & layouts",
    floorPlansLead:
      "Selected layout scenarios — we will tailor the room setup to your event.",
    layoutLabel: "Layout",
    idealFor: "Ideal for hire",
    viewPastEvents: "See our events",
    technicalSpecs: "Technical information",
    bookDatePrefix: "Book a date —",
    bookDateBody:
      "You can hire this zone alone or combine it with other spaces. We are happy to arrange a complimentary site visit before booking.",
    inquireAboutSpace: "Inquire about this space",
    zoom: "Zoom",
    floorPlanAltSuffix: "floor plan",
  },
  spaceContent: enSpaceContent,
  realizationsPage: {
    heroTitle: "Events at Hala Radość",
    heroSubtitle:
      "From international conferences to live concerts and special occasions at the Imperial Shipyard — proof the venue is alive.",
    heroMeta: "Concerts · Conferences · Banquets · Culture",
  },
  realizations: {
    categories: {
      wszystkie: "All",
      koncerty: "Concerts",
      konferencje: "Conferences",
      bankiety: "Banquets",
      warsztaty: "Workshops",
      okolicznosciowe: "Special occasions",
      kultura: "Culture",
    },
    categoryFilterAria: "Event category filter",
    viewPhotos: "View photos",
    closeGallery: "Close gallery",
    inquireSimilar: "Inquire about a similar event",
    emptyCategory: "No events in this category.",
    items: {
      "swiateczny-koncert-michala-krola": {
        title: "Michał Król Christmas Concert",
        categoryLabel: "Concerts · Culture",
        summary:
          "An exceptional musical evening in a festive atmosphere. The industrial interior, atmospheric stage lighting, and live music created a space for sharing the concert together.",
        fullDescription:
          "An exceptional musical evening in a festive atmosphere. The industrial interior, atmospheric stage lighting, and live music created a space for sharing the concert together.",
        format: "Christmas concert",
        zones: ["Concert Hall", "Foyer"],
      },
      "dzien-otwarty-hali-radosc": {
        title: "Hala Radość Open Day",
        categoryLabel: "Culture · Special occasions",
        summary:
          "An event opening Hala Radość to the residents of Gdańsk. A chance to discover the building's history, the results of its revitalisation, and new ways to use the industrial interiors of the Imperial Shipyard.",
        fullDescription:
          "An event opening Hala Radość to the residents of Gdańsk. A chance to discover the building's history, the results of its revitalisation, and new ways to use the industrial interiors of the Imperial Shipyard.",
        format: "Open event",
        zones: ["Concert Hall", "Foyer", "Conference Rooms", "Café"],
      },
      "ukraine-recovery": {
        title: "Ukraine Recovery",
        categoryLabel: "Conferences",
        summary:
          "An international conference focused on Ukraine's recovery. A space for exchanging experience, substantive discussion, making contacts, and building cooperation.",
        fullDescription:
          "An international conference focused on Ukraine's recovery. A space for exchanging experience, substantive discussion, making contacts, and building cooperation.",
        format: "International conference",
        zones: ["Concert Hall", "Foyer", "Conference Rooms", "Café"],
      },
      "baby-shower": {
        title: "Baby shower",
        categoryLabel: "Special occasions",
        summary:
          "An intimate celebration in a cosy arrangement. Natural light, individually prepared décor, and a relaxed atmosphere created a special place for celebrating together.",
        fullDescription:
          "An intimate celebration in a cosy arrangement. Natural light, individually prepared décor, and a relaxed atmosphere created a special place for celebrating together.",
        format: "Special occasion gathering",
        zones: ["Foyer", "Café"],
      },
      "brunch-w-foyer": {
        title: "Brunch in the foyer",
        categoryLabel: "Banquets · Special occasions",
        summary:
          "A gathering around a shared table in a spacious interior full of natural light. The open layout encouraged conversation, connection, and time spent together.",
        fullDescription:
          "A gathering around a shared table in a spacious interior full of natural light. The open layout encouraged conversation, connection, and time spent together.",
        format: "Brunch gathering",
        zones: ["Foyer", "Café"],
      },
      "konferencja-psychologiczna": {
        title: "Psychology conference on children's mental health",
        categoryLabel: "Conferences",
        summary:
          "An educational event dedicated to children's mental health. A space for expanding knowledge, exchanging experience, and addressing important topics related to the wellbeing of the youngest.",
        fullDescription:
          "An educational event dedicated to children's mental health. A space for expanding knowledge, exchanging experience, and addressing important topics related to the wellbeing of the youngest.",
        format: "Educational conference",
        zones: ["Concert Hall", "Foyer", "Café"],
      },
      "kameralne-koncerty": {
        title: "Chamber concerts",
        categoryLabel: "Concerts · Culture",
        summary:
          "Live music gatherings in an intimate atmosphere. Flexible hall layout, carefully chosen lighting, and professional sound create a space that brings artists and audience closer together.",
        fullDescription:
          "Live music gatherings in an intimate atmosphere. Flexible hall layout, carefully chosen lighting, and professional sound create a space that brings artists and audience closer together.",
        format: "Chamber concert",
        zones: ["Concert Hall"],
      },
      "koncerty-chorale": {
        title: "Choral concerts",
        categoryLabel: "Concerts · Culture",
        summary:
          "Exceptional musical events featuring a 20-person choir with a band on the Hala Radość stage. Professional sound, stage lighting, and a spacious stage made a complex vocal-instrumental project possible in an industrial interior.",
        fullDescription:
          "Exceptional musical events featuring a 20-person choir with a band on the Hala Radość stage. Professional sound, stage lighting, and a spacious stage made a complex vocal-instrumental project possible in an industrial interior.",
        format: "Choral concert",
        zones: ["Concert Hall", "Foyer"],
      },
    },
  },
  inquiry: {
    heading: "Event inquiry configurator",
    description:
      "Three quick steps — a ready brief instead of a blank email. Takes about 45 seconds.",
    steps: { event: "Event", spaces: "Spaces", contact: "Contact" },
    whatPlanning: "What are you planning?",
    guestCount: "Estimated number of guests",
    whichSpaces: "Which zones do you need?",
    extraSupport: "Additional support",
    preferredDate: "Preferred date",
    flexibleDate: "Flexible date",
    preferredHours: "Preferred hours",
    hoursPlaceholder: "e.g. 09:00 – 17:00",
    flexibleHours: "Flexible hours",
    siteVisitLabel:
      "I would like a complimentary site visit before booking",
    siteVisitHint: "We will show you the venue and align zones to your event.",
    fields: {
      fullName: "Full name",
      organization: "Company / organisation (optional)",
      email: "Email",
      phone: "Phone",
      notes: "Notes (optional)",
      notesPlaceholder:
        "E.g. site visit, technical rider, catering...",
    },
    consentBefore:
      "I agree to be contacted about this inquiry. Details in the ",
    consentLink: "Privacy Policy",
    consentAfter: ".",
    briefTitle: "Your event brief",
    briefLabels: {
      type: "Type",
      guests: "Guests",
      zones: "Zones",
      extras: "Extras",
      date: "Date",
      hours: "Hours",
      siteVisit: "Site visit",
      contact: "Contact",
      email: "Email",
    },
    briefHeader: "Venue hire inquiry — Hala Radość",
    briefFlexibleDate: "flexible date",
    briefFlexibleHours: "Flexible hours",
    mailtoSubject: "Venue hire inquiry — Hala Radość",
    responseTime: "We usually reply within one business day.",
    successTitle: "Thank you — your brief is ready",
    successDemo:
      "Preview mode: copy the brief or open it in your mail app. On the live site, inquiries are sent automatically to kontakt@halaradosc.pl.",
    copied: "Copied",
    copyBrief: "Copy inquiry text",
    openMailto: "Open in mail app",
    sendAnother: "Send another inquiry",
    back: "Back",
    next: "Next",
    submit: "Submit availability request",
    submitting: "Sending…",
    errors: {
      eventType: "Select an event type.",
      guestRange: "Select a guest count.",
      spaces: "Select at least one zone.",
      preferredDate: "Enter a date or choose flexible date.",
      preferredHours: "Enter preferred hours or choose flexible hours.",
      fullName: "Enter your full name.",
      email: "Enter a valid email address.",
      phone: "Enter your phone number.",
      consent: "Consent is required.",
      form: "Could not send the inquiry.",
      copyFailed: "Could not copy — please select the text manually.",
    },
    eventTypes: {
      konferencja: {
        label: "Conference / Congress",
        description: "Stage, multimedia, foyer for registration",
      },
      koncert: {
        label: "Concert / Live show",
        description: "Stage, lighting, live sound",
      },
      szkolenie: {
        label: "Training / Workshop",
        description: "Side rooms, coffee, intimate setting",
      },
      gala: {
        label: "Gala / Banquet",
        description: "Table layout, café, atmosphere",
      },
      wystawa: {
        label: "Exhibition / Other",
        description: "Foyer, expo, open formats",
      },
    },
    guestRanges: {
      "do-50": "Up to 50",
      "50-150": "50–150",
      "150-300": "150–300",
      "300-plus": "300+",
    },
    spaceOptions: {
      "sala-glowna": "Concert Hall",
      "sale-konferencyjne": "Conference Rooms",
      foyer: "Foyer / Expo zone",
      kawiarnia: "Café / Coffee break",
    },
    extras: {
      naglosnienie: "Sound and lighting",
      obsluga: "Technical support / engineer",
      streaming: "Online stream / broadcast",
      catering: "Catering support",
    },
  },
  location: {
    title: "Location",
    lead: "Hala Radość sits on the historic grounds of Gdańsk's Imperial Shipyard, next to the European Solidarity Centre. The central location and easy public-transport links make it convenient for Tri-City residents and visitors from further afield.",
    driversLabel: "By car and parking: ",
    drivers:
      "Guests can use parking directly by the building and the larger SC3 car park nearby on ul. Dokowa 1. Event participants may park free of charge — register the vehicle plate on the tablet in the foyer. The free parking window is shown during registration.",
    transitLabel: "Public transport: ",
    transit:
      "Tram and bus: European Solidarity Centre, Solidarności Square, and Gdańsk Główny stops. SKM and rail: Gdańsk Stocznia and Gdańsk Główny stations.",
    parkingLabel: "Address: ",
    parking: "ul. Dokowa 1, 80-863 Gdańsk",
    openMaps: "Get directions in Google Maps",
    mapIframeTitle:
      "Directions to Hala Radość — Imperial Shipyard, Gdańsk",
    faqTitle: "Frequently Asked Questions",
  },
  faq: {
    "rodzaje-wydarzen": {
      question: "What kinds of events can be held at Hala Radość?",
      answer:
        "Hala Radość is a multifunctional event venue in the heart of Gdańsk's Imperial Shipyard. We host and hire our spaces for conferences, concerts, training sessions, workshops, business meetings, galas, team events, and cultural or community initiatives. We are also open to non-standard ideas.",
    },
    "dni-wynajmu": {
      question: "On which days can I hire Hala Radość?",
      answer:
        "Our spaces are available Monday to Saturday and on Sunday afternoons. Availability for a specific date is confirmed individually.",
    },
    "koszt-wynajmu": {
      question: "How much does venue hire cost?",
      answer:
        "Every event is different, so hire quotes are prepared individually. The price depends on selected spaces, event duration, guest numbers, and additional technical or organisational needs. Fill in the contact form and we will prepare an offer tailored to your plans.",
    },
    "wybrane-przestrzenie": {
      question: "Can I hire only selected spaces?",
      answer:
        "Yes! Depending on the character and scale of your event, you can hire a single room, combine several spaces, or use the whole venue. We will gladly help you choose what fits your needs best.",
    },
    "wyposazenie-techniczne": {
      question: "Does the hall have its own technical equipment?",
      answer:
        "Yes. Hala Radość has modern technical facilities for business, music, and cultural events. Detailed equipment for each room is listed under Spaces.",
    },
    "obsluga-techniczna": {
      question: "Do you provide technical support for events?",
      answer:
        "Yes. The scope of technical support is agreed individually, depending on the event and organiser needs. We can support sound, lighting, and multimedia. An on-site venue host is also present at every event to keep things running smoothly.",
    },
    aranzacja: {
      question: "Can the layout be adapted to the character of the event?",
      answer:
        "Absolutely! Our interiors offer flexible layout options. Seating, tables, and other furnishings can be adapted to the event format, guest numbers, and organiser needs.",
    },
    "catering-kawiarnia": {
      question: "Is catering and coffee-break service available?",
      answer:
        "Yes. Hala Radość has a café zone that works well for coffee breaks, light refreshments, and networking. We also work with external catering partners; the scope of food service is agreed based on event needs.",
    },
    "wizja-lokalna": {
      question: "Can I visit the spaces before booking?",
      answer:
        "Of course! We will gladly invite you to a personal tour of Hala Radość, show available spaces, present their possibilities, and talk through your plans over good coffee.",
    },
    "rezerwacja-terminu": {
      question: "How do I reserve an event date?",
      answer:
        "Contact us by phone, email, or the form on the website. We will check availability, discuss event details, and prepare an individual offer. After you accept the terms, we finalise the booking.",
    },
  },
  kontakt: {
    title: "Contact & FAQ",
    subtitle:
      "Planning an event and want to see Hala Radość in person? Get in touch to arrange a personal tour, learn what we offer, and discuss collaboration details.",
    sectionTitle: "Contact",
    faqTitle: "Frequently asked questions",
    toWynajem: "Inquire about an event",
    toDirections: "How do I get there?",
    email: "Email",
    phone: "Phone",
    address: "Address",
  },
  wynajem: {
    title: "Let's talk about your event",
    subtitle:
      "Fill in the configurator or write / call us directly. We are happy to arrange a live tour over good coffee.",
    fillInquiry: "Fill in inquiry",
    callUs: "Call us",
    email: "Email",
    phone: "Phone",
    address: "Address",
    districtMeta: "Imperial Shipyard · Gdańsk",
    bottomLead: "Have questions about getting here, or want to read the FAQ first?",
    toKontaktFaq: "Contact & FAQ",
    toDirections: "How do I get there?",
  },
  privacy: {
    title: "Privacy Policy",
    // TODO: Ania/office — official GDPR controller details (legal entity name, NIP/KRS, registered address)
    intro:
      "The data controller for information submitted through the inquiry form on halaradosc.pl is Hala Radość, contact: kontakt@halaradosc.pl.",
    whatDataTitle: "What data do we collect?",
    whatDataBody:
      "Full name, email address, phone number, organisation name (optional), and hire inquiry details (event type, guest count, selected zones, date, notes).",
    purposeTitle: "Why do we process it?",
    purposeBody:
      "Solely to respond to availability and hire quotes for Hala Radość and — if you agree — contact related to organising your event.",
    basisTitle: "Legal basis and retention",
    basisBody:
      "Processing is based on consent and legitimate interest (B2B inquiry handling). We keep data only as long as needed to handle the inquiry and any cooperation, and no longer than required by law.",
    rightsTitle: "Your rights",
    rightsBody:
      "You have the right to access, rectify, erase, restrict processing, and withdraw consent. To exercise your rights, email",
    disclaimer:
      "This policy is simplified and may be updated for production launch together with the Hala Radość office.",
  },
  lightbox: {
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    dialogLabel: "Enlarged image",
  },
};

export const messages: Record<Locale, Messages> = {
  pl: plMessages,
  en: enMessages,
};