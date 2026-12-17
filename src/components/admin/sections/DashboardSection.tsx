"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import type { AdminSectionId } from "@/components/admin/AdminShell";
import { AdminCard, AdminButton, StatusBadge } from "@/components/admin/ui";
import {
  INQUIRIES_KEY,
  seedDemoInquiriesIfEmpty,
  STORAGE_EVENT,
} from "@/lib/cms-storage";
import type { CmsInquiry } from "@/lib/cms-types";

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

export function DashboardSection({
  onNavigate,
}: {
  onNavigate: (id: AdminSectionId) => void;
}) {
  const { draft } = useAdminDraft();
  useEffect(() => {
    seedDemoInquiriesIfEmpty();
  }, []);
  const inquiriesJson = useSyncExternalStore(
    subscribeInquiries,
    readInquiriesJson,
    () => "[]",
  );
  const inquiries = useMemo(
    () => JSON.parse(inquiriesJson) as CmsInquiry[],
    [inquiriesJson],
  );

  const newCount = inquiries.filter((item) => item.status === "new").length;
  const visibleSpaces = draft.spaces.filter((space) => space.visible).length;

  return (
    <div className="space-y-6 p-4 sm:p-6 md:p-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-[#121417]">
          Pulpit
        </h1>
        <p className="mt-1 text-sm text-[#5A606B]">
          Szybki przegląd treści i ostatnich briefów.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminCard>
          <p className="text-xs tracking-wide text-[#5A606B] uppercase">
            Nowe zapytania
          </p>
          <p className="font-mono-label mt-2 text-3xl tabular-nums text-[#B55336]">
            {newCount}
          </p>
        </AdminCard>
        <AdminCard>
          <p className="text-xs tracking-wide text-[#5A606B] uppercase">
            Opublikowane strefy
          </p>
          <p className="font-mono-label mt-2 text-3xl tabular-nums">
            {visibleSpaces}
          </p>
        </AdminCard>
        <AdminCard>
          <p className="text-xs tracking-wide text-[#5A606B] uppercase">
            Realizacje
          </p>
          <p className="font-mono-label mt-2 text-3xl tabular-nums">
            {draft.realizations.length}
          </p>
        </AdminCard>
        <AdminCard>
          <p className="text-xs tracking-wide text-[#5A606B] uppercase">
            Status językowy
          </p>
          <p className="mt-3">
            <StatusBadge tone="green">PL 100% / EN 100%</StatusBadge>
          </p>
        </AdminCard>
      </div>

      <AdminCard
        title="Ostatnie zapytania"
        action={
          <AdminButton
            variant="secondary"
            onClick={() => onNavigate("inquiries")}
          >
            Wszystkie briefy
          </AdminButton>
        }
      >
        <ul className="divide-y divide-[#E5DFD5]">
          {inquiries.slice(0, 5).map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-mono-label text-xs text-[#A0A7B4]">
                  #{item.id}
                </p>
                <p className="font-medium text-[#121417]">
                  {item.fullName}
                  {item.organization ? ` · ${item.organization}` : ""}
                </p>
              </div>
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
                {item.status === "new"
                  ? "Nowe"
                  : item.status === "quoting"
                    ? "W wycenie"
                    : item.status === "site-visit"
                      ? "Wizja umówiona"
                      : "Zakończone"}
              </StatusBadge>
            </li>
          ))}
        </ul>
      </AdminCard>
    </div>
  );
}
