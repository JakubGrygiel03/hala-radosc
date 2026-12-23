import { getMessages, type Locale } from "./i18n";
import type { SpaceId } from "./spaces";
import { isSpaceId } from "./spaces";

export type InquiryEventType =
  | "konferencja"
  | "koncert"
  | "szkolenie"
  | "firmowy"
  | "gala"
  | "wystawa";

export type GuestRange = "do-50" | "50-150" | "150-250" | "250-plus";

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
  preferredHours: string;
  flexibleHours: boolean;
  siteVisitRequested: boolean;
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
    description: "Prelekcje, panele dyskusyjne, spotkania branżowe",
  },
  {
    id: "koncert",
    label: "Koncert / Widowisko",
    description: "Występy muzyczne, spektakle, projekty artystyczne",
  },
  {
    id: "szkolenie",
    label: "Szkolenie / Warsztaty",
    description: "Spotkania edukacyjne, prezentacje, warsztaty kreatywne",
  },
  {
    id: "firmowy",
    label: "Event firmowy / Integracja",
    description: "Spotkania biznesowe, jubileusze, integracje firmowe",
  },
  {
    id: "gala",
    label: "Bankiet / Wydarzenie okolicznościowe",
    description: "Gale, przyjęcia, uroczystości prywatne",
  },
  {
    id: "wystawa",
    label: "Wystawa / Inne wydarzenie",
    description: "Wystawy, inicjatywy kulturalne, niestandardowe projekty",
  },
];

export const guestRangeOptions: Array<{ id: GuestRange; label: string }> = [
  { id: "do-50", label: "do 50" },
  { id: "50-150", label: "51–150" },
  { id: "150-250", label: "151–250" },
  { id: "250-plus", label: "250+" },
];

export const spaceNeedOptions: Array<{ id: SpaceId; label: string }> = [
  { id: "sala-glowna", label: "Sala Koncertowa" },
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
  preferredHours: "",
  flexibleHours: false,
  siteVisitRequested: false,
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  notes: "",
  consent: false,
};

export function labelEventType(
  type: InquiryEventType | null,
  locale: Locale = "pl",
) {
  if (!type) return "—";
  return getMessages(locale).inquiry.eventTypes[type]?.label ?? "—";
}

export function labelGuestRange(
  range: GuestRange | null,
  locale: Locale = "pl",
) {
  if (!range) return "—";
  return getMessages(locale).inquiry.guestRanges[range] ?? "—";
}

export function resolveSpacePrefill(value: string | null): SpaceId | null {
  if (!value) return null;
  return isSpaceId(value) ? value : null;
}

export function buildBriefText(
  data: InquiryFormData,
  locale: Locale = "pl",
): string {
  const m = getMessages(locale).inquiry;
  const c = getMessages(locale).common;

  const spaces =
    data.spaces.length > 0
      ? data.spaces.map((id) => m.spaceOptions[id] ?? id).join(", ")
      : c.notSpecified;
  const extras =
    data.extras.length > 0
      ? data.extras.map((id) => m.extras[id] ?? id).join(", ")
      : c.none;
  const date = data.flexibleDate
    ? m.briefFlexibleDate
    : data.preferredDate || c.notSpecified;
  const hours = data.flexibleHours
    ? m.briefFlexibleHours
    : data.preferredHours || c.notSpecified;

  return [
    m.briefHeader,
    "============================================",
    `${m.briefLabels.type}: ${labelEventType(data.eventType, locale)}`,
    `${m.briefLabels.guests}: ${labelGuestRange(data.guestRange, locale)}`,
    `${m.briefLabels.zones}: ${spaces}`,
    `${m.briefLabels.extras}: ${extras}`,
    `${m.briefLabels.date}: ${date}`,
    `${m.briefLabels.hours}: ${hours}`,
    `${m.briefLabels.siteVisit}: ${data.siteVisitRequested ? c.yes : c.no}`,
    "",
    `${m.briefLabels.contact}: ${data.fullName || "—"}`,
    `${m.fields.organization}: ${data.organization || "—"}`,
    `${m.briefLabels.email}: ${data.email || "—"}`,
    `${m.fields.phone}: ${data.phone || "—"}`,
    `${m.fields.notes}: ${data.notes || "—"}`,
  ].join("\n");
}
