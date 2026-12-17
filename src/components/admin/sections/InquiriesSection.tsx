"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  StatusBadge,
} from "@/components/admin/ui";
import {
  extraNeedOptions,
  labelEventType,
  labelGuestRange,
  spaceNeedOptions,
} from "@/data/inquiry";
import {
  INQUIRIES_KEY,
  seedDemoInquiriesIfEmpty,
  STORAGE_EVENT,
  updateInquiryStatus,
} from "@/lib/cms-storage";
import type { CmsInquiry, CmsInquiryStatus } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

const filters: Array<{ id: "all" | CmsInquiryStatus; label: string }> = [
  { id: "all", label: "Wszystkie" },
  { id: "new", label: "Nowe" },
  { id: "quoting", label: "W trakcie wyceny" },
  { id: "site-visit", label: "Wizja umówiona" },
  { id: "done", label: "Zakończone" },
];

const statusLabel: Record<CmsInquiryStatus, string> = {
  new: "Nowe",
  quoting: "W trakcie wyceny",
  "site-visit": "Wizja umówiona",
  done: "Zakończone",
};

function subscribeInquiries(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === INQUIRIES_KEY) onStoreChange();
  };
  const onCustom = () => onStoreChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onCustom);
  };
}

function readInquiriesJson() {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(INQUIRIES_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function labelSpaceNeed(id: string): string {
  return spaceNeedOptions.find((o) => o.id === id)?.label ?? id;
}

function labelExtraNeed(id: string): string {
  return extraNeedOptions.find((o) => o.id === id)?.label ?? id;
}

export function InquiriesSection() {
  const { setToast } = useAdminDraft();
  useEffect(() => {
    seedDemoInquiriesIfEmpty();
  }, []);
  const inquiriesJson = useSyncExternalStore(
    subscribeInquiries,
    readInquiriesJson,
    () => "[]",
  );
  const items = useMemo(
    () => JSON.parse(inquiriesJson) as CmsInquiry[],
    [inquiriesJson],
  );

  const [filter, setFilter] = useState<"all" | CmsInquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [items, filter, query]);

  const explicitSelected =
    filtered.find((item) => item.id === selectedId) ?? null;
  const selected = explicitSelected ?? filtered[0] ?? null;
  const mobileDetailOpen = selectedId !== null;

  function changeStatus(id: string, status: CmsInquiryStatus) {
    updateInquiryStatus(id, status);
  }

  async function copyBrief(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setToast("Skopiowano brief do schowka");
    } catch {
      setToast("Nie udało się skopiować briefu");
    }
  }

  return (
    <div className="flex flex-col lg:h-full">
      <div className="shrink-0 border-b border-[#E5DFD5] bg-[#FAF8F4] px-4 py-5 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">Zapytania (Briefy)</h1>
        <p className="mt-1 text-sm text-[#5A606B]">
          Skrzynka Mateusza — statusy, kontakt i pełny brief z konfiguratora.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors",
                filter === item.id
                  ? "bg-[#121417] text-white"
                  : "bg-white text-[#5A606B] ring-1 ring-[#E5DFD5]",
              )}
            >
              {item.label}
            </button>
          ))}
          <div className="min-w-[220px] flex-1">
            <AdminInput
              placeholder="Szukaj po nazwisku, firmie, e-mailu…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid lg:min-h-0 lg:flex-1 lg:grid-cols-[40%_60%]">
        <div
          className={cn(
            "border-[#E5DFD5] bg-white lg:overflow-y-auto lg:border-r",
            mobileDetailOpen ? "hidden lg:block" : "block",
          )}
        >
          {filtered.map((item) => {
            const active = (selectedId ?? filtered[0]?.id) === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "block w-full border-b border-[#E5DFD5] px-5 py-4 text-left transition-colors",
                  active ? "bg-[#F5ECE8]" : "hover:bg-[#F3EFE7]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-xs text-[#A0A7B4]">
                    #{item.id}
                  </span>
                  <StatusBadge
                    tone={
                      item.status === "new"
                        ? "brick"
                        : item.status === "quoting"
                          ? "amber"
                          : item.status === "site-visit"
                            ? "green"
                            : "muted"
                    }
                  >
                    {statusLabel[item.status]}
                  </StatusBadge>
                </div>
                <p className="mt-1 font-semibold text-[#121417]">
                  {item.fullName}
                </p>
                <p className="text-sm text-[#5A606B]">
                  {item.organization || "—"} ·{" "}
                  {labelEventType(item.eventType, "pl")}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A0A7B4]">
                  <span className="font-mono-label">
                    {labelGuestRange(item.guestRange, "pl")} ·{" "}
                    {item.flexibleDate
                      ? "elastyczny"
                      : item.preferredDate || "—"}
                  </span>
                  {item.siteVisitRequested ? (
                    <span className="rounded-[2px] border border-[#E5DFD5] bg-[#F3EFE7] px-1.5 py-0.5 text-[10px] font-medium text-[#5A606B]">
                      Wizja lokalna
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className={cn(
            "bg-[#FAF8F4] p-4 sm:p-6 lg:overflow-y-auto",
            mobileDetailOpen ? "block" : "hidden lg:block",
          )}
        >
          {selected ? (
            <div className="space-y-4">
              <div className="flex flex-col gap-3">
                <div>
                  <button
                    type="button"
                    className="mb-2 text-sm font-medium text-[#B55336] lg:hidden"
                    onClick={() => setSelectedId(null)}
                  >
                    ← Lista briefów
                  </button>
                  <p className="font-mono-label text-xs text-[#A0A7B4]">
                    #{selected.id}
                  </p>
                  <h2 className="font-display text-2xl font-semibold">
                    {selected.fullName}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Status zapytania"
                    value={selected.status}
                    onChange={(event) =>
                      changeStatus(
                        selected.id,
                        event.target.value as CmsInquiryStatus,
                      )
                    }
                    className="min-w-[170px] rounded-[2px] border border-[#E5DFD5] bg-white px-3 py-2 text-sm"
                  >
                    {(Object.keys(statusLabel) as CmsInquiryStatus[]).map(
                      (status) => (
                        <option key={status} value={status}>
                          {statusLabel[status]}
                        </option>
                      ),
                    )}
                  </select>
                  <AdminButton
                    variant="primary"
                    onClick={() =>
                      window.open(
                        `mailto:${selected.email}?subject=${encodeURIComponent(`Hala Radość — ${selected.id}`)}`,
                      )
                    }
                  >
                    Odpowiedz mailem
                  </AdminButton>
                  <AdminButton
                    variant="secondary"
                    onClick={() => copyBrief(selected.briefText)}
                  >
                    Kopiuj brief
                  </AdminButton>
                </div>
              </div>

              {selected.siteVisitRequested ? (
                <div className="rounded-[4px] border border-[#E5DFD5] bg-[#F3EFE7] px-4 py-3 text-sm text-[#5A606B]">
                  Klient prosi o bezpłatną wizję lokalną przed rezerwacją.
                </div>
              ) : null}

              <AdminCard>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">Typ</p>
                    <p className="mt-1 font-medium">
                      {labelEventType(selected.eventType, "pl")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">Goście</p>
                    <p className="mt-1 font-medium">
                      {labelGuestRange(selected.guestRange, "pl")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">Strefy</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selected.spaces.map((space) => (
                        <span
                          key={space}
                          className="rounded-[2px] bg-[#F3EFE7] px-2 py-0.5 text-xs font-medium"
                        >
                          {labelSpaceNeed(space)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">
                      Termin + godziny
                    </p>
                    <p className="mt-1 font-medium">
                      {selected.flexibleDate
                        ? "Termin elastyczny"
                        : selected.preferredDate || "—"}
                      {" · "}
                      {selected.flexibleHours
                        ? "Godziny elastyczne"
                        : selected.preferredHours || "—"}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs uppercase text-[#A0A7B4]">Dodatki</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selected.extras.length === 0 ? (
                        <span className="text-sm text-[#5A606B]">brak</span>
                      ) : (
                        selected.extras.map((extra) => (
                          <span
                            key={extra}
                            className="rounded-[2px] bg-[#F5ECE8] px-2 py-0.5 text-xs font-medium text-[#B55336]"
                          >
                            {labelExtraNeed(extra)}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </AdminCard>

              <AdminCard title="Dane kontaktowe organizatora">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">
                      Imię i nazwisko
                    </p>
                    <p className="mt-0.5 font-medium text-[#121417]">
                      {selected.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">
                      Firma / Organizacja
                    </p>
                    <p className="mt-0.5 font-medium text-[#121417]">
                      {selected.organization || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">E-mail</p>
                    <a
                      href={`mailto:${selected.email}`}
                      className="mt-0.5 block font-medium text-[#B55336] hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-[#A0A7B4]">Telefon</p>
                    <a
                      href={`tel:${selected.phone}`}
                      className="mt-0.5 block font-medium text-[#B55336] hover:underline"
                    >
                      {selected.phone}
                    </a>
                  </div>
                </div>
                {selected.notes ? (
                  <div className="mt-4 border-t border-[#E5DFD5] pt-3">
                    <p className="text-xs uppercase text-[#A0A7B4]">
                      Uwagi klienta
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A606B]">
                      {selected.notes}
                    </p>
                  </div>
                ) : null}
              </AdminCard>

              <AdminCard title="Brief">
                <pre className="overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#5A606B]">
                  {selected.briefText}
                </pre>
                <p className="mt-4 text-xs text-[#A0A7B4]">
                  Zapytania trafiają na kontakt@halaradosc.pl oraz
                  halaradosc@gmail.com (podwójna wysyłka).
                </p>
              </AdminCard>
            </div>
          ) : (
            <p className="text-sm text-[#5A606B]">Brak zapytań w tym filtrze.</p>
          )}
        </div>
      </div>
    </div>
  );
}
