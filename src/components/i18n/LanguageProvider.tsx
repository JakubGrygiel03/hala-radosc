"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import {
  LANG_STORAGE_KEY,
  type Locale,
  type Messages,
} from "@/data/i18n";

type LanguageContextValue = {
  locale: Locale;
  localeReady: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Messages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_CHANGE_EVENT = "hala-lang-change";

function isLocale(value: string | null | undefined): value is Locale {
  return value === "pl" || value === "en";
}

function readClientLocale(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (isLocale(fromQuery)) return fromQuery;
    const fromDom = document.documentElement.getAttribute("data-locale");
    if (isLocale(fromDom)) return fromDom;
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* ignore */
  }
  return "pl";
}

function applyDocumentLocale(next: Locale) {
  document.documentElement.lang = next;
  document.documentElement.setAttribute("data-locale", next);
}

function revealLocale() {
  document.documentElement.classList.remove("locale-boot");
}

function subscribeLocale(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === LANG_STORAGE_KEY) onStoreChange();
  };
  const onCustom = () => onStoreChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener(LANG_CHANGE_EVENT, onCustom);
  window.addEventListener("popstate", onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LANG_CHANGE_EVENT, onCustom);
    window.removeEventListener("popstate", onCustom);
  };
}

function writeClientLocale(next: Locale) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url.toString());
    }
  } catch {
    /* ignore */
  }
  applyDocumentLocale(next);
  window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
}

function subscribeClientReady(onStoreChange: () => void) {
  // Client snapshot is always true after hydration; subscribe is a no-op.
  void onStoreChange;
  return () => {};
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    readClientLocale,
    () => "pl" as Locale,
  );
  // false on SSR / first paint snapshot; true once client store is used
  const localeReady = useSyncExternalStore(
    subscribeClientReady,
    () => true,
    () => false,
  );
  const { messages } = useCmsContent();

  useLayoutEffect(() => {
    applyDocumentLocale(locale);
    if (localeReady) revealLocale();
  }, [locale, localeReady]);

  const setLocale = useCallback((next: Locale) => {
    writeClientLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    writeClientLocale(readClientLocale() === "pl" ? "en" : "pl");
  }, []);

  const value = useMemo(
    () => ({
      locale,
      localeReady,
      setLocale,
      toggleLocale,
      t: messages[locale],
    }),
    [locale, localeReady, setLocale, toggleLocale, messages],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
