"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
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

export function LocationFaqSection() {
  const {
    draft,
    updateDocument,
    locale,
    setLocale,
    saveDraftNow,
    discard,
  } = useAdminDraft();

  const faq = [...draft.faq].sort((a, b) => a.order - b.order);

  function moveFaq(id: string, direction: -1 | 1) {
    updateDocument((doc) => {
      const sorted = [...doc.faq].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((item) => item.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= sorted.length) return doc;
      const swapped = [...sorted];
      [swapped[index], swapped[target]] = [swapped[target], swapped[index]];
      return {
        ...doc,
        faq: swapped.map((item, order) => ({ ...item, order: order + 1 })),
      };
    });
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Dojazd i FAQ</h1>
          <p className="mt-1 text-sm text-[#5A606B]">
            Opisy dojazdu oraz edytowalna lista pytań.
          </p>
        </div>
        <div className="flex gap-2">
          <LangToggle locale={locale} onChange={setLocale} />
          <AdminButton variant="ghost" onClick={discard}>
            Odrzuć
          </AdminButton>
          <AdminButton variant="secondary" onClick={saveDraftNow}>
            Zapisz szkic
          </AdminButton>
        </div>
      </div>

      <AdminCard title="Dojazd">
        <div className="space-y-3">
          {(
            [
              ["title", "Tytuł", false],
              ["lead", "Lead", true],
              ["driversLabel", "Etykieta kierowcy", false],
              ["drivers", "Dla kierowców", true],
              ["transitLabel", "Etykieta komunikacji", false],
              ["transit", "Komunikacja", true],
              ["parkingLabel", "Etykieta parkingu", false],
              ["parking", "Parking", true],
              ["faqTitle", "Tytuł FAQ", false],
            ] as const
          ).map(([key, label, multiline]) => {
            const value = draft.location[key][locale];
            const Component = multiline ? AdminTextarea : AdminInput;
            return (
              <Component
                key={key}
                label={label}
                value={value}
                onChange={(event) =>
                  updateDocument((doc) => ({
                    ...doc,
                    location: {
                      ...doc.location,
                      [key]: field(
                        doc.location[key],
                        locale,
                        event.target.value,
                      ),
                    },
                  }))
                }
              />
            );
          })}
        </div>
      </AdminCard>

      <AdminCard
        title="FAQ"
        action={
          <AdminButton
            variant="ghost"
            onClick={() =>
              updateDocument((doc) => ({
                ...doc,
                faq: [
                  ...doc.faq,
                  {
                    id: `faq-${Date.now()}`,
                    order: doc.faq.length + 1,
                    question: {
                      pl: "Nowe pytanie",
                      en: "New question",
                    },
                    answer: { pl: "", en: "" },
                  },
                ],
              }))
            }
          >
            <Plus className="size-4" strokeWidth={1.5} />
            Dodaj pytanie
          </AdminButton>
        }
      >
        <div className="space-y-4">
          {faq.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-2 rounded-[2px] border border-[#E5DFD5] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-label text-xs text-[#A0A7B4]">
                  #{item.order} · {item.id}
                </p>
                <div className="flex gap-1">
                  <AdminButton
                    type="button"
                    variant="ghost"
                    aria-label="Przesuń pytanie wyżej"
                    disabled={idx === 0}
                    onClick={() => moveFaq(item.id, -1)}
                  >
                    <ArrowUp className="size-4" strokeWidth={1.5} />
                  </AdminButton>
                  <AdminButton
                    type="button"
                    variant="ghost"
                    aria-label="Przesuń pytanie niżej"
                    disabled={idx === faq.length - 1}
                    onClick={() => moveFaq(item.id, 1)}
                  >
                    <ArrowDown className="size-4" strokeWidth={1.5} />
                  </AdminButton>
                  <AdminButton
                    type="button"
                    variant="danger"
                    aria-label="Usuń pytanie"
                    onClick={() =>
                      updateDocument((doc) => ({
                        ...doc,
                        faq: doc.faq
                          .filter((entry) => entry.id !== item.id)
                          .map((entry, order) => ({
                            ...entry,
                            order: order + 1,
                          })),
                      }))
                    }
                  >
                    <Trash2 className="size-4" strokeWidth={1.5} />
                  </AdminButton>
                </div>
              </div>
              <AdminInput
                label="Pytanie"
                value={item.question[locale]}
                onChange={(event) =>
                  updateDocument((doc) => ({
                    ...doc,
                    faq: doc.faq.map((entry) =>
                      entry.id === item.id
                        ? {
                            ...entry,
                            question: field(
                              entry.question,
                              locale,
                              event.target.value,
                            ),
                          }
                        : entry,
                    ),
                  }))
                }
              />
              <AdminTextarea
                label="Odpowiedź"
                value={item.answer[locale]}
                onChange={(event) =>
                  updateDocument((doc) => ({
                    ...doc,
                    faq: doc.faq.map((entry) =>
                      entry.id === item.id
                        ? {
                            ...entry,
                            answer: field(
                              entry.answer,
                              locale,
                              event.target.value,
                            ),
                          }
                        : entry,
                    ),
                  }))
                }
              />
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}
