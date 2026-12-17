"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Locale, Messages } from "@/data/i18n";
import { buildDefaultCmsDocument } from "@/lib/cms-defaults";
import { buildMessagesFromCms } from "@/lib/cms-messages";
import {
  PUBLISHED_KEY,
  STORAGE_EVENT,
} from "@/lib/cms-storage";
import type { CmsDocument } from "@/lib/cms-types";

type CmsMessages = Record<Locale, Messages>;

type CmsContentContextValue = {
  content: CmsDocument;
  messages: CmsMessages;
  refreshFromStorage: () => void;
  getMessages: (locale: Locale) => Messages;
};

const CmsContentContext = createContext<CmsContentContextValue | null>(null);

const defaultDocument = buildDefaultCmsDocument();
const defaultJson = JSON.stringify(defaultDocument);
const defaultMessages: CmsMessages = {
  pl: buildMessagesFromCms(defaultDocument, "pl"),
  en: buildMessagesFromCms(defaultDocument, "en"),
};

function subscribePublished(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === PUBLISHED_KEY) onStoreChange();
  };
  const onCustom = () => onStoreChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onCustom);
  };
}

function readPublishedJson() {
  if (typeof window === "undefined") return defaultJson;
  try {
    return window.localStorage.getItem(PUBLISHED_KEY) ?? defaultJson;
  } catch {
    return defaultJson;
  }
}

export function CmsContentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const contentJson = useSyncExternalStore(
    subscribePublished,
    readPublishedJson,
    () => defaultJson,
  );

  const content = useMemo(() => {
    if (contentJson === defaultJson) return defaultDocument;
    try {
      return JSON.parse(contentJson) as CmsDocument;
    } catch {
      return defaultDocument;
    }
  }, [contentJson]);

  const messages = useMemo(() => {
    if (content === defaultDocument) return defaultMessages;
    return {
      pl: buildMessagesFromCms(content, "pl"),
      en: buildMessagesFromCms(content, "en"),
    };
  }, [content]);

  const refreshFromStorage = useCallback(() => {
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: PUBLISHED_KEY }));
  }, []);

  const getMessages = useCallback(
    (locale: Locale) => messages[locale],
    [messages],
  );

  const value = useMemo(
    () => ({
      content,
      messages,
      refreshFromStorage,
      getMessages,
    }),
    [content, messages, refreshFromStorage, getMessages],
  );

  return (
    <CmsContentContext.Provider value={value}>
      {children}
    </CmsContentContext.Provider>
  );
}

export function useCmsContent() {
  const ctx = useContext(CmsContentContext);
  if (!ctx) {
    throw new Error("useCmsContent must be used within CmsContentProvider");
  }
  return ctx;
}
