"use client";

import { useState } from "react";
import {
  setAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/cms-auth";
import { AdminButton, AdminInput } from "@/components/admin/ui";

export function AdminAuthGate({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!verifyAdminPassword(password)) {
      setError("Nieprawidłowe hasło");
      return;
    }
    setAdminAuthenticated(true);
    onSuccess();
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FAF8F4] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-[4px] border border-[#E5DFD5] bg-white p-8"
      >
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <p className="font-display text-2xl font-semibold text-[#121417]">
              Hala <span className="tracking-wide">RADOŚĆ</span>
            </p>
            <span className="rounded-[2px] bg-[#B55336] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
              CMS
            </span>
          </div>
          <p className="mt-2 text-sm text-[#5A606B]">
            Prywatny panel redakcyjny — dostęp tylko dla zespołu Hali.
          </p>
        </div>

        <AdminInput
          label="Hasło"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError(null);
          }}
        />

        {error ? (
          <p className="mt-3 text-sm text-[#B55336]" role="alert">
            {error}
          </p>
        ) : null}

        <AdminButton type="submit" className="mt-6 w-full">
          Zaloguj
        </AdminButton>
      </form>
    </div>
  );
}
