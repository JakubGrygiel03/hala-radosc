"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Building2,
  Home,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import { DashboardSection } from "@/components/admin/sections/DashboardSection";
import { HomeAboutSection } from "@/components/admin/sections/HomeAboutSection";
import { InquiriesSection } from "@/components/admin/sections/InquiriesSection";
import { LocationFaqSection } from "@/components/admin/sections/LocationFaqSection";
import { RealizationsSection } from "@/components/admin/sections/RealizationsSection";
import { SettingsSection } from "@/components/admin/sections/SettingsSection";
import { SpacesSection } from "@/components/admin/sections/SpacesSection";
import { AdminButton, StatusBadge, Toast } from "@/components/admin/ui";
import { logoutAdmin } from "@/lib/cms-auth";
import {
  INQUIRIES_KEY,
  seedDemoInquiriesIfEmpty,
  STORAGE_EVENT,
  loadInquiries,
} from "@/lib/cms-storage";
import { cn } from "@/lib/utils";

export type AdminSectionId =
  | "dashboard"
  | "inquiries"
  | "spaces"
  | "realizations"
  | "home"
  | "location"
  | "settings";

const nav: Array<{
  id: AdminSectionId;
  label: string;
  icon: typeof Home;
}> = [
  { id: "dashboard", label: "Pulpit", icon: LayoutDashboard },
  { id: "inquiries", label: "Zapytania (Briefy)", icon: Inbox },
  { id: "spaces", label: "Przestrzenie", icon: Building2 },
  { id: "realizations", label: "Nasze realizacje", icon: Images },
  { id: "home", label: "Strona główna i O nas", icon: Home },
  { id: "location", label: "Dojazd i FAQ", icon: MapPin },
  { id: "settings", label: "Ustawienia i Kontakt", icon: Settings },
];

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

function getNewInquiryCount() {
  return loadInquiries().filter((item) => item.status === "new").length;
}

function formatUpdatedAt(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime()) || date.getTime() <= 0) {
      return "Wersja domyślna";
    }
    return `Aktualizacja: ${date.toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  } catch {
    return "Wersja domyślna";
  }
}

function SidebarNav({
  section,
  onSelect,
  newCount,
  spacesCount,
  dirty,
  updatedAt,
  onPublish,
  onLogout,
}: {
  section: AdminSectionId;
  onSelect: (id: AdminSectionId) => void;
  newCount: number;
  spacesCount: number;
  dirty: boolean;
  updatedAt: string;
  onPublish: () => void;
  onLogout: () => void;
}) {
  return (
    <>
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-[2px] border-l-2 px-3 py-2.5 text-left text-sm transition-colors",
                active
                  ? "border-[#B55336] bg-[#1D2025] text-white"
                  : "border-transparent text-[#A0A7B4] hover:bg-[#1D2025] hover:text-[#F7F5F0]",
              )}
            >
              <Icon className="size-4 shrink-0" strokeWidth={1.5} />
              <span className="flex-1">{item.label}</span>
              {item.id === "inquiries" && newCount > 0 ? (
                <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {newCount}
                </span>
              ) : null}
              {item.id === "spaces" ? (
                <span className="font-mono-label text-[10px] text-[#A0A7B4]">
                  {spacesCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto shrink-0 space-y-3 border-t border-[#262A30] px-4 py-4">
        <div className="space-y-1">
          {dirty ? (
            <StatusBadge tone="amber">Niezapisane zmiany</StatusBadge>
          ) : (
            <StatusBadge tone="green">Opublikowano</StatusBadge>
          )}
          <p className="font-mono-label text-[11px] text-[#A0A7B4]">
            {formatUpdatedAt(updatedAt)}
          </p>
        </div>
        <AdminButton className="w-full" onClick={onPublish}>
          Opublikuj zmiany
        </AdminButton>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-sm text-[#A0A7B4] transition-colors hover:text-white"
        >
          Podgląd strony ↗
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-[2px] px-3 py-2 text-sm text-[#A0A7B4] transition-colors hover:bg-[#1D2025] hover:text-white"
        >
          <LogOut className="size-4" strokeWidth={1.5} />
          Wyloguj
        </button>
      </div>
    </>
  );
}

export function AdminShell({ onLogout }: { onLogout: () => void }) {
  const { dirty, publishNow, toast, setToast, draft } = useAdminDraft();
  const [section, setSection] = useState<AdminSectionId>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const newCount = useSyncExternalStore(
    subscribeInquiries,
    getNewInquiryCount,
    () => 0,
  );

  const currentLabel =
    nav.find((item) => item.id === section)?.label ?? "Pulpit";

  useEffect(() => {
    seedDemoInquiriesIfEmpty();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  function selectSection(id: AdminSectionId) {
    setSection(id);
    setMobileOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0 });
  }

  function handleLogout() {
    logoutAdmin();
    setMobileOpen(false);
    onLogout();
  }

  let content: React.ReactNode = null;
  switch (section) {
    case "dashboard":
      content = <DashboardSection onNavigate={selectSection} />;
      break;
    case "inquiries":
      content = <InquiriesSection />;
      break;
    case "spaces":
      content = <SpacesSection />;
      break;
    case "realizations":
      content = <RealizationsSection />;
      break;
    case "home":
      content = <HomeAboutSection />;
      break;
    case "location":
      content = <LocationFaqSection />;
      break;
    case "settings":
      content = <SettingsSection />;
      break;
  }

  const sidebarProps = {
    section,
    onSelect: selectSection,
    newCount,
    spacesCount: draft.spaces.length,
    dirty,
    updatedAt: draft.updatedAt,
    onPublish: () => {
      publishNow();
      setMobileOpen(false);
    },
    onLogout: handleLogout,
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#FAF8F4] text-[#16181D]">
      {/* Desktop sidebar — always viewport height, footer pinned bottom */}
      <aside className="hidden h-full w-[260px] shrink-0 flex-col border-r border-[#262A30] bg-[#121417] text-[#F7F5F0] md:flex">
        <div className="shrink-0 border-b border-[#262A30] px-5 py-5">
          <div className="flex items-center gap-2">
            <p className="font-display text-lg font-semibold">
              Hala <span className="tracking-wide">RADOŚĆ</span>
            </p>
            <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
              CMS
            </span>
          </div>
        </div>
        <SidebarNav {...sidebarProps} />
      </aside>

      {/* Mobile top bar + drawer */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className="z-30 flex shrink-0 items-center gap-3 border-b border-[#E5DFD5] bg-[#121417] px-4 py-3 text-[#F7F5F0] md:hidden">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="admin-mobile-nav"
            aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-[2px] p-2 text-[#F7F5F0] transition-colors hover:bg-[#1D2025]"
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="font-display truncate text-base font-semibold">
                Hala RADOŚĆ
              </p>
              <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                CMS
              </span>
            </div>
            <p className="truncate text-xs text-[#A0A7B4]">{currentLabel}</p>
          </div>
          {newCount > 0 ? (
            <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold text-white">
              {newCount}
            </span>
          ) : null}
        </header>

        {mobileOpen ? (
          <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true">
            <button
              type="button"
              aria-label="Zamknij menu"
              className="absolute inset-0 bg-black/45"
              onClick={() => setMobileOpen(false)}
            />
            <aside
              id="admin-mobile-nav"
              className="absolute inset-y-0 left-0 flex h-full w-[min(100%,300px)] flex-col bg-[#121417] text-[#F7F5F0] shadow-xl"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#262A30] px-4 py-4">
                <div className="flex items-center gap-2">
                  <p className="font-display text-lg font-semibold">
                    Hala <span className="tracking-wide">RADOŚĆ</span>
                  </p>
                  <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                    CMS
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Zamknij menu"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[2px] p-2 hover:bg-[#1D2025]"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>
              <SidebarNav {...sidebarProps} />
            </aside>
          </div>
        ) : null}

        <div
          ref={mainScrollRef}
          className="min-h-0 min-w-0 flex-1 overflow-y-auto"
        >
          {content}
        </div>
      </div>

      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
