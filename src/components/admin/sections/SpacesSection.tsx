"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminRemovableRow,
  AdminTextarea,
  LangToggle,
  StatusBadge,
  TipCard,
} from "@/components/admin/ui";
import type { SpaceId } from "@/data/spaces";
import type { CmsSpace, LocalizedString } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

function field(
  value: LocalizedString,
  locale: "pl" | "en",
  next: string,
): LocalizedString {
  return { ...value, [locale]: next };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Read failed"));
    reader.readAsDataURL(file);
  });
}

function calcLocaleCompletion(space: CmsSpace, loc: "pl" | "en"): number {
  const checks = [
    Boolean(space.name[loc]?.trim()),
    Boolean(space.subtitle[loc]?.trim()),
    Boolean(space.description[loc]?.trim()),
    (space.overview[loc] ?? []).some((p) => p.trim().length > 0),
    (space.idealFor[loc] ?? []).length > 0,
    (space.technicalSpecs[loc] ?? []).length > 0,
  ];
  const passed = checks.filter(Boolean).length;
  return Math.round((passed / checks.length) * 100);
}

export function SpacesSection() {
  const {
    draft,
    updateDocument,
    locale,
    setLocale,
    saveDraftNow,
    discard,
    setToast,
  } = useAdminDraft();
  const [activeId, setActiveId] = useState<SpaceId>(
    draft.spaces[0]?.id ?? "sala-glowna",
  );
  const galleryFileRef = useRef<HTMLInputElement>(null);

  const space = useMemo(
    () => draft.spaces.find((item) => item.id === activeId) ?? draft.spaces[0],
    [draft.spaces, activeId],
  );

  if (!space) return null;

  function patchSpace(updater: (current: CmsSpace) => CmsSpace) {
    updateDocument((doc) => ({
      ...doc,
      spaces: doc.spaces.map((item) =>
        item.id === space!.id ? updater(item) : item,
      ),
    }));
  }

  const overview = space.overview[locale] ?? [];
  const idealFor = space.idealFor[locale] ?? [];
  const technicalSpecs = space.technicalSpecs[locale] ?? [];

  return (
    <div>
      <div className="border-b border-[#E5DFD5] bg-[#FAF8F4]/95 backdrop-blur md:sticky md:top-0 md:z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs text-[#A0A7B4]">
              Przestrzenie / {space.name.pl}
            </p>
            <h1 className="font-display text-2xl font-semibold">
              {space.name[locale]}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LangToggle locale={locale} onChange={setLocale} />
            <AdminButton variant="ghost" onClick={discard}>
              Odrzuć
            </AdminButton>
            <AdminButton variant="secondary" onClick={saveDraftNow}>
              Zapisz szkic
            </AdminButton>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 px-4 pb-3 sm:px-6">
          {draft.spaces.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={cn(
                "shrink-0 rounded-[2px] px-3 py-1.5 text-sm font-medium transition-colors",
                item.id === space.id
                  ? "bg-[#121417] text-white"
                  : "text-[#5A606B] hover:bg-white",
              )}
            >
              {item.shortName.pl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[70%_30%] lg:items-start">
        <div className="space-y-5">
          <AdminCard title="Podstawowe informacje i opis">
            <div className="space-y-3">
              <AdminInput
                label="Nazwa"
                value={space.name[locale]}
                onChange={(event) =>
                  patchSpace((current) => ({
                    ...current,
                    name: field(current.name, locale, event.target.value),
                    shortName: field(
                      current.shortName,
                      locale,
                      event.target.value,
                    ),
                  }))
                }
              />
              <AdminInput
                label="Podtytuł"
                value={space.subtitle[locale]}
                onChange={(event) =>
                  patchSpace((current) => ({
                    ...current,
                    subtitle: field(
                      current.subtitle,
                      locale,
                      event.target.value,
                    ),
                  }))
                }
              />
              <AdminTextarea
                label={`Krótki opis (${space.description[locale].length} znaków)`}
                value={space.description[locale]}
                onChange={(event) =>
                  patchSpace((current) => ({
                    ...current,
                    description: field(
                      current.description,
                      locale,
                      event.target.value,
                    ),
                  }))
                }
              />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                    Akapity opisu
                  </p>
                  <AdminButton
                    variant="ghost"
                    onClick={() =>
                      patchSpace((current) => ({
                        ...current,
                        overview: {
                          ...current.overview,
                          [locale]: [...(current.overview[locale] ?? []), ""],
                        },
                      }))
                    }
                  >
                    <Plus className="size-4" strokeWidth={1.5} />
                    Dodaj akapit
                  </AdminButton>
                </div>
                {overview.map((paragraph, index) => (
                  <AdminRemovableRow
                    key={index}
                    onRemove={() =>
                      patchSpace((current) => ({
                        ...current,
                        overview: {
                          ...current.overview,
                          [locale]: (current.overview[locale] ?? []).filter(
                            (_, i) => i !== index,
                          ),
                        },
                      }))
                    }
                  >
                    <AdminTextarea
                      value={paragraph}
                      onChange={(event) =>
                        patchSpace((current) => {
                          const next = [...(current.overview[locale] ?? [])];
                          next[index] = event.target.value;
                          return {
                            ...current,
                            overview: { ...current.overview, [locale]: next },
                          };
                        })
                      }
                    />
                  </AdminRemovableRow>
                ))}
              </div>
            </div>
          </AdminCard>

          <AdminCard title="Galeria zdjęć pustej sali">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {space.gallery.map((image, index) => (
                <div
                  key={`${image.src}-${index}`}
                  className="relative overflow-hidden rounded-[2px] border border-[#E5DFD5]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={image.src}
                      alt={image.alt[locale]}
                      fill
                      unoptimized={image.src.startsWith("data:")}
                      className="object-cover"
                      sizes="180px"
                    />
                  </div>
                  <div className="flex items-center justify-between px-2 py-1.5">
                    <StatusBadge tone="muted">
                      {image.src.startsWith("data:") ? "Lokalny" : "WebP"}
                    </StatusBadge>
                    <button
                      type="button"
                      aria-label="Usuń zdjęcie"
                      className="text-[#B55336]"
                      onClick={() =>
                        patchSpace((current) => ({
                          ...current,
                          gallery: current.gallery.filter((_, i) => i !== index),
                        }))
                      }
                    >
                      <Trash2 className="size-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
              <AdminInput
                wrapperClassName="flex-1"
                label="Dodaj zdjęcie przez ścieżkę (/images/...)"
                placeholder="/images/przyklad.webp + Enter"
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  const value = event.currentTarget.value.trim();
                  if (!value) return;
                  patchSpace((current) => ({
                    ...current,
                    gallery: [
                      ...current.gallery,
                      {
                        src: value,
                        alt: {
                          pl: `${current.name.pl} — nowe zdjęcie`,
                          en: `${current.name.en} — new photo`,
                        },
                      },
                    ],
                  }));
                  event.currentTarget.value = "";
                }}
              />
              <AdminButton
                type="button"
                variant="secondary"
                onClick={() => galleryFileRef.current?.click()}
              >
                <Upload className="size-4" strokeWidth={1.5} />
                Wgraj z dysku
              </AdminButton>
              <input
                ref={galleryFileRef}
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
                    patchSpace((current) => ({
                      ...current,
                      gallery: [
                        ...current.gallery,
                        ...urls.map((src, idx) => ({
                          src,
                          alt: {
                            pl: `${current.name.pl} — ${files[idx]?.name ?? "zdjęcie"}`,
                            en: `${current.name.en} — ${files[idx]?.name ?? "photo"}`,
                          },
                        })),
                      ],
                    }));
                    setToast(`Dodano ${urls.length} zdjęć do galerii`);
                  } catch {
                    setToast("Nie udało się wczytać pliku zdjęcia");
                  }
                  event.target.value = "";
                }}
              />
            </div>
          </AdminCard>

          <AdminCard
            title="Rzuty techniczne i układy sali"
            action={
              <AdminButton
                variant="ghost"
                onClick={() =>
                  patchSpace((current) => ({
                    ...current,
                    floorPlans: [
                      ...current.floorPlans,
                      {
                        id: `plan-${Date.now()}`,
                        title: { pl: "Nowy układ", en: "New layout" },
                        capacityLabel: {
                          pl: "Konfiguracja indywidualna",
                          en: "Custom configuration",
                        },
                      },
                    ],
                  }))
                }
              >
                <Plus className="size-4" strokeWidth={1.5} />
                Dodaj układ / rzut
              </AdminButton>
            }
          >
            <div className="space-y-3">
              {space.floorPlans.map((plan, index) => (
                <div
                  key={plan.id}
                  className="space-y-3 rounded-[2px] border border-[#E5DFD5] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[11px] text-[#A0A7B4]">
                      Układ #{index + 1} · {plan.id}
                    </span>
                    <AdminButton
                      type="button"
                      variant="danger"
                      className="px-2.5 py-1.5"
                      aria-label="Usuń układ"
                      onClick={() =>
                        patchSpace((current) => ({
                          ...current,
                          floorPlans: current.floorPlans.filter(
                            (_, i) => i !== index,
                          ),
                        }))
                      }
                    >
                      <Trash2 className="size-3.5" strokeWidth={1.5} />
                    </AdminButton>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <AdminInput
                      label="Tytuł"
                      value={plan.title[locale]}
                      onChange={(event) =>
                        patchSpace((current) => {
                          const next = [...current.floorPlans];
                          next[index] = {
                            ...plan,
                            title: field(plan.title, locale, event.target.value),
                          };
                          return { ...current, floorPlans: next };
                        })
                      }
                    />
                    <AdminInput
                      label="Pojemność"
                      value={plan.capacityLabel[locale]}
                      onChange={(event) =>
                        patchSpace((current) => {
                          const next = [...current.floorPlans];
                          next[index] = {
                            ...plan,
                            capacityLabel: field(
                              plan.capacityLabel,
                              locale,
                              event.target.value,
                            ),
                          };
                          return { ...current, floorPlans: next };
                        })
                      }
                    />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <AdminInput
                      label="Notatka pod układem"
                      value={plan.note?.[locale] ?? ""}
                      placeholder="np. Układ krzeseł dopasowany do programu"
                      onChange={(event) =>
                        patchSpace((current) => {
                          const next = [...current.floorPlans];
                          next[index] = {
                            ...plan,
                            note: {
                              pl: plan.note?.pl ?? "",
                              en: plan.note?.en ?? "",
                              [locale]: event.target.value,
                            },
                          };
                          return { ...current, floorPlans: next };
                        })
                      }
                    />
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                      <AdminInput
                        wrapperClassName="flex-1"
                        label="Plik rzutu (PNG / JPG / WebP)"
                        value={
                          plan.imageSrc?.startsWith("data:")
                            ? "[wgrany plik lokalny]"
                            : (plan.imageSrc ?? "")
                        }
                        placeholder="/images/rzuty/sala-teatralny.webp"
                        onChange={(event) =>
                          patchSpace((current) => {
                            const next = [...current.floorPlans];
                            next[index] = {
                              ...plan,
                              imageSrc: event.target.value.trim() || undefined,
                            };
                            return { ...current, floorPlans: next };
                          })
                        }
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#E5DFD5] bg-white px-3 py-2 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#F3EFE7]">
                        <Upload className="size-4" strokeWidth={1.5} />
                        <span className="sm:sr-only">Wgraj rzut</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (event) => {
                            const file = event.target.files?.[0];
                            if (!file) return;
                            try {
                              const dataUrl = await readFileAsDataUrl(file);
                              patchSpace((current) => {
                                const next = [...current.floorPlans];
                                next[index] = {
                                  ...plan,
                                  imageSrc: dataUrl,
                                  imageAlt: plan.title,
                                };
                                return { ...current, floorPlans: next };
                              });
                              setToast("Dodano grafikę rzutu");
                            } catch {
                              setToast("Nie udało się wczytać pliku rzutu");
                            }
                            event.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  {plan.imageSrc ? (
                    <div className="relative h-28 w-44 overflow-hidden rounded-[2px] border border-[#E5DFD5] bg-[#121417]">
                      <Image
                        src={plan.imageSrc}
                        alt={plan.title[locale]}
                        fill
                        unoptimized={plan.imageSrc.startsWith("data:")}
                        className="object-contain p-1"
                        sizes="176px"
                      />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </AdminCard>

          <AdminCard
            title="Idealna przestrzeń / dopełnienie"
            action={
              <AdminButton
                variant="ghost"
                onClick={() =>
                  patchSpace((current) => ({
                    ...current,
                    idealFor: {
                      ...current.idealFor,
                      [locale]: [
                        ...(current.idealFor[locale] ?? []),
                        locale === "pl" ? "Nowy format" : "New format",
                      ],
                    },
                  }))
                }
              >
                <Plus className="size-4" strokeWidth={1.5} />
                Dodaj
              </AdminButton>
            }
          >
            <div className="space-y-2">
              {idealFor.map((chip, index) => (
                <AdminRemovableRow
                  key={index}
                  onRemove={() =>
                    patchSpace((current) => ({
                      ...current,
                      idealFor: {
                        ...current.idealFor,
                        [locale]: (current.idealFor[locale] ?? []).filter(
                          (_, i) => i !== index,
                        ),
                      },
                    }))
                  }
                >
                  <AdminInput
                    value={chip}
                    onChange={(event) =>
                      patchSpace((current) => {
                        const next = [...(current.idealFor[locale] ?? [])];
                        next[index] = event.target.value;
                        return {
                          ...current,
                          idealFor: { ...current.idealFor, [locale]: next },
                        };
                      })
                    }
                  />
                </AdminRemovableRow>
              ))}
            </div>
          </AdminCard>

          <AdminCard
            title="Informacje techniczne"
            action={
              <AdminButton
                variant="ghost"
                onClick={() =>
                  patchSpace((current) => ({
                    ...current,
                    technicalSpecs: {
                      ...current.technicalSpecs,
                      [locale]: [
                        ...(current.technicalSpecs[locale] ?? []),
                        locale === "pl" ? "Nowy parametr" : "New parameter",
                      ],
                    },
                  }))
                }
              >
                <Plus className="size-4" strokeWidth={1.5} />
                Dodaj parametr
              </AdminButton>
            }
          >
            <div className="space-y-2">
              {technicalSpecs.map((spec, index) => (
                <AdminRemovableRow
                  key={index}
                  onRemove={() =>
                    patchSpace((current) => ({
                      ...current,
                      technicalSpecs: {
                        ...current.technicalSpecs,
                        [locale]: (current.technicalSpecs[locale] ?? []).filter(
                          (_, i) => i !== index,
                        ),
                      },
                    }))
                  }
                >
                  <AdminInput
                    value={spec}
                    onChange={(event) =>
                      patchSpace((current) => {
                        const next = [
                          ...(current.technicalSpecs[locale] ?? []),
                        ];
                        next[index] = event.target.value;
                        return {
                          ...current,
                          technicalSpecs: {
                            ...current.technicalSpecs,
                            [locale]: next,
                          },
                        };
                      })
                    }
                  />
                </AdminRemovableRow>
              ))}
            </div>
          </AdminCard>
        </div>

        <div className="space-y-4 lg:sticky lg:top-28">
          <AdminCard title="Status i widoczność">
            <div className="space-y-3 text-sm">
              <StatusBadge tone={space.visible ? "green" : "muted"}>
                {space.visible ? "Opublikowano" : "Ukryte"}
              </StatusBadge>
              <label className="flex items-center justify-between gap-3">
                <span>Widoczna na stronie</span>
                <input
                  type="checkbox"
                  checked={space.visible}
                  onChange={(event) =>
                    patchSpace((current) => ({
                      ...current,
                      visible: event.target.checked,
                    }))
                  }
                />
              </label>
              <p className="font-mono-label text-xs text-[#A0A7B4]">
                slug: /przestrzenie/{space.id}
              </p>
              <p className="font-mono-label text-xs text-[#5A606B]">
                PL: {calcLocaleCompletion(space, "pl")}% · EN:{" "}
                {calcLocaleCompletion(space, "en")}%
              </p>
            </div>
          </AdminCard>

          <AdminCard title="Szybki podgląd kafelka">
            <div className="overflow-hidden rounded-[2px] border border-[#E5DFD5]">
              <div className="relative aspect-[16/10]">
                <Image
                  src={space.image.src}
                  alt={space.image.alt[locale]}
                  fill
                  unoptimized={space.image.src.startsWith("data:")}
                  className="object-cover"
                  sizes="280px"
                />
              </div>
              <div className="p-3">
                <p className="font-display text-lg font-semibold">
                  {space.name[locale]}
                </p>
                <p className="mt-1 line-clamp-3 text-sm text-[#5A606B]">
                  {space.description[locale]}
                </p>
              </div>
            </div>
          </AdminCard>

          <TipCard>
            <p className="font-semibold text-[#121417]">Wskazówka redakcyjna</p>
            <p className="mt-2">
              Na stronie przestrzeni pokazujemy puste sale — bez ludzi na
              zdjęciach. Dla Kawiarni pamiętaj o wymogach Sanepidu przy opisie
              cateringu i zaplecza.
            </p>
          </TipCard>
        </div>
      </div>
    </div>
  );
}
