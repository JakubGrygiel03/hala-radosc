"use client";

import { useRef } from "react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminTextarea,
  LangToggle,
} from "@/components/admin/ui";
import type { LocalizedString } from "@/lib/cms-types";

function field(
  value: LocalizedString,
  locale: "pl" | "en",
  next: string,
): LocalizedString {
  return { ...value, [locale]: next };
}

export function SettingsSection() {
  const {
    draft,
    updateDocument,
    locale,
    setLocale,
    saveDraftNow,
    exportDraft,
    importDraft,
    restoreDefaults,
    setToast,
  } = useAdminDraft();
  const fileRef = useRef<HTMLInputElement>(null);

  function downloadExport() {
    const blob = new Blob([exportDraft()], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `hala-radosc-cms-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setToast("Wyeksportowano JSON");
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">
            Ustawienia i Kontakt
          </h1>
          <p className="mt-1 text-sm text-[#5A606B]">
            Dane kontaktowe, stopka, RODO oraz eksport / import treści.
          </p>
        </div>
        <div className="flex gap-2">
          <LangToggle locale={locale} onChange={setLocale} />
          <AdminButton variant="secondary" onClick={saveDraftNow}>
            Zapisz szkic
          </AdminButton>
        </div>
      </div>

      <AdminCard title="Kontakt">
        <div className="grid gap-3 sm:grid-cols-2">
          <AdminInput
            label="E-mail"
            value={draft.contact.email}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: { ...doc.contact, email: event.target.value },
              }))
            }
          />
          <AdminInput
            label="Telefon (tel:)"
            value={draft.contact.phone}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: { ...doc.contact, phone: event.target.value },
              }))
            }
          />
          <AdminInput
            label="Telefon (wyświetlany)"
            value={draft.contact.phoneDisplay}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: { ...doc.contact, phoneDisplay: event.target.value },
              }))
            }
          />
          <AdminInput
            label="Adres — ulica"
            value={draft.contact.address.streetPrimary}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: {
                  ...doc.contact,
                  address: {
                    ...doc.contact.address,
                    streetPrimary: event.target.value,
                  },
                },
              }))
            }
          />
          <AdminInput
            label="Facebook URL"
            value={draft.contact.social.facebook.url}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: {
                  ...doc.contact,
                  social: {
                    ...doc.contact.social,
                    facebook: {
                      ...doc.contact.social.facebook,
                      url: event.target.value,
                    },
                  },
                },
              }))
            }
          />
          <AdminInput
            label="Instagram URL"
            value={draft.contact.social.instagram.url}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                contact: {
                  ...doc.contact,
                  social: {
                    ...doc.contact.social,
                    instagram: {
                      ...doc.contact.social.instagram,
                      url: event.target.value,
                    },
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Stopka">
        <div className="space-y-3">
          <AdminTextarea
            label="Opis"
            value={draft.footer.blurb[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                footer: {
                  ...doc.footer,
                  blurb: field(doc.footer.blurb, locale, event.target.value),
                },
              }))
            }
          />
          <AdminInput
            label="Adres w stopce"
            value={draft.footer.addressFull[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                footer: {
                  ...doc.footer,
                  addressFull: field(
                    doc.footer.addressFull,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminInput
            label="Copyright"
            value={draft.footer.copyright[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                footer: {
                  ...doc.footer,
                  copyright: field(
                    doc.footer.copyright,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Polityka prywatności / RODO">
        <div className="space-y-3">
          {(
            [
              ["title", "Tytuł", false],
              ["intro", "Wstęp", true],
              ["whatDataTitle", "Jakie dane — tytuł", false],
              ["whatDataBody", "Jakie dane — treść", true],
              ["purposeTitle", "Cel — tytuł", false],
              ["purposeBody", "Cel — treść", true],
              ["basisTitle", "Podstawa — tytuł", false],
              ["basisBody", "Podstawa — treść", true],
              ["rightsTitle", "Prawa — tytuł", false],
              ["rightsBody", "Prawa — treść", true],
              ["disclaimer", "Zastrzeżenie", true],
            ] as const
          ).map(([key, label, multiline]) => {
            const value = draft.privacy[key][locale];
            const Component = multiline ? AdminTextarea : AdminInput;
            return (
              <Component
                key={key}
                label={label}
                value={value}
                onChange={(event) =>
                  updateDocument((doc) => ({
                    ...doc,
                    privacy: {
                      ...doc.privacy,
                      [key]: field(doc.privacy[key], locale, event.target.value),
                    },
                  }))
                }
              />
            );
          })}
        </div>
      </AdminCard>

      <AdminCard title="Backup treści">
        <div className="flex flex-wrap gap-2">
          <AdminButton variant="secondary" onClick={downloadExport}>
            Eksportuj JSON
          </AdminButton>
          <AdminButton
            variant="secondary"
            onClick={() => fileRef.current?.click()}
          >
            Importuj JSON
          </AdminButton>
          <AdminButton
            variant="danger"
            onClick={() => {
              if (
                window.confirm(
                  "Przywrócić domyślne treści i wyczyścić lokalny CMS?",
                )
              ) {
                restoreDefaults();
              }
            }}
          >
            Przywróć domyślne
          </AdminButton>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              try {
                const raw = await file.text();
                importDraft(raw);
              } catch {
                setToast("Nie udało się zaimportować JSON");
              }
              event.target.value = "";
            }}
          />
        </div>
      </AdminCard>
    </div>
  );
}
