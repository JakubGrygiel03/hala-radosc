export type NavKey =
  | "about"
  | "spaces"
  | "events"
  | "venueHire"
  | "location"
  | "contact";

export const navigation: Array<{
  href: string;
  key: NavKey;
  match: string;
}> = [
  { href: "/o-nas", key: "about", match: "/o-nas" },
  { href: "/przestrzenie", key: "spaces", match: "/przestrzenie" },
  { href: "/realizacje", key: "events", match: "/realizacje" },
  { href: "/#konfigurator", key: "venueHire", match: "/#konfigurator" },
  { href: "/#dojazd", key: "location", match: "/#dojazd" },
  { href: "/kontakt", key: "contact", match: "/kontakt" },
];

export const heroContent = {
  badge: "Stocznia Cesarska · Gdańsk",
  title: "Industrialna przestrzeń eventowa w sercu Gdańskiej Stoczni.",
  subtitle:
    "Historyczna wręgownia (~800 m²) z zapleczem scenicznym, konferencyjnym i kawiarnianym — na koncerty, konferencje, gale i eventy z energią.",
  primaryCta: { label: "Zapytaj o termin i wycenę", href: "/#konfigurator" },
  secondaryCta: { label: "Poznaj przestrzenie", href: "/#przestrzenie" },
};

export const eventFormats = [
  {
    id: "konferencje",
    title: "Konferencje i kongresy",
    description:
      "Scena, nagłośnienie, multimedia, foyer na rejestrację i mniejsze sale na ścieżki tematyczne.",
  },
  {
    id: "koncerty",
    title: "Koncerty i wydarzenia artystyczne",
    description:
      "Świetny klimat ceglanych murów, gotowa scena, oświetlenie i akustyka sprawdzona co tydzień na żywo.",
  },
  {
    id: "szkolenia",
    title: "Szkolenia, warsztaty i eventy firmowe",
    description:
      "Od kameralnych warsztatów zespołowych po spotkania all-hands i integracje z kawą speciality.",
  },
  {
    id: "wystawy",
    title: "Wystawy, debaty i inicjatywy społeczne",
    description:
      "Otwarta przestrzeń wpisana w kulturalną mapę Młodego Miasta i Stoczni Cesarskiej.",
  },
] as const;

export const hostContent = {
  title: "Od zabytkowej wręgowni po tętniącą życiem Halę Radość.",
  body: "Hala Radość to jeden z unikalnych poprzemysłowych budynków Stoczni Cesarskiej, któremu daliśmy nowe życie. Wynajmując Halę Radość na swoje wydarzenie, zyskujesz nie tylko wyjątkową architekturę i życzliwą obsługę, ale też wspierasz rozwój otwartej przestrzeni społeczno-kulturalnej w Gdańsku.",
};

export const locationContent = {
  title: "Dojazd — Stocznia Cesarska",
  lead: "Hala Radość, Stocznia Cesarska, Gdańsk",
  drivers:
    "Wejście na teren Stoczni Cesarskiej od strony ul. Dokowej 1 / ul. Odlewników (w pobliżu ul. Ks. Jerzego Popiełuszki i ECS). Bezpośrednie wejście z poziomu ulicy — cały obiekt na parterze bez barier, z przystosowaną toaletą. Podjazd autem lub busem zarówno pod główne wejście do Foyer, jak i pod boczne wejście techniczne / ewakuacyjne prosto na Salę Główną.",
  transit:
    "Ok. 8–10 min pieszo z przystanku SKM Gdańsk Stocznia oraz ok. 15 min z dworca Gdańsk Główny; blisko przystanków tramwajowych (Brama Oliwska / Jana z Kolna).",
  parking:
    "Parkingi na terenie Stoczni Cesarskiej i w okolicach ECS — szczegóły chętnie podpowiemy przy rezerwacji.",
};

export const siteMeta = {
  siteName: "Hala Radość",
  defaultTitle:
    "Hala Radość — industrialna przestrzeń eventowa | Stocznia Cesarska, Gdańsk",
  defaultDescription:
    "Hala Radość w Stoczni Cesarskiej w Gdańsku — ~800 m² na konferencje, koncerty, gale i wydarzenia. Zapytaj o termin i wycenę.",
  locale: "pl_PL",
  keywords: [
    "wynajem sali Gdańsk Stocznia",
    "hala eventowa Gdańsk",
    "sala konferencyjna Stocznia Cesarska",
    "Hala Radość",
    "sala koncertowa Gdańsk",
  ],
};