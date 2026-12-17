"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Plus, Star, Trash2, Upload, X } from "lucide-react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminTextarea,
  LangToggle,
  StatusBadge,
} from "@/components/admin/ui";
import { eventTypeOptions } from "@/data/inquiry";
import type { RealizationCategory } from "@/data/realizations";
import type { CmsRealization, LocalizedString } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

const categoryMeta: Record<
  RealizationCategory,
  { pl: string; en: string }
> = {
  koncerty: { pl: "Koncerty", en: "Concerts" },
  konferencje: { pl: "Konferencje", en: "Conferences" },
  bankiety: { pl: "Bankiety", en: "Banquets" },
  warsztaty: { pl: "Warsztaty", en: "Workshops" },
  okolicznosciowe: { pl: "Okolicznościowe", en: "Special occasions" },
  kultura: { pl: "Kultura", en: "Culture" },
};

const categories: Array<{
  id: "wszystkie" | RealizationCategory;
  label: string;
}> = [
  { id: "wszystkie", label: "Wszystkie" },
  { id: "koncerty", label: "Koncerty" },
  { id: "konferencje", label: "Konferencje" },
  { id: "bankiety", label: "Bankiety" },
  { id: "warsztaty", label: "Warsztaty" },
  { id: "okolicznosciowe", label: "Okolicznościowe" },
  { id: "kultura", label: "Kultura" },
];

function labelsForCategories(
  values: RealizationCategory[],
): { pl: string; en: string } {
  return {
    pl: values.map((id) => categoryMeta[id].pl).join(" · "),
    en: values.map((id) => categoryMeta[id].en).join(" · "),
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Read failed"));
    reader.readAsDataURL(file);
  });
}

function field(
  value: LocalizedString,
  locale: "pl" | "en",
  next: string,
): LocalizedString {
  return { ...value, [locale]: next };
}

function emptyRealization(): CmsRealization {
  const id = `realization-${Date.now()}`;
  return {
    id,
    categories: ["konferencje"],
    inquiryEventType: "konferencja",
    title: { pl: "Nowa realizacja", en: "New event" },
    summary: { pl: "", en: "" },
    fullDescription: { pl: "", en: "" },
    categoryLabel: labelsForCategories(["konferencje"]),
    format: { pl: "", en: "" },
    zones: [],
    coverSrc: "/images/home/koncert-swiateczny.webp",
    gallery: [
      {
        src: "/images/home/koncert-swiateczny.webp",
        alt: { pl: "Nowa realizacja", en: "New event" },
      },
    ],
    published: false,
  };
}

export function RealizationsSection() {
  const { draft, updateDocument, locale, setLocale, setToast } =
    useAdminDraft();
  const [filter, setFilter] = useState<"wszystkie" | RealizationCategory>(
    "wszystkie",
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const items = useMemo(() => {
    if (filter === "wszystkie") return draft.realizations;
    return draft.realizations.filter((item) =>
      item.categories.includes(filter),
    );
  }, [draft.realizations, filter]);

  const editing =
    draft.realizations.find((item) => item.id === editingId) ?? null;

  function patchItem(
    id: string,
    updater: (current: CmsRealization) => CmsRealization,
  ) {
    updateDocument((doc) => ({
      ...doc,
      realizations: doc.realizations.map((item) =>
        item.id === id ? updater(item) : item,
      ),
    }));
  }

  return (
    <div className="relative p-4 sm:p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">
            Nasze realizacje
          </h1>
          <p className="mt-1 text-sm text-[#5A606B]">
            Widok Ani — galerie, opisy i okładki wydarzeń.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LangToggle locale={locale} onChange={setLocale} />
          <AdminButton
            onClick={() => {
              const item = emptyRealization();
              updateDocument((doc) => ({
                ...doc,
                realizations: [item, ...doc.realizations],
              }));
              setEditingId(item.id);
            }}
          >
            <Plus className="size-4" strokeWidth={1.5} />
            Dodaj realizację
          </AdminButton>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setFilter(category.id)}
            className={cn(
              "rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors",
              filter === category.id
                ? "bg-[#121417] text-white"
                : "bg-white text-[#5A606B] ring-1 ring-[#E5DFD5] hover:bg-[#F3EFE7]",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <AdminCard
            key={item.id}
            className="flex h-full flex-col overflow-hidden p-0 sm:p-0 md:p-0"
          >
            <div className="relative aspect-[16/10] shrink-0">
              <Image
                src={item.coverSrc}
                alt={item.title[locale]}
                fill
                unoptimized={item.coverSrc.startsWith("data:")}
                className="object-cover"
                sizes="320px"
              />
              <div className="absolute top-2 right-2">
                <StatusBadge tone="muted">
                  {item.gallery.length} WebP
                </StatusBadge>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs tracking-wide text-[#B55336] uppercase">
                  {item.categoryLabel[locale]}
                </p>
                <StatusBadge tone={item.published ? "green" : "muted"}>
                  {item.published ? "Opublikowane" : "Szkic"}
                </StatusBadge>
              </div>
              <h3 className="font-display text-lg font-semibold">
                {item.title[locale]}
              </h3>
              <div className="flex flex-wrap gap-1">
                {item.zones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-[2px] bg-[#F3EFE7] px-2 py-0.5 text-[11px]"
                  >
                    {zone}
                  </span>
                ))}
              </div>
              <AdminButton
                variant="secondary"
                className="mt-auto w-full"
                onClick={() => setEditingId(item.id)}
              >
                Edytuj galerię
              </AdminButton>
            </div>
          </AdminCard>
        ))}
      </div>

      {editing ? (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/25"
          onClick={() => setEditingId(null)}
        >
          <div
            className="flex h-full w-full max-w-[520px] flex-col border-l border-[#E5DFD5] bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD5] px-5 py-4">
              <h2 className="font-display text-xl font-semibold">
                Edycja realizacji
              </h2>
              <button
                type="button"
                aria-label="Zamknij panel edycji"
                onClick={() => setEditingId(null)}
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-auto p-5">
              <AdminInput
                label="Tytuł"
                value={editing.title[locale]}
                onChange={(event) =>
                  patchItem(editing.id, (current) => ({
                    ...current,
                    title: field(current.title, locale, event.target.value),
                  }))
                }
              />
              <div className="space-y-1.5">
                <span className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                  Kategorie
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    Object.keys(categoryMeta) as RealizationCategory[]
                  ).map((categoryId) => {
                      const checked = editing.categories.includes(categoryId);
                      return (
                        <label
                          key={categoryId}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-2 rounded-[2px] px-3 py-1.5 text-xs font-semibold ring-1 transition-colors",
                            checked
                              ? "bg-[#121417] text-white ring-[#121417]"
                              : "bg-white text-[#5A606B] ring-[#E5DFD5] hover:bg-[#F3EFE7]",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={checked}
                            onChange={() => {
                              patchItem(editing.id, (current) => {
                                const next = checked
                                  ? current.categories.filter(
                                      (id) => id !== categoryId,
                                    )
                                  : [...current.categories, categoryId];
                                const safe =
                                  next.length > 0 ? next : current.categories;
                                return {
                                  ...current,
                                  categories: safe,
                                  categoryLabel: labelsForCategories(safe),
                                };
                              });
                            }}
                          />
                          {categoryMeta[categoryId].pl}
                        </label>
                      );
                    })}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm">
                  <span className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                    Typ zapytania CTA
                  </span>
                  <select
                    className="w-full rounded-[2px] border border-[#E5DFD5] bg-white px-3 py-2 text-sm text-[#16181D]"
                    value={editing.inquiryEventType}
                    onChange={(event) =>
                      patchItem(editing.id, (current) => ({
                        ...current,
                        inquiryEventType: event.target
                          .value as CmsRealization["inquiryEventType"],
                      }))
                    }
                  >
                    {eventTypeOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-end gap-2 pb-2 text-sm">
                  <input
                    type="checkbox"
                    className="size-4 rounded-[2px] border-[#E5DFD5]"
                    checked={editing.published}
                    onChange={(event) =>
                      patchItem(editing.id, (current) => ({
                        ...current,
                        published: event.target.checked,
                      }))
                    }
                  />
                  <span>Opublikowane na stronie</span>
                </label>
              </div>
              <AdminInput
                label="Wykorzystane strefy (po przecinku)"
                value={editing.zones.join(", ")}
                onChange={(event) =>
                  patchItem(editing.id, (current) => ({
                    ...current,
                    zones: event.target.value
                      .split(",")
                      .map((part) => part.trim())
                      .filter(Boolean),
                  }))
                }
              />
              <AdminTextarea
                label="Krótki opis"
                value={editing.summary[locale]}
                onChange={(event) =>
                  patchItem(editing.id, (current) => ({
                    ...current,
                    summary: field(current.summary, locale, event.target.value),
                  }))
                }
              />
              <AdminTextarea
                label="Pełny opis"
                className="min-h-[140px]"
                value={editing.fullDescription[locale]}
                onChange={(event) =>
                  patchItem(editing.id, (current) => ({
                    ...current,
                    fullDescription: field(
                      current.fullDescription,
                      locale,
                      event.target.value,
                    ),
                  }))
                }
              />

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                  Galeria
                </p>
                {editing.gallery.map((image, index) => (
                  <div
                    key={`${image.src}-${index}`}
                    className="flex gap-3 rounded-[2px] border border-[#E5DFD5] p-2"
                  >
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-[2px]">
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        unoptimized={image.src.startsWith("data:")}
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <AdminInput
                        value={image.caption?.[locale] ?? ""}
                        placeholder="Podpis"
                        onChange={(event) =>
                          patchItem(editing.id, (current) => {
                            const next = [...current.gallery];
                            next[index] = {
                              ...image,
                              caption: {
                                pl: image.caption?.pl ?? "",
                                en: image.caption?.en ?? "",
                                [locale]: event.target.value,
                              },
                            };
                            return { ...current, gallery: next };
                          })
                        }
                      />
                      <div className="flex gap-2">
                        <AdminButton
                          variant={
                            editing.coverSrc === image.src
                              ? "primary"
                              : "secondary"
                          }
                          onClick={() =>
                            patchItem(editing.id, (current) => ({
                              ...current,
                              coverSrc: image.src,
                            }))
                          }
                        >
                          <Star
                            className={cn(
                              "size-3.5",
                              editing.coverSrc === image.src && "fill-current",
                            )}
                            strokeWidth={1.5}
                          />
                          {editing.coverSrc === image.src
                            ? "Aktywna okładka"
                            : "Ustaw okładkę"}
                        </AdminButton>
                        <AdminButton
                          variant="danger"
                          onClick={() =>
                            patchItem(editing.id, (current) => ({
                              ...current,
                              gallery: current.gallery.filter(
                                (_, i) => i !== index,
                              ),
                            }))
                          }
                        >
                          <Trash2 className="size-3.5" strokeWidth={1.5} />
                          Usuń
                        </AdminButton>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2">
                  <AdminInput
                    wrapperClassName="flex-1"
                    placeholder="/images/nowe.webp + Enter"
                    onKeyDown={(event) => {
                      if (event.key !== "Enter") return;
                      const value = event.currentTarget.value.trim();
                      if (!value) return;
                      patchItem(editing.id, (current) => ({
                        ...current,
                        gallery: [
                          ...current.gallery,
                          {
                            src: value,
                            alt: current.title,
                          },
                        ],
                      }));
                      event.currentTarget.value = "";
                    }}
                  />
                  <AdminButton
                    type="button"
                    variant="secondary"
                    onClick={() => fileRef.current?.click()}
                  >
                    <Upload className="size-4" strokeWidth={1.5} />
                    Wgraj
                  </AdminButton>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={async (event) => {
                      const files = Array.from(event.target.files ?? []);
                      if (files.length === 0) return;
                      try {
                        const urls = await Promise.all(
                          files.map((f) => readFileAsDataUrl(f)),
                        );
                        patchItem(editing.id, (current) => ({
                          ...current,
                          gallery: [
                            ...current.gallery,
                            ...urls.map((src) => ({
                              src,
                              alt: current.title,
                            })),
                          ],
                        }));
                        setToast(`Dodano ${urls.length} zdjęć do realizacji`);
                      } catch {
                        setToast("Nie udało się wczytać zdjęcia");
                      }
                      event.target.value = "";
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-2 border-t border-[#E5DFD5] p-4">
              <AdminButton
                variant="danger"
                onClick={() => {
                  updateDocument((doc) => ({
                    ...doc,
                    realizations: doc.realizations.filter(
                      (item) => item.id !== editing.id,
                    ),
                  }));
                  setEditingId(null);
                }}
              >
                Usuń
              </AdminButton>
              <AdminButton
                className="flex-1"
                onClick={() => setEditingId(null)}
              >
                Zapisz zmiany
              </AdminButton>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
