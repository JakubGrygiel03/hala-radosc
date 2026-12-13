import type { SpaceId } from "./spaces";

export type InquiryEventType =
  | "konferencja"
  | "koncert"
  | "szkolenie"
  | "gala"
  | "wystawa";

export type GuestRange = "do-50" | "50-150" | "150-300" | "300-plus";

export type ExtraNeed =
  | "naglosnienie"
  | "obsluga"
  | "streaming"
  | "catering";

export type InquiryFormData = {
  eventType: InquiryEventType | null;
  guestRange: GuestRange | null;
  spaces: SpaceId[];
  extras: ExtraNeed[];
  preferredDate: string;
  flexibleDate: boolean;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  notes: string;
  consent: boolean;
};

export const eventTypeOptions: Array<{
  id: InquiryEventType;
  label: string;
  description: string;
}> = [
  {
    id: "konferencja",
    label: "Konferencja / Kongres",
    description: "Scena, multimedia, foyer na rejestrację",
  },
  {
    id: "koncert",
    label: "Koncert / Widowisko",
    description: "Scena, światło, akustyka na żywo",
  },
  {
    id: "szkolenie",
    label: "Szkolenie / Warsztat",
    description: "Sale boczne, kawa, kameralny klimat",
  },
  {
    id: "gala",
    label: "Gala / Bankiet",
    description: "Układ stołów, kawiarnia, atmosfera",
  },
  {
    id: "wystawa",
    label: "Wystawa / Inne",
    description: "Foyer, Expo, formaty otwarte",
  },
];

export const guestRangeOptions: Array<{ id: GuestRange; label: string }> = [
  { id: "do-50", label: "do 50" },
  { id: "50-150", label: "50–150" },
  { id: "150-300", label: "150–300" },
  { id: "300-plus", label: "300+" },
];

export const spaceNeedOptions: Array<{ id: SpaceId; label: string }> = [
  { id: "sala-glowna", label: "Sala Główna" },
  { id: "sale-konferencyjne", label: "Sale Konferencyjne" },
  { id: "foyer", label: "Foyer / Strefa Expo" },
  { id: "kawiarnia", label: "Kawiarnia / Przerwa kawowa" },
];

export const extraNeedOptions: Array<{ id: ExtraNeed; label: string }> = [
  { id: "naglosnienie", label: "Nagłośnienie i oświetlenie" },
  { id: "obsluga", label: "Obsługa techniczna / realizator" },
  { id: "streaming", label: "Transmisja online / streaming" },
  { id: "catering", label: "Wsparcie cateringowe" },
];

export const emptyInquiry: InquiryFormData = {
  eventType: null,
  guestRange: null,
  spaces: [],
  extras: [],
  preferredDate: "",
  flexibleDate: false,
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  notes: "",
  consent: false,
};

export function labelEventType(type: InquiryEventType | null) {
  return eventTypeOptions.find((o) => o.id === type)?.label ?? "—";
}

export function labelGuestRange(range: GuestRange | null) {
  return guestRangeOptions.find((o) => o.id === range)?.label ?? "—";
}

export function buildBriefText(data: InquiryFormData): string {
  const spaces =
    data.spaces.length > 0
      ? data.spaces
          .map((id) => spaceNeedOptions.find((s) => s.id === id)?.label ?? id)
          .join(", ")
      : "nie wskazano";
  const extras =
    data.extras.length > 0
      ? data.extras
          .map((id) => extraNeedOptions.find((s) => s.id === id)?.label ?? id)
          .join(", ")
      : "brak";
  const date = data.flexibleDate
    ? "termin elastyczny"
    : data.preferredDate || "nie wskazano";

  return [
    "Zapytanie o wynajem — Hala Radość (Hala 40A)",
    "============================================",
    `Typ wydarzenia: ${labelEventType(data.eventType)}`,
    `Liczba gości: ${labelGuestRange(data.guestRange)}`,
    `Wybrane strefy: ${spaces}`,
    `Dodatkowe potrzeby: ${extras}`,
    `Preferowany termin: ${date}`,
    "",
    `Imię i nazwisko: ${data.fullName || "—"}`,
    `Firma / organizacja: ${data.organization || "—"}`,
    `E-mail: ${data.email || "—"}`,
    `Telefon: ${data.phone || "—"}`,
    `Uwagi: ${data.notes || "—"}`,
  ].join("\n");
}
