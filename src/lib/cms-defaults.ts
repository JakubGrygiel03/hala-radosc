import { aboutChapter, archivePhotos } from "@/data/about";
import { contact } from "@/data/contact";
import { faqItems } from "@/data/faq";
import { messages } from "@/data/i18n";
import { realizations } from "@/data/realizations";
import { spaces, type SpaceId } from "@/data/spaces";
import type {
  CmsDocument,
  CmsFaqItem,
  CmsRealization,
  CmsSpace,
  LocalizedString,
  LocalizedStringArray,
} from "@/lib/cms-types";

function L(pl: string, en: string): LocalizedString {
  return { pl, en };
}

function LA(pl: string[], en: string[]): LocalizedStringArray {
  return { pl, en };
}

function buildSpaces(): CmsSpace[] {
  return spaces.map((space) => {
    const pl = messages.pl.spaceContent[space.id];
    const en = messages.en.spaceContent[space.id];
    return {
      id: space.id,
      visible: true,
      order: space.order,
      image: {
        src: space.image.src,
        alt: L(space.image.alt, space.image.altEn ?? space.image.alt),
      },
      gallery: space.gallery.map((img) => ({
        src: img.src,
        alt: L(img.alt, img.altEn ?? img.alt),
        caption: img.caption ? L(img.caption, img.caption) : undefined,
      })),
      sanitaryGallery: (space.sanitaryGallery ?? []).map((img) => ({
        src: img.src,
        alt: L(img.alt, img.altEn ?? img.alt),
        caption: img.caption ? L(img.caption, img.caption) : undefined,
      })),
      name: L(pl.name, en.name),
      shortName: L(pl.shortName, en.shortName),
      subtitle: L(pl.subtitle, en.subtitle),
      description: L(pl.description, en.description),
      overview: LA(pl.overview, en.overview),
      idealFor: LA(pl.idealFor, en.idealFor),
      technicalSpecs: LA(pl.technicalSpecs, en.technicalSpecs),
      floorPlans: space.floorPlans.map((plan) => {
        const plPlan = pl.floorPlans.find((p) => p.id === plan.id);
        const enPlan = en.floorPlans.find((p) => p.id === plan.id);
        return {
          id: plan.id,
          title: L(plPlan?.title ?? plan.title, enPlan?.title ?? plan.title),
          capacityLabel: L(
            plPlan?.capacityLabel ?? plan.capacityLabel,
            enPlan?.capacityLabel ?? plan.capacityLabel,
          ),
          note:
            plPlan?.note || enPlan?.note || plan.note
              ? L(plPlan?.note ?? plan.note ?? "", enPlan?.note ?? plan.note ?? "")
              : undefined,
          imageSrc: plan.imageSrc,
          imageAlt: plan.imageAlt
            ? L(plan.imageAlt, plan.imageAltEn ?? plan.imageAlt)
            : undefined,
        };
      }),
    };
  });
}

function buildRealizations(): CmsRealization[] {
  return realizations.map((item) => {
    const pl = messages.pl.realizations.items[item.id];
    const en = messages.en.realizations.items[item.id];
    return {
      id: item.id,
      category: item.category,
      inquiryEventType: item.inquiryEventType,
      title: L(pl?.title ?? item.title, en?.title ?? item.title),
      summary: L(pl?.summary ?? item.summary, en?.summary ?? item.summary),
      fullDescription: L(
        pl?.fullDescription ?? item.fullDescription,
        en?.fullDescription ?? item.fullDescription,
      ),
      categoryLabel: L(
        pl?.categoryLabel ?? item.categoryLabel,
        en?.categoryLabel ?? item.categoryLabel,
      ),
      format: L(pl?.format ?? item.format, en?.format ?? item.format),
      scale: L(pl?.scale ?? item.scale, en?.scale ?? item.scale),
      zones: [...item.zones],
      coverSrc: item.image.src,
      gallery: item.gallery.map((img) => ({
        src: img.src,
        alt: L(img.alt, img.alt),
        caption: img.caption ? L(img.caption, img.caption) : undefined,
      })),
    };
  });
}

function buildFaq(): CmsFaqItem[] {
  return faqItems.map((item, index) => {
    const pl = messages.pl.faq[item.id];
    const en = messages.en.faq[item.id];
    return {
      id: item.id,
      order: index + 1,
      question: L(pl?.question ?? item.question, en?.question ?? item.question),
      answer: L(pl?.answer ?? item.answer, en?.answer ?? item.answer),
    };
  });
}

export function buildDefaultCmsDocument(): CmsDocument {
  const pl = messages.pl;
  const en = messages.en;

  return {
    version: 1,
    updatedAt: new Date(0).toISOString(),
    contact: {
      venueName: contact.venueName,
      districtLine: contact.districtLine,
      email: contact.email,
      phone: contact.phone,
      phoneDisplay: contact.phoneDisplay,
      address: { ...contact.address },
      social: {
        facebook: { ...contact.social.facebook },
        instagram: { ...contact.social.instagram },
      },
      maps: { ...contact.maps },
      responseTime: contact.responseTime,
      siteUrl: contact.siteUrl,
    },
    home: {
      hero: {
        badge: L(pl.home.hero.badge, en.home.hero.badge),
        title: L(pl.home.hero.title, en.home.hero.title),
        subtitle: L(pl.home.hero.subtitle, en.home.hero.subtitle),
        primaryCta: L(pl.home.hero.primaryCta, en.home.hero.primaryCta),
        secondaryCta: L(pl.home.hero.secondaryCta, en.home.hero.secondaryCta),
      },
      aboutIntro: {
        title: L(pl.home.aboutIntro.title, en.home.aboutIntro.title),
        p1: L(pl.home.aboutIntro.p1, en.home.aboutIntro.p1),
        p2: L(pl.home.aboutIntro.p2, en.home.aboutIntro.p2),
        cta: L(pl.home.aboutIntro.cta, en.home.aboutIntro.cta),
        imageAlt: L(pl.home.aboutIntro.imageAlt, en.home.aboutIntro.imageAlt),
        imageSrc: "/images/home/poznaj-nas.webp",
      },
      spacesGrid: {
        title: L(pl.home.spacesGrid.title, en.home.spacesGrid.title),
        description: L(
          pl.home.spacesGrid.description,
          en.home.spacesGrid.description,
        ),
        exploreCta: L(
          pl.home.spacesGrid.exploreCta,
          en.home.spacesGrid.exploreCta,
        ),
      },
      realizationsPreview: {
        title: L(
          pl.home.realizationsPreview.title,
          en.home.realizationsPreview.title,
        ),
        description: L(
          pl.home.realizationsPreview.description,
          en.home.realizationsPreview.description,
        ),
        cta: L(pl.home.realizationsPreview.cta, en.home.realizationsPreview.cta),
      },
    },
    about: {
      pageBadge: L(pl.about.pageBadge, en.about.pageBadge),
      pageTitle: L(pl.about.pageTitle, en.about.pageTitle),
      pageLead: L(pl.about.pageLead, en.about.pageLead),
      chapterTitle: L(pl.about.chapterTitle, en.about.chapterTitle),
      chapterBody: L(pl.about.chapterBody, en.about.chapterBody),
      chapterImageAlt: L(
        aboutChapter.image.alt,
        aboutChapter.image.altEn ?? en.about.chapterImageAlt,
      ),
      chapterImageSrc: aboutChapter.image.src,
      historyTitle: L(pl.about.historyTitle, en.about.historyTitle),
      historyParagraphs: LA(
        [...pl.about.historyParagraphs],
        [...en.about.historyParagraphs],
      ),
      visionTitle: L(pl.about.visionTitle, en.about.visionTitle),
      visionBody: L(pl.about.visionBody, en.about.visionBody),
      sundayNote: L(pl.about.sundayNote, en.about.sundayNote),
      archiveTitle: L(pl.about.archiveTitle, en.about.archiveTitle),
      archiveLead: L(pl.about.archiveLead, en.about.archiveLead),
      highlightsTitle: L(pl.about.highlightsTitle, en.about.highlightsTitle),
      highlights: LA([...pl.about.highlights], [...en.about.highlights]),
      ctaTitle: L(pl.about.ctaTitle, en.about.ctaTitle),
      ctaBody: L(pl.about.ctaBody, en.about.ctaBody),
      ctaSpaces: L(pl.about.ctaSpaces, en.about.ctaSpaces),
      ctaInquiry: L(pl.about.ctaInquiry, en.about.ctaInquiry),
    },
    location: {
      title: L(pl.location.title, en.location.title),
      lead: L(pl.location.lead, en.location.lead),
      driversLabel: L(pl.location.driversLabel, en.location.driversLabel),
      drivers: L(pl.location.drivers, en.location.drivers),
      transitLabel: L(pl.location.transitLabel, en.location.transitLabel),
      transit: L(pl.location.transit, en.location.transit),
      parkingLabel: L(pl.location.parkingLabel, en.location.parkingLabel),
      parking: L(pl.location.parking, en.location.parking),
      openMaps: L(pl.location.openMaps, en.location.openMaps),
      mapIframeTitle: L(pl.location.mapIframeTitle, en.location.mapIframeTitle),
      faqTitle: L(pl.location.faqTitle, en.location.faqTitle),
    },
    footer: {
      blurb: L(pl.footer.blurb, en.footer.blurb),
      addressFull: L(pl.footer.addressFull, en.footer.addressFull),
      copyright: L(pl.footer.copyright, en.footer.copyright),
    },
    privacy: {
      title: L(pl.privacy.title, en.privacy.title),
      intro: L(pl.privacy.intro, en.privacy.intro),
      whatDataTitle: L(pl.privacy.whatDataTitle, en.privacy.whatDataTitle),
      whatDataBody: L(pl.privacy.whatDataBody, en.privacy.whatDataBody),
      purposeTitle: L(pl.privacy.purposeTitle, en.privacy.purposeTitle),
      purposeBody: L(pl.privacy.purposeBody, en.privacy.purposeBody),
      basisTitle: L(pl.privacy.basisTitle, en.privacy.basisTitle),
      basisBody: L(pl.privacy.basisBody, en.privacy.basisBody),
      rightsTitle: L(pl.privacy.rightsTitle, en.privacy.rightsTitle),
      rightsBody: L(pl.privacy.rightsBody, en.privacy.rightsBody),
      disclaimer: L(pl.privacy.disclaimer, en.privacy.disclaimer),
    },
    inquiry: {
      heading: L(pl.inquiry.heading, en.inquiry.heading),
      description: L(pl.inquiry.description, en.inquiry.description),
    },
    spacesPage: {
      heroTitle: L(pl.spacesPage.heroTitle, en.spacesPage.heroTitle),
      heroSubtitle: L(pl.spacesPage.heroSubtitle, en.spacesPage.heroSubtitle),
      heroMeta: L(pl.spacesPage.heroMeta, en.spacesPage.heroMeta),
      exploreDetails: L(
        pl.spacesPage.exploreDetails,
        en.spacesPage.exploreDetails,
      ),
    },
    realizationsPage: {
      heroTitle: L(pl.realizationsPage.heroTitle, en.realizationsPage.heroTitle),
      heroSubtitle: L(
        pl.realizationsPage.heroSubtitle,
        en.realizationsPage.heroSubtitle,
      ),
      heroMeta: L(pl.realizationsPage.heroMeta, en.realizationsPage.heroMeta),
    },
    kontakt: {
      title: L(pl.kontakt.title, en.kontakt.title),
      subtitle: L(pl.kontakt.subtitle, en.kontakt.subtitle),
      sectionTitle: L(pl.kontakt.sectionTitle, en.kontakt.sectionTitle),
      faqTitle: L(pl.kontakt.faqTitle, en.kontakt.faqTitle),
      toWynajem: L(pl.kontakt.toWynajem, en.kontakt.toWynajem),
      toDirections: L(pl.kontakt.toDirections, en.kontakt.toDirections),
      email: L(pl.kontakt.email, en.kontakt.email),
      phone: L(pl.kontakt.phone, en.kontakt.phone),
      address: L(pl.kontakt.address, en.kontakt.address),
    },
    wynajem: {
      title: L(pl.wynajem.title, en.wynajem.title),
      subtitle: L(pl.wynajem.subtitle, en.wynajem.subtitle),
      fillInquiry: L(pl.wynajem.fillInquiry, en.wynajem.fillInquiry),
      callUs: L(pl.wynajem.callUs, en.wynajem.callUs),
      email: L(pl.wynajem.email, en.wynajem.email),
      phone: L(pl.wynajem.phone, en.wynajem.phone),
      address: L(pl.wynajem.address, en.wynajem.address),
      districtMeta: L(pl.wynajem.districtMeta, en.wynajem.districtMeta),
      bottomLead: L(pl.wynajem.bottomLead, en.wynajem.bottomLead),
      toKontaktFaq: L(pl.wynajem.toKontaktFaq, en.wynajem.toKontaktFaq),
      toDirections: L(pl.wynajem.toDirections, en.wynajem.toDirections),
    },
    archivePhotos: archivePhotos.map((photo) => ({
      src: photo.src,
      alt: L(photo.alt, photo.altEn ?? photo.alt),
    })),
    spaces: buildSpaces(),
    realizations: buildRealizations(),
    faq: buildFaq(),
  };
}

export function isSpaceIdInCms(id: string): id is SpaceId {
  return (
    id === "sala-glowna" ||
    id === "sale-konferencyjne" ||
    id === "foyer" ||
    id === "kawiarnia"
  );
}
