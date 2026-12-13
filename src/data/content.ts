import { contact } from "./contact";

export const navigation = [
  { href: "/przestrzenie", label: "Przestrzenie", match: "/przestrzenie" },
  { href: "/realizacje", label: "Realizacje", match: "/realizacje" },
  {
    href: "/przestrzenie#specyfikacja",
    label: "Specyfikacja",
    match: "/przestrzenie",
  },
  { href: "/#dojazd", label: "Dojazd i FAQ", match: "/#dojazd" },
] as const;

export const heroContent = {
  badge: "Stocznia Cesarska · Hala 40A · Gdańsk",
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
  body: "Hala 40A to jeden z unikalnych poprzemysłowych budynków Stoczni Cesarskiej, któremu daliśmy nowe życie. Gospodarzem obiektu jest Kościół Radość — współczesna gdańska wspólnota, która od lat angażuje się w życie miasta, kulturę i budowanie relacji. Wynajmując Halę Radość na swoje wydarzenie, zyskujesz nie tylko wyjątkową architekturę i życzliwą obsługę, ale też wspierasz rozwój otwartej przestrzeni społeczno-kulturalnej w Gdańsku.",
};

export const locationContent = {
  title: "Dojazd — Stocznia Cesarska",
  lead: `${contact.hallCode}, ${contact.address.district}, ${contact.address.city}`,
  drivers:
    "Wejście na teren Stoczni Cesarskiej od strony ul. Dokowej 1 / ul. Odlewników (w pobliżu ul. Ks. Jerzego Popiełuszki i ECS).",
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
    "Hala Radość (Hala 40A) w Stoczni Cesarskiej w Gdańsku — ~800 m² na konferencje, koncerty, gale i wydarzenia. Zapytaj o termin i wycenę.",
  locale: "pl_PL",
  keywords: [
    "wynajem sali Gdańsk Stocznia",
    "hala eventowa Gdańsk",
    "sala konferencyjna Stocznia Cesarska",
    "Hala Radość",
    "Hala 40A",
    "sala koncertowa Gdańsk",
  ],
};
