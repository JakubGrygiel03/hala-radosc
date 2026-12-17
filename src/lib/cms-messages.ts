import { getMessages, type Locale, type Messages } from "@/data/i18n";
import type { SpaceId } from "@/data/spaces";
import type {
  CmsDocument,
  LocalizedString,
  LocalizedStringArray,
} from "@/lib/cms-types";

export function localize(value: LocalizedString, locale: Locale): string {
  return value[locale] || value.pl || "";
}

export function localizeArr(
  value: LocalizedStringArray,
  locale: Locale,
): string[] {
  return value[locale]?.length ? value[locale] : value.pl;
}

export function buildMessagesFromCms(
  doc: CmsDocument,
  locale: Locale,
): Messages {
  const base = structuredClone(getMessages(locale));

  base.common.venueName = doc.contact.venueName;
  base.common.districtLine = doc.contact.districtLine;

  base.home.hero = {
    badge: localize(doc.home.hero.badge, locale),
    title: localize(doc.home.hero.title, locale),
    subtitle: localize(doc.home.hero.subtitle, locale),
    primaryCta: localize(doc.home.hero.primaryCta, locale),
    secondaryCta: localize(doc.home.hero.secondaryCta, locale),
  };

  base.home.aboutIntro = {
    title: localize(doc.home.aboutIntro.title, locale),
    p1: localize(doc.home.aboutIntro.p1, locale),
    p2: localize(doc.home.aboutIntro.p2, locale),
    cta: localize(doc.home.aboutIntro.cta, locale),
    imageAlt: localize(doc.home.aboutIntro.imageAlt, locale),
  };

  base.home.spacesGrid = {
    title: localize(doc.home.spacesGrid.title, locale),
    description: localize(doc.home.spacesGrid.description, locale),
    exploreCta: localize(doc.home.spacesGrid.exploreCta, locale),
  };

  base.home.realizationsPreview = {
    title: localize(doc.home.realizationsPreview.title, locale),
    description: localize(doc.home.realizationsPreview.description, locale),
    cta: localize(doc.home.realizationsPreview.cta, locale),
  };

  base.about = {
    ...base.about,
    pageBadge: localize(doc.about.pageBadge, locale),
    pageTitle: localize(doc.about.pageTitle, locale),
    pageLead: localize(doc.about.pageLead, locale),
    chapterTitle: localize(doc.about.chapterTitle, locale),
    chapterBody: localize(doc.about.chapterBody, locale),
    chapterImageAlt: localize(doc.about.chapterImageAlt, locale),
    historyTitle: localize(doc.about.historyTitle, locale),
    historyParagraphs: localizeArr(doc.about.historyParagraphs, locale),
    visionTitle: localize(doc.about.visionTitle, locale),
    visionBody: localize(doc.about.visionBody, locale),
    sundayNote: localize(doc.about.sundayNote, locale),
    archiveTitle: localize(doc.about.archiveTitle, locale),
    archiveLead: localize(doc.about.archiveLead, locale),
    highlightsTitle: localize(doc.about.highlightsTitle, locale),
    highlights: localizeArr(doc.about.highlights, locale),
    ctaTitle: localize(doc.about.ctaTitle, locale),
    ctaBody: localize(doc.about.ctaBody, locale),
    ctaSpaces: localize(doc.about.ctaSpaces, locale),
    ctaInquiry: localize(doc.about.ctaInquiry, locale),
  };

  base.location = {
    title: localize(doc.location.title, locale),
    lead: localize(doc.location.lead, locale),
    driversLabel: localize(doc.location.driversLabel, locale),
    drivers: localize(doc.location.drivers, locale),
    transitLabel: localize(doc.location.transitLabel, locale),
    transit: localize(doc.location.transit, locale),
    parkingLabel: localize(doc.location.parkingLabel, locale),
    parking: localize(doc.location.parking, locale),
    openMaps: localize(doc.location.openMaps, locale),
    mapIframeTitle: localize(doc.location.mapIframeTitle, locale),
    faqTitle: localize(doc.location.faqTitle, locale),
  };

  base.footer = {
    ...base.footer,
    blurb: localize(doc.footer.blurb, locale),
    addressFull: localize(doc.footer.addressFull, locale),
    copyright: localize(doc.footer.copyright, locale),
  };

  base.privacy = {
    title: localize(doc.privacy.title, locale),
    intro: localize(doc.privacy.intro, locale),
    whatDataTitle: localize(doc.privacy.whatDataTitle, locale),
    whatDataBody: localize(doc.privacy.whatDataBody, locale),
    purposeTitle: localize(doc.privacy.purposeTitle, locale),
    purposeBody: localize(doc.privacy.purposeBody, locale),
    basisTitle: localize(doc.privacy.basisTitle, locale),
    basisBody: localize(doc.privacy.basisBody, locale),
    rightsTitle: localize(doc.privacy.rightsTitle, locale),
    rightsBody: localize(doc.privacy.rightsBody, locale),
    disclaimer: localize(doc.privacy.disclaimer, locale),
  };

  base.inquiry = {
    ...base.inquiry,
    heading: localize(doc.inquiry.heading, locale),
    description: localize(doc.inquiry.description, locale),
  };

  base.spacesPage = {
    heroTitle: localize(doc.spacesPage.heroTitle, locale),
    heroSubtitle: localize(doc.spacesPage.heroSubtitle, locale),
    heroMeta: localize(doc.spacesPage.heroMeta, locale),
    exploreDetails: localize(doc.spacesPage.exploreDetails, locale),
  };

  base.realizationsPage = {
    heroTitle: localize(doc.realizationsPage.heroTitle, locale),
    heroSubtitle: localize(doc.realizationsPage.heroSubtitle, locale),
    heroMeta: localize(doc.realizationsPage.heroMeta, locale),
  };

  base.kontakt = {
    title: localize(doc.kontakt.title, locale),
    subtitle: localize(doc.kontakt.subtitle, locale),
    sectionTitle: localize(doc.kontakt.sectionTitle, locale),
    faqTitle: localize(doc.kontakt.faqTitle, locale),
    toWynajem: localize(doc.kontakt.toWynajem, locale),
    toDirections: localize(doc.kontakt.toDirections, locale),
    email: localize(doc.kontakt.email, locale),
    phone: localize(doc.kontakt.phone, locale),
    address: localize(doc.kontakt.address, locale),
  };

  base.wynajem = {
    title: localize(doc.wynajem.title, locale),
    subtitle: localize(doc.wynajem.subtitle, locale),
    fillInquiry: localize(doc.wynajem.fillInquiry, locale),
    callUs: localize(doc.wynajem.callUs, locale),
    email: localize(doc.wynajem.email, locale),
    phone: localize(doc.wynajem.phone, locale),
    address: localize(doc.wynajem.address, locale),
    districtMeta: localize(doc.wynajem.districtMeta, locale),
    bottomLead: localize(doc.wynajem.bottomLead, locale),
    toKontaktFaq: localize(doc.wynajem.toKontaktFaq, locale),
    toDirections: localize(doc.wynajem.toDirections, locale),
  };

  const spaceContent = { ...base.spaceContent };
  for (const space of doc.spaces) {
    spaceContent[space.id as SpaceId] = {
      name: localize(space.name, locale),
      shortName: localize(space.shortName, locale),
      subtitle: localize(space.subtitle, locale),
      description: localize(space.description, locale),
      overview: localizeArr(space.overview, locale),
      idealFor: localizeArr(space.idealFor, locale),
      technicalSpecs: localizeArr(space.technicalSpecs, locale),
      floorPlans: space.floorPlans.map((plan) => ({
        id: plan.id,
        title: localize(plan.title, locale),
        capacityLabel: localize(plan.capacityLabel, locale),
        note: plan.note ? localize(plan.note, locale) : undefined,
        layoutFallbackNote:
          locale === "en"
            ? "We will tailor the room layout to your event."
            : "Ustawienie sali dopasujemy indywidualnie do charakteru Twojego wydarzenia.",
      })),
    };
  }
  base.spaceContent = spaceContent;

  const faq: Messages["faq"] = {};
  for (const item of [...doc.faq].sort((a, b) => a.order - b.order)) {
    faq[item.id] = {
      question: localize(item.question, locale),
      answer: localize(item.answer, locale),
    };
  }
  base.faq = faq;

  const items: Messages["realizations"]["items"] = {};
  for (const item of doc.realizations) {
    items[item.id] = {
      title: localize(item.title, locale),
      summary: localize(item.summary, locale),
      fullDescription: localize(item.fullDescription, locale),
      categoryLabel: localize(item.categoryLabel, locale),
      zones: item.zones,
      format: localize(item.format, locale),
      scale: localize(item.scale, locale),
    };
  }
  base.realizations = {
    ...base.realizations,
    items,
  };

  return base;
}
