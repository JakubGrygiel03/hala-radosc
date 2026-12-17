// TODO_DHOSTING_V2: podmienić na API PHP + MySQL / content.json na dhosting.pl

import { buildBriefText, type InquiryFormData } from "@/data/inquiry";
import { buildDefaultCmsDocument } from "@/lib/cms-defaults";
import type {
  CmsDocument,
  CmsInquiry,
  CmsInquiryStatus,
} from "@/lib/cms-types";

export const DRAFT_KEY = "hala-cms-draft";
export const PUBLISHED_KEY = "hala-cms-published";
export const INQUIRIES_KEY = "hala-cms-inquiries";
export const STORAGE_EVENT = "hala-cms-storage";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function emitStorageEvent(detail: string): void {
  if (!canUseStorage()) return;
  try {
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail }));
  } catch {
    /* ignore */
  }
}

function readJson<T>(key: string): T | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    emitStorageEvent(key);
  } catch {
    /* ignore quota */
  }
}

export function loadDraft(): CmsDocument | null {
  return readJson<CmsDocument>(DRAFT_KEY);
}

export function saveDraft(doc: CmsDocument): void {
  writeJson(DRAFT_KEY, { ...doc, updatedAt: new Date().toISOString() });
}

export function loadPublished(): CmsDocument | null {
  return readJson<CmsDocument>(PUBLISHED_KEY);
}

export function publishDocument(doc: CmsDocument): void {
  const next = { ...doc, updatedAt: new Date().toISOString() };
  writeJson(PUBLISHED_KEY, next);
  writeJson(DRAFT_KEY, next);
}

export function clearAllCmsContent(): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(DRAFT_KEY);
    window.localStorage.removeItem(PUBLISHED_KEY);
    emitStorageEvent("clear");
  } catch {
    /* ignore */
  }
}

export function exportJson(doc: CmsDocument): string {
  return JSON.stringify(doc, null, 2);
}

export function importJson(raw: string): CmsDocument {
  const parsed = JSON.parse(raw) as CmsDocument;
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.spaces)) {
    throw new Error("Nieprawidłowy plik JSON CMS");
  }
  return parsed;
}

export function loadInquiries(): CmsInquiry[] {
  return readJson<CmsInquiry[]>(INQUIRIES_KEY) ?? [];
}

export function saveInquiries(list: CmsInquiry[]): void {
  writeJson(INQUIRIES_KEY, list);
}

export function addInquiry(
  inquiry: Omit<CmsInquiry, "id" | "createdAt" | "status"> &
    Partial<Pick<CmsInquiry, "status" | "id" | "createdAt">>,
): CmsInquiry {
  const list = loadInquiries();
  const year = new Date().getFullYear();
  const seq = String(list.length + 1).padStart(3, "0");
  const entry: CmsInquiry = {
    id: inquiry.id ?? `HR-${year}-${seq}`,
    createdAt: inquiry.createdAt ?? new Date().toISOString(),
    status: inquiry.status ?? "new",
    eventType: inquiry.eventType,
    guestRange: inquiry.guestRange,
    spaces: inquiry.spaces,
    extras: inquiry.extras,
    preferredDate: inquiry.preferredDate,
    flexibleDate: inquiry.flexibleDate,
    preferredHours: inquiry.preferredHours,
    flexibleHours: inquiry.flexibleHours,
    siteVisitRequested: inquiry.siteVisitRequested,
    fullName: inquiry.fullName,
    organization: inquiry.organization,
    email: inquiry.email,
    phone: inquiry.phone,
    notes: inquiry.notes,
    briefText: inquiry.briefText,
    locale: inquiry.locale,
  };
  saveInquiries([entry, ...list]);
  return entry;
}

export function updateInquiryStatus(
  id: string,
  status: CmsInquiryStatus,
): void {
  const list = loadInquiries().map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  saveInquiries(list);
}

export function addInquiryFromForm(
  data: InquiryFormData,
  locale: "pl" | "en" = "pl",
): CmsInquiry {
  return addInquiry({
    ...data,
    briefText: buildBriefText(data, locale),
    locale,
    status: "new",
  });
}

function demoInquiries(): CmsInquiry[] {
  const base: Array<Omit<CmsInquiry, "briefText"> & { briefText?: string }> = [
    {
      id: "HR-2026-001",
      createdAt: "2026-03-12T09:15:00.000Z",
      status: "new",
      eventType: "konferencja",
      guestRange: "150-300",
      spaces: ["sala-glowna", "foyer", "kawiarnia"],
      extras: ["naglosnienie", "obsluga"],
      preferredDate: "2026-05-20",
      flexibleDate: false,
      preferredHours: "09:00–18:00",
      flexibleHours: false,
      siteVisitRequested: true,
      fullName: "Anna Kowalska",
      organization: "Nordic Tech Summit",
      email: "anna.kowalska@nordictech.pl",
      phone: "+48 501 234 567",
      notes: "Potrzebujemy rejestracji w foyer i przerwy kawowej dla 200 osób.",
      locale: "pl",
    },
    {
      id: "HR-2026-002",
      createdAt: "2026-03-10T14:40:00.000Z",
      status: "quoting",
      eventType: "koncert",
      guestRange: "150-300",
      spaces: ["sala-glowna", "foyer"],
      extras: ["naglosnienie", "streaming"],
      preferredDate: "2026-06-07",
      flexibleDate: true,
      preferredHours: "",
      flexibleHours: true,
      siteVisitRequested: false,
      fullName: "Marek Wiśniewski",
      organization: "Fundacja Dźwięk",
      email: "marek@fundacjadzwiek.pl",
      phone: "+48 602 111 222",
      notes: "Koncert akustyczny, własna ekipa świateł mile widziana.",
      locale: "pl",
    },
    {
      id: "HR-2026-003",
      createdAt: "2026-03-08T11:05:00.000Z",
      status: "site-visit",
      eventType: "szkolenie",
      guestRange: "50-150",
      spaces: ["sale-konferencyjne", "kawiarnia"],
      extras: ["catering"],
      preferredDate: "2026-04-15",
      flexibleDate: false,
      preferredHours: "10:00–16:00",
      flexibleHours: false,
      siteVisitRequested: true,
      fullName: "Joanna Nowak",
      organization: "HR Circle Gdańsk",
      email: "joanna.nowak@hrcircle.pl",
      phone: "+48 793 444 555",
      notes: "Warsztaty dla 60 osób, stoły w układzie U.",
      locale: "pl",
    },
    {
      id: "HR-2026-004",
      createdAt: "2026-03-05T16:20:00.000Z",
      status: "done",
      eventType: "gala",
      guestRange: "150-300",
      spaces: ["sala-glowna", "foyer", "kawiarnia"],
      extras: ["naglosnienie", "catering", "obsluga"],
      preferredDate: "2026-09-12",
      flexibleDate: false,
      preferredHours: "17:00–23:00",
      flexibleHours: false,
      siteVisitRequested: false,
      fullName: "Piotr Zieliński",
      organization: "Stocznia Partners",
      email: "p.zielinski@stoczniapartners.pl",
      phone: "+48 512 888 999",
      notes: "Gala partnerska z cateringiem zewnętrznym.",
      locale: "pl",
    },
    {
      id: "HR-2026-005",
      createdAt: "2026-03-01T08:50:00.000Z",
      status: "new",
      eventType: "wystawa",
      guestRange: "50-150",
      spaces: ["foyer"],
      extras: [],
      preferredDate: "2026-07-01",
      flexibleDate: true,
      preferredHours: "",
      flexibleHours: true,
      siteVisitRequested: false,
      fullName: "Ewa Kamińska",
      organization: "Galeria Młode Miasto",
      email: "ewa@galeriamlodemiasto.pl",
      phone: "+48 600 333 111",
      notes: "Wystawa fotografii na 2 tygodnie — czy foyer jest dostępne?",
      locale: "pl",
    },
  ];

  return base.map((item) => {
    const form: InquiryFormData = {
      eventType: item.eventType,
      guestRange: item.guestRange,
      spaces: item.spaces,
      extras: item.extras,
      preferredDate: item.preferredDate,
      flexibleDate: item.flexibleDate,
      preferredHours: item.preferredHours,
      flexibleHours: item.flexibleHours,
      siteVisitRequested: item.siteVisitRequested,
      fullName: item.fullName,
      organization: item.organization,
      email: item.email,
      phone: item.phone,
      notes: item.notes,
      consent: true,
    };
    return {
      ...item,
      briefText: buildBriefText(form, "pl"),
    };
  });
}

export function seedDemoInquiriesIfEmpty(): CmsInquiry[] {
  const existing = loadInquiries();
  if (existing.length > 0) return existing;
  const seeded = demoInquiries();
  saveInquiries(seeded);
  return seeded;
}

export function getWorkingDocument(): CmsDocument {
  return loadDraft() ?? loadPublished() ?? buildDefaultCmsDocument();
}
