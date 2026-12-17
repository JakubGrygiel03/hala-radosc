"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { buildDefaultCmsDocument } from "@/lib/cms-defaults";
import {
  clearAllCmsContent,
  DRAFT_KEY,
  exportJson,
  importJson,
  PUBLISHED_KEY,
  publishDocument,
  saveDraft,
  STORAGE_EVENT,
} from "@/lib/cms-storage";
import type { CmsDocument } from "@/lib/cms-types";

type AdminDraftContextValue = {
  draft: CmsDocument;
  dirty: boolean;
  locale: "pl" | "en";
  setLocale: (locale: "pl" | "en") => void;
  updateDocument: (updater: (current: CmsDocument) => CmsDocument) => void;
  saveDraftNow: () => void;
  publishNow: () => void;
  discard: () => void;
  restoreDefaults: () => void;
  exportDraft: () => string;
  importDraft: (raw: string) => void;
  toast: string | null;
  setToast: (message: string | null) => void;
};

const AdminDraftContext = createContext<AdminDraftContextValue | null>(null);

const defaultDocument = buildDefaultCmsDocument();
const defaultJson = JSON.stringify(defaultDocument);

function subscribeDraft(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (
      !event.key ||
      event.key === DRAFT_KEY ||
      event.key === PUBLISHED_KEY
    ) {
      onStoreChange();
    }
  };
  const onCustom = () => onStoreChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, onCustom);
  };
}

function readWorkingJson(): string {
  try {
    return (
      window.localStorage.getItem(DRAFT_KEY) ??
      window.localStorage.getItem(PUBLISHED_KEY) ??
      defaultJson
    );
  } catch {
    return defaultJson;
  }
}

function readServerWorkingJson(): string {
  return defaultJson;
}

export function AdminDraftProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { refreshFromStorage } = useCmsContent();
  const storedJson = useSyncExternalStore(
    subscribeDraft,
    readWorkingJson,
    readServerWorkingJson,
  );
  const [localDraft, setLocalDraft] = useState<CmsDocument | null>(null);
  const [locale, setLocale] = useState<"pl" | "en">("pl");
  const [toast, setToast] = useState<string | null>(null);

  const storedDraft = useMemo(() => {
    try {
      return JSON.parse(storedJson) as CmsDocument;
    } catch {
      return defaultDocument;
    }
  }, [storedJson]);

  const draft = localDraft ?? storedDraft;
  const baseline = storedJson;
  const dirty = JSON.stringify(draft) !== baseline;

  const updateDocument = useCallback(
    (updater: (current: CmsDocument) => CmsDocument) => {
      setLocalDraft((current) => updater(current ?? storedDraft));
    },
    [storedDraft],
  );

  const saveDraftNow = useCallback(() => {
    saveDraft(draft);
    setLocalDraft(null);
    setToast("Szkic zapisany lokalnie");
  }, [draft]);

  const publishNow = useCallback(() => {
    publishDocument(draft);
    refreshFromStorage();
    setLocalDraft(null);
    setToast("Zmiany opublikowane — strona publiczna zaktualizowana");
  }, [draft, refreshFromStorage]);

  const discard = useCallback(() => {
    setLocalDraft(null);
    setToast("Przywrócono ostatni zapisany stan");
  }, []);

  const restoreDefaults = useCallback(() => {
    clearAllCmsContent();
    setLocalDraft(null);
    refreshFromStorage();
    setToast("Przywrócono domyślne treści");
  }, [refreshFromStorage]);

  const exportDraft = useCallback(() => exportJson(draft), [draft]);

  const importDraftFn = useCallback((raw: string) => {
    const parsed = importJson(raw);
    setLocalDraft(parsed);
    setToast("Zaimportowano JSON — zapisz szkic lub opublikuj");
  }, []);

  const value = useMemo(
    () => ({
      draft,
      dirty,
      locale,
      setLocale,
      updateDocument,
      saveDraftNow,
      publishNow,
      discard,
      restoreDefaults,
      exportDraft,
      importDraft: importDraftFn,
      toast,
      setToast,
    }),
    [
      draft,
      dirty,
      locale,
      updateDocument,
      saveDraftNow,
      publishNow,
      discard,
      restoreDefaults,
      exportDraft,
      importDraftFn,
      toast,
    ],
  );

  return (
    <AdminDraftContext.Provider value={value}>
      {children}
    </AdminDraftContext.Provider>
  );
}

export function useAdminDraft() {
  const ctx = useContext(AdminDraftContext);
  if (!ctx) {
    throw new Error("useAdminDraft must be used within AdminDraftProvider");
  }
  return ctx;
}
