"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { AdminDraftProvider } from "@/components/admin/AdminDraftContext";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AUTH_STORAGE_KEY,
  isAdminAuthenticated,
  setAdminAuthenticated,
} from "@/lib/cms-auth";

function subscribeAuth(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("hala-cms-auth", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("hala-cms-auth", handler);
  };
}

function getAuthSnapshot() {
  return isAdminAuthenticated();
}

function getServerAuthSnapshot() {
  return false;
}

export function AdminApp() {
  const authed = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot,
  );
  const [tick, setTick] = useState(0);
  const refresh = useCallback(() => setTick((value) => value + 1), []);

  // tick forces re-read after same-tab login/logout
  void tick;

  if (!authed) {
    return (
      <AdminAuthGate
        onSuccess={() => {
          setAdminAuthenticated(true);
          window.dispatchEvent(new Event("hala-cms-auth"));
          refresh();
        }}
      />
    );
  }

  return (
    <AdminDraftProvider>
      <AdminShell
        onLogout={() => {
          setAdminAuthenticated(false);
          try {
            window.localStorage.removeItem(AUTH_STORAGE_KEY);
          } catch {
            /* ignore */
          }
          window.dispatchEvent(new Event("hala-cms-auth"));
          refresh();
        }}
      />
    </AdminDraftProvider>
  );
}
