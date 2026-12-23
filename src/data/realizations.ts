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
  altEn?: string;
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
  image: { src: string; alt: string; altEn?: string };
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
    summary: "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
    fullDescription: "Wyjątkowy wieczór muzyczny w świątecznej atmosferze. Industrialne wnętrze, nastrojowe oświetlenie sceniczne i muzyka na żywo stworzyły przestrzeń do wspólnego przeżywania koncertu.",
    format: "Koncert świąteczny",
    zones: ["Sala koncertowa", "Foyer"],
    image: {
      src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-00.webp",
      alt: "Zespół na scenie podczas świątecznego koncertu",
      altEn: "Band on stage during a Christmas concert",
    },
    gallery: [
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-00.webp",
        alt: "Zespół na scenie podczas świątecznego koncertu",
        altEn: "Band on stage during a Christmas concert",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-2.webp",
        alt: "Muzyk przy keyboardzie i choince na scenie",
        altEn: "Musician at a keyboard beside a Christmas tree on stage",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-3.webp",
        alt: "Wokalista śpiewa do mikrofonu na scenie",
        altEn: "Singer performing into a microphone on stage",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-4.webp",
        alt: "Publiczność klaszcze podczas koncertu",
        altEn: "Audience applauding during the concert",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-5.webp",
        alt: "Widownia słucha koncertu w sali",
        altEn: "Audience listening to the concert in the hall",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-6.webp",
        alt: "Gitarzysta gra na scenie w świetle reflektorów",
        altEn: "Guitarist playing on stage under spotlights",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-7.webp",
        alt: "Muzyk przy mikrofonie w snopie światła",
        altEn: "Musician at a microphone in a spotlight",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-8.webp",
        alt: "Perkusista gra za zestawem perkusyjnym",
        altEn: "Drummer playing behind a drum kit",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-9.webp",
        alt: "Basista na tle świątecznej grafiki",
        altEn: "Bassist in front of a festive backdrop",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-10.webp",
        alt: "Zespół występuje na scenie z zimowym tłem",
        altEn: "Band performing on stage with a winter backdrop",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-11.webp",
        alt: "Muzyk gra na keyboardzie podczas koncertu",
        altEn: "Musician playing keyboard during the concert",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-12.webp",
        alt: "Gitarzysta i muzyk przy keyboardzie na scenie",
        altEn: "Guitarist and keyboard player on stage",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-13.webp",
        alt: "Publiczność z uniesionymi rękami",
        altEn: "Audience members raising their hands",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-14.webp",
        alt: "Widownia oklaskuje występ",
        altEn: "Audience applauding the performance",
      },
      {
        src: "/images/realizacje/swiateczny-koncert-michala-krola/swiateczny-koncert-michala-krola-15.webp",
        alt: "Wokalistka i gitarzysta podczas koncertu",
        altEn: "Singer and guitarist during the concert",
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
    summary: "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
    fullDescription: "Wydarzenie otwierające przestrzeń Hali Radość dla mieszkańców Gdańska. Okazja do poznania historii budynku, efektów jego rewitalizacji oraz nowych możliwości wykorzystania industrialnych wnętrz Stoczni Cesarskiej.",
    format: "Wydarzenie otwarte",
    zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
    image: {
      src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-00.webp",
      alt: "Prelegentka przy mikrofonie na Dniu Otwartym",
      altEn: "Speaker at a microphone during the open day",
    },
    gallery: [
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-00.webp",
        alt: "Prelegentka przy mikrofonie na Dniu Otwartym",
        altEn: "Speaker at a microphone during the open day",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-2.webp",
        alt: "Publiczność przed sceną z napisem Dzień Otwarty",
        altEn: "Audience facing a stage screen reading Open Day",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-3.webp",
        alt: "Goście w foyer podczas Dnia Otwartego",
        altEn: "Guests in the foyer during the open day",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-4.webp",
        alt: "Uczestniczka w foyer przy okrągłym lustrze",
        altEn: "Guest in the foyer beside a round mirror",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-5.webp",
        alt: "Scena i publiczność w sali koncertowej",
        altEn: "Stage and audience in the concert hall",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-6.webp",
        alt: "Panel dyskusyjny przy długim stole",
        altEn: "Panel discussion at a long table",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-7.webp",
        alt: "Wejście do Hali Radość z przeszklonymi drzwiami",
        altEn: "Glass entrance doors to Hala Radość",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-8.webp",
        alt: "Ceglana fasada hali z flagami wydarzenia",
        altEn: "Brick facade of the hall with event flags",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-9.webp",
        alt: "Ekran z filmem w sali konferencyjnej",
        altEn: "Screen showing a film in a conference room",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-10.webp",
        alt: "Barista przygotowuje kawę przy ekspresie",
        altEn: "Barista preparing coffee at the espresso machine",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-11.webp",
        alt: "Bufet z przekąskami na długim stole",
        altEn: "Buffet of snacks on a long table",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-12.webp",
        alt: "Stół z ciastami i deserami",
        altEn: "Table with cakes and desserts",
      },
      {
        src: "/images/realizacje/dzien-otwarty-hali-radosc/dzien-otwarty-hali-radosc-13.webp",
        alt: "Goście rozmawiają w sali konferencyjnej",
        altEn: "Guests talking in a conference room",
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
    summary: "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
    fullDescription: "Międzynarodowe wydarzenie konferencyjne poświęcone tematyce odbudowy Ukrainy. Przestrzeń do wymiany doświadczeń, merytorycznych dyskusji, nawiązywania kontaktów i budowania współpracy.",
    format: "Konferencja międzynarodowa",
    zones: ["Sala koncertowa", "Foyer", "Sale konferencyjne", "Kawiarnia"],
    image: {
      src: "/images/realizacje/ukraine-recovery/ukraine-recovery-00.webp",
      alt: "Uczestnicy konferencji przy stole warsztatowym",
      altEn: "Conference participants around a workshop table",
    },
    gallery: [
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-00.webp",
        alt: "Uczestnicy konferencji przy stole warsztatowym",
        altEn: "Conference participants around a workshop table",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-1.webp",
        alt: "Nakryty stół i kwiaty w foyer",
        altEn: "Set table and flowers in the foyer",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-2.webp",
        alt: "Pusta sala konferencyjna z roll-upem",
        altEn: "Empty conference room with a roll-up banner",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-3.webp",
        alt: "Bufet z jedzeniem na stole",
        altEn: "Food buffet on a table",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-4.webp",
        alt: "Stanowisko kawowe z ekspresem i termosami",
        altEn: "Coffee station with espresso machine and flasks",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-5.webp",
        alt: "Sala przygotowana z fioletowym oświetleniem",
        altEn: "Hall set up with purple lighting",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-6.webp",
        alt: "Obsługa przy barze podczas konferencji",
        altEn: "Staff at the bar during the conference",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-7.webp",
        alt: "Rejestracja uczestników przy wejściu",
        altEn: "Participant registration at the entrance",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-8.webp",
        alt: "Stoisko informacyjne z materiałami",
        altEn: "Information stand with materials",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-9.webp",
        alt: "Bufet z przekąskami i napojami",
        altEn: "Buffet with snacks and drinks",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-10.webp",
        alt: "Napoje i ekspres na barze",
        altEn: "Drinks and espresso machine on the bar",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-11.webp",
        alt: "Uczestnicy rozmawiają przy stole",
        altEn: "Participants talking at a table",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-12.webp",
        alt: "Goście rozmawiają w foyer",
        altEn: "Guests talking in the foyer",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-13.webp",
        alt: "Uczestnicy przed budynkiem hali",
        altEn: "Participants outside the hall building",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-14.webp",
        alt: "Goście przed wejściem do hali",
        altEn: "Guests outside the hall entrance",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-15.webp",
        alt: "Panel dyskusyjny na scenie",
        altEn: "Panel discussion on stage",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-16.webp",
        alt: "Publiczność podczas konferencji",
        altEn: "Audience during the conference",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-17.webp",
        alt: "Panel i ekran z logo partnerów",
        altEn: "Panel and screen with partner logos",
      },
      {
        src: "/images/realizacje/ukraine-recovery/ukraine-recovery-18.webp",
        alt: "Uczestnicy przy stole z notatkami",
        altEn: "Participants at a table with notes",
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
    summary: "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
    fullDescription: "Kameralne przyjęcie okolicznościowe w przytulnej aranżacji. Naturalne światło, indywidualnie przygotowana dekoracja i swobodna atmosfera stworzyły wyjątkowe miejsce do wspólnego świętowania.",
    format: "Przyjęcie okolicznościowe",
    zones: ["Foyer", "Kawiarnia"],
    image: {
      src: "/images/realizacje/baby-shower/baby-shower-00.webp",
      alt: "Foyer przygotowane na baby shower",
      altEn: "Foyer set up for a baby shower",
    },
    gallery: [
      {
        src: "/images/realizacje/baby-shower/baby-shower-00.webp",
        alt: "Foyer przygotowane na baby shower",
        altEn: "Foyer set up for a baby shower",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-1.webp",
        alt: "Stół z napojami i przekąskami",
        altEn: "Table with drinks and snacks",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-2.webp",
        alt: "Bufet z kanapkami i sałatkami",
        altEn: "Buffet with sandwiches and salads",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-3.webp",
        alt: "Nakryte stoły z kolorowymi serwetkami",
        altEn: "Set tables with colourful napkins",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-4.webp",
        alt: "Stół z dzbankami napojów i kwiatami",
        altEn: "Table with drink jugs and flowers",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-5.webp",
        alt: "Dekoracje stołu i girlanda na ścianie",
        altEn: "Table decorations and a garland on the wall",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-6.webp",
        alt: "Tort i kompozycja kwiatowa na paterze",
        altEn: "Cake and floral arrangement on a stand",
      },
      {
        src: "/images/realizacje/baby-shower/baby-shower-8.webp",
        alt: "Długie stoły w udekorowanym foyer",
        altEn: "Long tables in the decorated foyer",
      },
    ],
    published: true,
    inquiryEventType: "gala",
  },
  {
    id: "brunch-w-foyer",
    title: "Brunch w foyer",
    categories: ["bankiety", "okolicznosciowe"],
    categoryLabel: categoryLabel(["bankiety", "okolicznosciowe"]),
    summary: "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
    fullDescription: "Spotkanie przy wspólnym stole w przestronnym, pełnym naturalnego światła wnętrzu. Swobodna aranżacja przestrzeni sprzyjała rozmowom, integracji i wspólnemu spędzaniu czasu.",
    format: "Spotkanie brunchowe",
    zones: ["Foyer", "Kawiarnia"],
    image: {
      src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-00.webp",
      alt: "Goście przy okrągłych stołach podczas brunchu",
      altEn: "Guests at round tables during a brunch",
    },
    gallery: [
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-00.webp",
        alt: "Goście przy okrągłych stołach podczas brunchu",
        altEn: "Guests at round tables during a brunch",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-1.webp",
        alt: "Stół z dzbankiem, filiżanką i notatnikiem",
        altEn: "Table with a jug, cup, and notebook",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-2.webp",
        alt: "Nakryty stół i ekran z napisem festiwalu",
        altEn: "Set table and screen with festival text",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-3.webp",
        alt: "Pusty stół w sali przed spotkaniem",
        altEn: "Empty table in the room before the gathering",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-4.webp",
        alt: "Bufet z kanapkami, sokami i kawą",
        altEn: "Buffet with sandwiches, juices, and coffee",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-5.webp",
        alt: "Stół z pieczywem, wędlinami i kwiatami",
        altEn: "Table with bread, cold cuts, and flowers",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-6.webp",
        alt: "Pizze na drewnianych deskach",
        altEn: "Pizzas on wooden boards",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-7.webp",
        alt: "Choinka i prezenty przy ścianie",
        altEn: "Christmas tree and gifts by the wall",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-8.webp",
        alt: "Barista przygotowuje kawę",
        altEn: "Barista preparing coffee",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-9.webp",
        alt: "Goście przy bufecie brunchowym",
        altEn: "Guests at the brunch buffet",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-10.webp",
        alt: "Uczestnicy brunchu przy okrągłym stole",
        altEn: "Brunch guests around a round table",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-11.webp",
        alt: "Trzy osoby rozmawiają przy ścianie",
        altEn: "Three people talking by the wall",
      },
      {
        src: "/images/realizacje/brunch-w-foyer/brunch-w-foyer-13.webp",
        alt: "Goście słuchają wystąpienia przy stołach",
        altEn: "Guests listening to a talk at tables",
      },
    ],
    published: true,
    inquiryEventType: "gala",
  },
  {
    id: "konferencja-psychologiczna",
    title: "Konferencja psychologiczna o zdrowiu psychicznym dzieci",
    categories: ["konferencje"],
    categoryLabel: categoryLabel(["konferencje"]),
    summary: "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
    fullDescription: "Wydarzenie edukacyjne poświęcone zdrowiu psychicznemu dzieci. Przestrzeń do poszerzania wiedzy, wymiany doświadczeń i podejmowania ważnych tematów związanych z dobrostanem najmłodszych.",
    format: "Konferencja edukacyjna",
    zones: ["Sala koncertowa", "Foyer", "Kawiarnia"],
    image: {
      src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-00.webp",
      alt: "Publiczność przed sceną konferencji psychologicznej",
      altEn: "Audience facing the stage at a psychology conference",
    },
    gallery: [
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-00.webp",
        alt: "Publiczność przed sceną konferencji psychologicznej",
        altEn: "Audience facing the stage at a psychology conference",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-1.webp",
        alt: "Roll-up z programem przy stoliku",
        altEn: "Roll-up banner with the programme beside a table",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-2.webp",
        alt: "Wejście do Hali Radość z roll-upem",
        altEn: "Entrance to Hala Radość with a roll-up banner",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-3.webp",
        alt: "Materiały konferencyjne na stole",
        altEn: "Conference materials on a table",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-4.webp",
        alt: "Neon Radość i ekran w foyer",
        altEn: "Radość neon sign and a screen in the foyer",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-5.webp",
        alt: "Bufet i prelegentka przy barze",
        altEn: "Buffet and a speaker by the bar",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-6.webp",
        alt: "Uczestniczki rozmawiają przy stoliku",
        altEn: "Participants talking at a table",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-7.webp",
        alt: "Rejestracja gości w foyer",
        altEn: "Guest registration in the foyer",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-8.webp",
        alt: "Bufet z ciastami i uczestnikami",
        altEn: "Buffet with cakes and participants",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-9.webp",
        alt: "Goście przy stole w foyer",
        altEn: "Guests at a table in the foyer",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-10.webp",
        alt: "Prelegentka na scenie przed ekranem",
        altEn: "Speaker on stage in front of a screen",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-11.webp",
        alt: "Uczestniczki rozmowy przy stoliku",
        altEn: "Participants talking at a table",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-13.webp",
        alt: "Prelegentka przy ekranie z tytułem konferencji",
        altEn: "Speaker beside a screen with the conference title",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-14.webp",
        alt: "Widownia słucha wystąpienia",
        altEn: "Audience listening to a talk",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-15.webp",
        alt: "Publiczność w sali koncertowej",
        altEn: "Audience seated in the concert hall",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-16.webp",
        alt: "Sala pełna uczestników konferencji",
        altEn: "Hall filled with conference participants",
      },
      {
        src: "/images/realizacje/konferencja-psychologiczna/konferencja-psychologiczna-17.webp",
        alt: "Prelegentka na scenie z mikrofonem",
        altEn: "Speaker on stage with a microphone",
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
    summary: "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
    fullDescription: "Spotkania z muzyką na żywo w intymnej atmosferze. Elastyczna aranżacja sali, odpowiednio dobrane oświetlenie i profesjonalne nagłośnienie pozwalają stworzyć przestrzeń sprzyjającą bliskiej relacji artystów z publicznością.",
    format: "Koncert kameralny",
    zones: ["Sala koncertowa"],
    image: {
      src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-00.webp",
      alt: "Wiolonczelistka gra podczas kameralnego koncertu",
      altEn: "Cellist playing during a chamber concert",
    },
    gallery: [
      {
        src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-00.webp",
        alt: "Wiolonczelistka gra podczas kameralnego koncertu",
        altEn: "Cellist playing during a chamber concert",
      },
      {
        src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-1.webp",
        alt: "Dłonie muzyka nad nutami",
        altEn: "Musician's hands above sheet music",
      },
      {
        src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-3.webp",
        alt: "Skrzypaczka i wiolonczelistka na scenie",
        altEn: "Violinist and cellist on stage",
      },
      {
        src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-4.webp",
        alt: "Gitarzysta siedzi na dywanie na scenie",
        altEn: "Guitarist seated on a rug on stage",
      },
      {
        src: "/images/realizacje/kameralne-koncerty/kameralne-koncerty-5.webp",
        alt: "Muzyk z gitarą na środku sceny",
        altEn: "Musician with a guitar in the centre of the stage",
      },
    ],
    published: true,
    inquiryEventType: "koncert",
  },
  {
    id: "koncerty-chorale",
    title: "Koncerty chóralne",
    categories: ["koncerty", "kultura"],
    categoryLabel: categoryLabel(["koncerty", "kultura"]),
    summary: "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
    fullDescription: "Wyjątkowe wydarzenia muzyczne, podczas których na scenie Hali Radość wystąpił 20-osobowy chór wraz z zespołem muzycznym. Profesjonalne nagłośnienie, oświetlenie sceniczne oraz przestronna scena umożliwiły realizację rozbudowanego projektu wokalno-instrumentalnego w industrialnym wnętrzu.",
    format: "Koncert chóralny",
    zones: ["Sala koncertowa", "Foyer"],
    image: {
      src: "/images/realizacje/koncerty-chorale/koncerty-chorale-00.webp",
      alt: "Chór i dyrygentka na scenie",
      altEn: "Choir and conductor on stage",
    },
    gallery: [
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-00.webp",
        alt: "Chór i dyrygentka na scenie",
        altEn: "Choir and conductor on stage",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-1.webp",
        alt: "Wokalistki śpiewają do mikrofonów",
        altEn: "Singers performing into microphones",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-5.webp",
        alt: "Gitarzysta gra obok chóru",
        altEn: "Guitarist playing beside the choir",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-6.webp",
        alt: "Solistka śpiewa przed chórem i zespołem",
        altEn: "Soloist singing in front of the choir and band",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-8.webp",
        alt: "Wokalistka z chórem w tle",
        altEn: "Singer with the choir in the background",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-9.webp",
        alt: "Wokalistka i muzycy na scenie",
        altEn: "Singer and musicians on stage",
      },
      {
        src: "/images/realizacje/koncerty-chorale/koncerty-chorale-11.webp",
        alt: "Chór i dyrygentka podczas koncertu",
        altEn: "Choir and conductor during the concert",
      },
    ],
    published: true,
    inquiryEventType: "koncert",
  },
  {
    id: "kreatywne-warsztaty-swiateczne",
    title: "Kreatywne warsztaty świąteczne",
    categories: ["warsztaty"],
    categoryLabel: categoryLabel(["warsztaty"]),
    summary:
      "Spotkanie dla kobiet łączące kreatywne warsztaty, świąteczną atmosferę i czas na wspólne rozmowy. Przestrzeń sprzyjająca twórczej pracy, integracji i chwili odpoczynku od codzienności.",
    fullDescription:
      "Spotkanie dla kobiet łączące kreatywne warsztaty, świąteczną atmosferę i czas na wspólne rozmowy. Przestrzeń sprzyjająca twórczej pracy, integracji i chwili odpoczynku od codzienności.",
    format: "Warsztaty",
    zones: ["Foyer", "Kawiarnia"],
    image: {
      src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-00.webp",
      alt: "Uczestnicy przy stole podczas warsztatów",
      altEn: "Participants at a table during a workshop",
    },
    gallery: [
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-00.webp",
        alt: "Uczestnicy przy stole podczas warsztatów",
        altEn: "Participants at a table during a workshop",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-1.webp",
        alt: "Dwie osoby dekorują pierniki przy stole",
        altEn: "Two people decorating gingerbread at a table",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-3.webp",
        alt: "Uczestniczki ozdabiają pierniki",
        altEn: "Participants decorating gingerbread",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-4.webp",
        alt: "Stół z piernikami i przyborami",
        altEn: "Table with gingerbread and decorating tools",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-5.webp",
        alt: "Osoba maluje piernik lukrem",
        altEn: "Person icing a gingerbread cookie",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-6.webp",
        alt: "Dłonie dekorujące pierniki na stole",
        altEn: "Hands decorating gingerbread on a table",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-7.webp",
        alt: "Trzy osoby rozmawiają przy warsztatach",
        altEn: "Three people talking at the workshop",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-8.webp",
        alt: "Uczestnicy przy stole z piernikami",
        altEn: "Participants at a table with gingerbread",
      },
      {
        src: "/images/realizacje/kreatywne-warsztaty-swiateczne/kreatywne-warsztaty-swiateczne-9.webp",
        alt: "Udekorowane pierniki i świece na stole",
        altEn: "Decorated gingerbread and candles on a table",
      },
    ],
    published: true,
    inquiryEventType: "szkolenie",
  },
];
