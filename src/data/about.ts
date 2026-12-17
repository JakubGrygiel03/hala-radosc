/**
 * Ścieżki mediów dla /o-nas (treści tekstowe: `src/data/i18n/messages.ts`).
 */

export const aboutChapter = {
  image: {
    src: "/images/archiwum/hala-przed-remontem.webp",
    alt: "Hala Radość przed remontem — historyczne wnętrze wręgowni",
    altEn: "Hala Radość before renovation — historic frame-shop interior",
  },
} as const;

/** Para „Przed / Dziś” — ta sama perspektywa w stronę sceny. */
export const aboutBeforeAfter = {
  before: {
    src: "/images/archiwum/remont-01.webp",
    alt: "Hala przed remontem — puste wnętrze w stronę przyszłej sceny",
    altEn: "Hall before renovation — empty interior looking toward the future stage",
  },
  after: {
    src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
    alt: "Sala koncertowa dziś — widok na scenę i rzędy krzeseł",
    altEn: "Concert hall today — view of the stage and seating",
  },
} as const;

/** Galeria przemiany: remont-01 … remont-13 (CMS + lightbox). */
export const archivePhotos = [
  {
    src: "/images/archiwum/remont-01.webp",
    alt: "Hala przed remontem — puste wnętrze w stronę przyszłej sceny",
    altEn: "Hall before renovation — empty interior looking toward the future stage",
  },
  {
    src: "/images/archiwum/remont-02.webp",
    alt: "Remont — odsłonięta konstrukcja i prace budowlane",
    altEn: "Renovation — exposed structure and construction works",
  },
  {
    src: "/images/archiwum/remont-03.webp",
    alt: "Remont — porządkowanie przestrzeni hali",
    altEn: "Renovation — clearing the hall space",
  },
  {
    src: "/images/archiwum/remont-04.webp",
    alt: "Remont — prace przy ścianach i instalacji",
    altEn: "Renovation — wall and installation works",
  },
  {
    src: "/images/archiwum/remont-05.webp",
    alt: "Remont — postęp w środkowej części hali",
    altEn: "Renovation — progress in the middle of the hall",
  },
  {
    src: "/images/archiwum/remont-06.webp",
    alt: "Remont — przygotowanie strefy scenicznej",
    altEn: "Renovation — preparing the stage area",
  },
  {
    src: "/images/archiwum/remont-07.webp",
    alt: "Remont — montaż elementów wykończeniowych",
    altEn: "Renovation — installing finishing elements",
  },
  {
    src: "/images/archiwum/remont-08.webp",
    alt: "Remont — coraz bardziej uporządkowane wnętrze",
    altEn: "Renovation — increasingly ordered interior",
  },
  {
    src: "/images/archiwum/remont-09.webp",
    alt: "Remont — zaawansowane prace wykończeniowe",
    altEn: "Renovation — advanced finishing works",
  },
  {
    src: "/images/archiwum/remont-10.webp",
    alt: "Remont — przestrzeń zbliża się do finalnego kształtu",
    altEn: "Renovation — space nearing its final form",
  },
  {
    src: "/images/archiwum/remont-11.webp",
    alt: "Remont — prace w końcowej fazie adaptacji",
    altEn: "Renovation — late-stage adaptation works",
  },
  {
    src: "/images/archiwum/remont-12.webp",
    alt: "Remont — niemal gotowa sala z oświetleniem",
    altEn: "Renovation — nearly finished hall with lighting",
  },
  {
    src: "/images/archiwum/remont-13.webp",
    alt: "Remont — prace przy scenie z rusztowaniem",
    altEn: "Renovation — stage area works with scaffolding still in place",
  },
];

/** Gotowa sala — zamyka lightbox przemiany. */
export const aboutFinishedHall = {
  src: "/images/przestrzenie/sala-glowna/sala-koncertowa-1.webp",
  alt: "Sala koncertowa dziś — widok na scenę i rzędy krzeseł",
  altEn: "Concert hall today — view of the stage and seating",
} as const;
