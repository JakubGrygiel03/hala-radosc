"use client";

import { Plus } from "lucide-react";
import { useAdminDraft } from "@/components/admin/AdminDraftContext";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminRemovableRow,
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

export function HomeAboutSection() {
  const {
    draft,
    updateDocument,
    locale,
    setLocale,
    saveDraftNow,
    discard,
  } = useAdminDraft();

  return (
    <div className="space-y-6 p-4 sm:p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">
            Strona główna i O nas
          </h1>
          <p className="mt-1 text-sm text-[#5A606B]">
            Hero, Poznaj nas, sekcje głównej oraz historia i przewagi.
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

      <AdminCard title="Hero">
        <div className="space-y-3">
          <AdminInput
            label="Badge"
            value={draft.home.hero.badge[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  hero: {
                    ...doc.home.hero,
                    badge: field(doc.home.hero.badge, locale, event.target.value),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Nagłówek"
            value={draft.home.hero.title[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  hero: {
                    ...doc.home.hero,
                    title: field(doc.home.hero.title, locale, event.target.value),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Lead"
            value={draft.home.hero.subtitle[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  hero: {
                    ...doc.home.hero,
                    subtitle: field(
                      doc.home.hero.subtitle,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <AdminInput
              label="CTA główne"
              value={draft.home.hero.primaryCta[locale]}
              onChange={(event) =>
                updateDocument((doc) => ({
                  ...doc,
                  home: {
                    ...doc.home,
                    hero: {
                      ...doc.home.hero,
                      primaryCta: field(
                        doc.home.hero.primaryCta,
                        locale,
                        event.target.value,
                      ),
                    },
                  },
                }))
              }
            />
            <AdminInput
              label="CTA drugie"
              value={draft.home.hero.secondaryCta[locale]}
              onChange={(event) =>
                updateDocument((doc) => ({
                  ...doc,
                  home: {
                    ...doc.home,
                    hero: {
                      ...doc.home.hero,
                      secondaryCta: field(
                        doc.home.hero.secondaryCta,
                        locale,
                        event.target.value,
                      ),
                    },
                  },
                }))
              }
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Poznaj nas!">
        <div className="space-y-3">
          <AdminInput
            label="Tytuł"
            value={draft.home.aboutIntro.title[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  aboutIntro: {
                    ...doc.home.aboutIntro,
                    title: field(
                      doc.home.aboutIntro.title,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Akapit 1"
            value={draft.home.aboutIntro.p1[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  aboutIntro: {
                    ...doc.home.aboutIntro,
                    p1: field(
                      doc.home.aboutIntro.p1,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Akapit 2"
            value={draft.home.aboutIntro.p2[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  aboutIntro: {
                    ...doc.home.aboutIntro,
                    p2: field(
                      doc.home.aboutIntro.p2,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Nagłówki sekcji na głównej">
        <div className="grid gap-3 sm:grid-cols-2">
          <AdminInput
            label="Przestrzenie — tytuł"
            value={draft.home.spacesGrid.title[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  spacesGrid: {
                    ...doc.home.spacesGrid,
                    title: field(
                      doc.home.spacesGrid.title,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <AdminInput
            label="Realizacje — tytuł"
            value={draft.home.realizationsPreview.title[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  realizationsPreview: {
                    ...doc.home.realizationsPreview,
                    title: field(
                      doc.home.realizationsPreview.title,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Przestrzenie — opis"
            value={draft.home.spacesGrid.description[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  spacesGrid: {
                    ...doc.home.spacesGrid,
                    description: field(
                      doc.home.spacesGrid.description,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
          <AdminTextarea
            label="Realizacje — opis"
            value={draft.home.realizationsPreview.description[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                home: {
                  ...doc.home,
                  realizationsPreview: {
                    ...doc.home.realizationsPreview,
                    description: field(
                      doc.home.realizationsPreview.description,
                      locale,
                      event.target.value,
                    ),
                  },
                },
              }))
            }
          />
        </div>
      </AdminCard>

      <AdminCard title="Strona /o-nas">
        <div className="space-y-3">
          <AdminInput
            label="Tytuł strony"
            value={draft.about.pageTitle[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  pageTitle: field(
                    doc.about.pageTitle,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminTextarea
            label="Lead"
            value={draft.about.pageLead[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  pageLead: field(
                    doc.about.pageLead,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminInput
            label="Rozdział — tytuł"
            value={draft.about.chapterTitle[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  chapterTitle: field(
                    doc.about.chapterTitle,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminTextarea
            label="Rozdział — treść"
            value={draft.about.chapterBody[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  chapterBody: field(
                    doc.about.chapterBody,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminInput
            label="Historia — tytuł"
            value={draft.about.historyTitle[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  historyTitle: field(
                    doc.about.historyTitle,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                Akapity historii
              </p>
              <AdminButton
                variant="ghost"
                onClick={() =>
                  updateDocument((doc) => ({
                    ...doc,
                    about: {
                      ...doc.about,
                      historyParagraphs: {
                        ...doc.about.historyParagraphs,
                        [locale]: [
                          ...(doc.about.historyParagraphs[locale] ?? []),
                          "",
                        ],
                      },
                    },
                  }))
                }
              >
                <Plus className="size-4" strokeWidth={1.5} />
                Dodaj akapit
              </AdminButton>
            </div>
            {(draft.about.historyParagraphs[locale] ?? []).map(
              (paragraph, index) => (
                <AdminRemovableRow
                  key={index}
                  onRemove={() =>
                    updateDocument((doc) => ({
                      ...doc,
                      about: {
                        ...doc.about,
                        historyParagraphs: {
                          ...doc.about.historyParagraphs,
                          [locale]: (
                            doc.about.historyParagraphs[locale] ?? []
                          ).filter((_, i) => i !== index),
                        },
                      },
                    }))
                  }
                >
                  <AdminTextarea
                    value={paragraph}
                    onChange={(event) =>
                      updateDocument((doc) => {
                        const next = [
                          ...(doc.about.historyParagraphs[locale] ?? []),
                        ];
                        next[index] = event.target.value;
                        return {
                          ...doc,
                          about: {
                            ...doc.about,
                            historyParagraphs: {
                              ...doc.about.historyParagraphs,
                              [locale]: next,
                            },
                          },
                        };
                      })
                    }
                  />
                </AdminRemovableRow>
              ),
            )}
          </div>

          <AdminTextarea
            label="Wizja"
            value={draft.about.visionBody[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                about: {
                  ...doc.about,
                  visionBody: field(
                    doc.about.visionBody,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
                Przewagi
              </p>
              <AdminButton
                variant="ghost"
                onClick={() =>
                  updateDocument((doc) => ({
                    ...doc,
                    about: {
                      ...doc.about,
                      highlights: {
                        ...doc.about.highlights,
                        [locale]: [
                          ...(doc.about.highlights[locale] ?? []),
                          locale === "pl" ? "Nowa przewaga" : "New highlight",
                        ],
                      },
                    },
                  }))
                }
              >
                <Plus className="size-4" strokeWidth={1.5} />
                Dodaj
              </AdminButton>
            </div>
            {(draft.about.highlights[locale] ?? []).map((item, index) => (
              <AdminRemovableRow
                key={index}
                onRemove={() =>
                  updateDocument((doc) => ({
                    ...doc,
                    about: {
                      ...doc.about,
                      highlights: {
                        ...doc.about.highlights,
                        [locale]: (doc.about.highlights[locale] ?? []).filter(
                          (_, i) => i !== index,
                        ),
                      },
                    },
                  }))
                }
              >
                <AdminInput
                  value={item}
                  onChange={(event) =>
                    updateDocument((doc) => {
                      const next = [...(doc.about.highlights[locale] ?? [])];
                      next[index] = event.target.value;
                      return {
                        ...doc,
                        about: {
                          ...doc.about,
                          highlights: {
                            ...doc.about.highlights,
                            [locale]: next,
                          },
                        },
                      };
                    })
                  }
                />
              </AdminRemovableRow>
            ))}
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Konfigurator — nagłówki">
        <div className="space-y-3">
          <AdminInput
            label="Nagłówek"
            value={draft.inquiry.heading[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                inquiry: {
                  ...doc.inquiry,
                  heading: field(
                    doc.inquiry.heading,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
          <AdminTextarea
            label="Opis"
            value={draft.inquiry.description[locale]}
            onChange={(event) =>
              updateDocument((doc) => ({
                ...doc,
                inquiry: {
                  ...doc.inquiry,
                  description: field(
                    doc.inquiry.description,
                    locale,
                    event.target.value,
                  ),
                },
              }))
            }
          />
        </div>
      </AdminCard>
    </div>
  );
}
