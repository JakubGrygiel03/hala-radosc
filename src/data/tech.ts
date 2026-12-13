export type TechItem = {
  id: string;
  title: string;
  description: string;
};

export const techItems: TechItem[] = [
  {
    id: "audio",
    title: "Nagłośnienie i akustyka",
    description:
      "System nagłośnienia koncertowo-konferencyjnego, mikrofony bezprzewodowe, obsługa realizatora na życzenie.",
  },
  {
    id: "lights",
    title: "Oświetlenie sceniczne i architektoniczne",
    description:
      "Możliwość zbudowania klimatu konferencyjnego lub koncertowego — sprawdzone co tydzień na żywo.",
  },
  {
    id: "media",
    title: "Multimedia i streaming",
    description:
      "Ekran / projekcja, możliwość profesjonalnej realizacji wideo i transmisji online (eventy hybrydowe).",
  },
  {
    id: "logistics",
    title: "Komfort i logistyka",
    description:
      "Szybkie Wi-Fi, strefa kawiarniana, dostępność dla osób z niepełnosprawnościami (parter), łatwy rozładunek sprzętu.",
  },
];

export const techSpecSections = [
  {
    id: "scena",
    title: "Scena",
    items: [
      "Stała scena koncertowo-konferencyjna",
      "Elastyczna aranżacja pod format wydarzenia",
      "Pełne zaplecze pod produkcję sceniczną",
    ],
  },
  {
    id: "audio",
    title: "Audio",
    items: [
      "Nagłośnienie koncertowo-konferencyjne",
      "Mikrofony bezprzewodowe",
      "Obsługa realizatora na życzenie",
    ],
  },
  {
    id: "swiatlo",
    title: "Światło",
    items: [
      "Oświetlenie sceniczne",
      "Oświetlenie architektoniczne hali",
      "Klimat konferencyjny lub koncertowy",
    ],
  },
  {
    id: "multimedia",
    title: "Multimedia / Streaming",
    items: [
      "Ekran / projekcja",
      "Możliwość realizacji wideo",
      "Transmisja online / eventy hybrydowe",
    ],
  },
  {
    id: "zaplecze",
    title: "Zaplecze i logistyka",
    items: [
      "Szybkie Wi-Fi",
      "Strefa kawiarniana",
      "Dostępność z poziomu parteru",
      "Łatwy rozładunek sprzętu",
      "Sale boczne / garderoby (w zależności od układu)",
    ],
  },
] as const;

/** Metryki obiektu — używane poza Hero (np. stopka print / karta obiektu) */
export const venueMetrics = [
  {
    value: "~800 m²",
    label: "Łączna powierzchnia obiektu",
  },
  {
    value: "4 strefy",
    label: "Sala główna, konferencyjne, foyer, kawiarnia",
  },
  {
    value: "AV & Scena",
    label: "Gotowe nagłośnienie i oświetlenie na miejscu",
  },
  {
    value: "8–15 min",
    label: "Pieszo z SKM Stocznia / Gdańsk Główny",
  },
] as const;
