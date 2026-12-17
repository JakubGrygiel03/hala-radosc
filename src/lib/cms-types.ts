import type { ExtraNeed, GuestRange, InquiryEventType } from "@/data/inquiry";
import type { RealizationCategory } from "@/data/realizations";
import type { SpaceId } from "@/data/spaces";

export type LocalizedString = { pl: string; en: string };
export type LocalizedStringArray = { pl: string[]; en: string[] };

export type CmsGalleryImage = {
  src: string;
  alt: LocalizedString;
  caption?: LocalizedString;
};

export type CmsFloorPlan = {
  id: string;
  title: LocalizedString;
  capacityLabel: LocalizedString;
  note?: LocalizedString;
  imageSrc?: string;
  imageAlt?: LocalizedString;
};

export type CmsSpace = {
  id: SpaceId;
  visible: boolean;
  order: number;
  image: { src: string; alt: LocalizedString };
  gallery: CmsGalleryImage[];
  sanitaryGallery?: CmsGalleryImage[];
  name: LocalizedString;
  shortName: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  overview: LocalizedStringArray;
  idealFor: LocalizedStringArray;
  technicalSpecs: LocalizedStringArray;
  floorPlans: CmsFloorPlan[];
};

export type CmsRealization = {
  id: string;
  category: RealizationCategory;
  inquiryEventType: InquiryEventType;
  title: LocalizedString;
  summary: LocalizedString;
  fullDescription: LocalizedString;
  categoryLabel: LocalizedString;
  format: LocalizedString;
  scale: LocalizedString;
  zones: string[];
  coverSrc: string;
  gallery: CmsGalleryImage[];
};

export type CmsFaqItem = {
  id: string;
  order: number;
  question: LocalizedString;
  answer: LocalizedString;
};

export type CmsInquiryStatus = "new" | "quoting" | "site-visit" | "done";

export type CmsInquiry = {
  id: string;
  createdAt: string;
  status: CmsInquiryStatus;
  eventType: InquiryEventType | null;
  guestRange: GuestRange | null;
  spaces: SpaceId[];
  extras: ExtraNeed[];
  preferredDate: string;
  flexibleDate: boolean;
  preferredHours: string;
  flexibleHours: boolean;
  siteVisitRequested: boolean;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  notes: string;
  briefText: string;
  locale?: string;
};

export type CmsContact = {
  venueName: string;
  districtLine: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  address: {
    streetPrimary: string;
    district: string;
    postalCode: string;
    city: string;
    country: string;
    full: string;
  };
  social: {
    facebook: { label: string; url: string };
    instagram: { label: string; url: string };
  };
  maps: {
    lat: number;
    lng: number;
    googleMapsUrl: string;
    embedUrl: string;
  };
  responseTime: string;
  siteUrl: string;
};

export type CmsHomeContent = {
  hero: {
    badge: LocalizedString;
    title: LocalizedString;
    subtitle: LocalizedString;
    primaryCta: LocalizedString;
    secondaryCta: LocalizedString;
  };
  aboutIntro: {
    title: LocalizedString;
    p1: LocalizedString;
    p2: LocalizedString;
    cta: LocalizedString;
    imageAlt: LocalizedString;
    imageSrc: string;
  };
  spacesGrid: {
    title: LocalizedString;
    description: LocalizedString;
    exploreCta: LocalizedString;
  };
  realizationsPreview: {
    title: LocalizedString;
    description: LocalizedString;
    cta: LocalizedString;
  };
};

export type CmsAboutContent = {
  pageBadge: LocalizedString;
  pageTitle: LocalizedString;
  pageLead: LocalizedString;
  chapterTitle: LocalizedString;
  chapterBody: LocalizedString;
  chapterImageAlt: LocalizedString;
  chapterImageSrc: string;
  historyTitle: LocalizedString;
  historyParagraphs: LocalizedStringArray;
  visionTitle: LocalizedString;
  visionBody: LocalizedString;
  sundayNote: LocalizedString;
  archiveTitle: LocalizedString;
  archiveLead: LocalizedString;
  highlightsTitle: LocalizedString;
  highlights: LocalizedStringArray;
  ctaTitle: LocalizedString;
  ctaBody: LocalizedString;
  ctaSpaces: LocalizedString;
  ctaInquiry: LocalizedString;
};

export type CmsLocationContent = {
  title: LocalizedString;
  lead: LocalizedString;
  driversLabel: LocalizedString;
  drivers: LocalizedString;
  transitLabel: LocalizedString;
  transit: LocalizedString;
  parkingLabel: LocalizedString;
  parking: LocalizedString;
  openMaps: LocalizedString;
  mapIframeTitle: LocalizedString;
  faqTitle: LocalizedString;
};

export type CmsFooterContent = {
  blurb: LocalizedString;
  addressFull: LocalizedString;
  copyright: LocalizedString;
};

export type CmsPrivacyContent = {
  title: LocalizedString;
  intro: LocalizedString;
  whatDataTitle: LocalizedString;
  whatDataBody: LocalizedString;
  purposeTitle: LocalizedString;
  purposeBody: LocalizedString;
  basisTitle: LocalizedString;
  basisBody: LocalizedString;
  rightsTitle: LocalizedString;
  rightsBody: LocalizedString;
  disclaimer: LocalizedString;
};

export type CmsDocument = {
  version: 1;
  updatedAt: string;
  contact: CmsContact;
  home: CmsHomeContent;
  about: CmsAboutContent;
  location: CmsLocationContent;
  footer: CmsFooterContent;
  privacy: CmsPrivacyContent;
  inquiry: {
    heading: LocalizedString;
    description: LocalizedString;
  };
  spacesPage: {
    heroTitle: LocalizedString;
    heroSubtitle: LocalizedString;
    heroMeta: LocalizedString;
    exploreDetails: LocalizedString;
  };
  realizationsPage: {
    heroTitle: LocalizedString;
    heroSubtitle: LocalizedString;
    heroMeta: LocalizedString;
  };
  kontakt: {
    title: LocalizedString;
    subtitle: LocalizedString;
    sectionTitle: LocalizedString;
    faqTitle: LocalizedString;
    toWynajem: LocalizedString;
    toDirections: LocalizedString;
    email: LocalizedString;
    phone: LocalizedString;
    address: LocalizedString;
  };
  wynajem: {
    title: LocalizedString;
    subtitle: LocalizedString;
    fillInquiry: LocalizedString;
    callUs: LocalizedString;
    email: LocalizedString;
    phone: LocalizedString;
    address: LocalizedString;
    districtMeta: LocalizedString;
    bottomLead: LocalizedString;
    toKontaktFaq: LocalizedString;
    toDirections: LocalizedString;
  };
  archivePhotos: Array<{ src: string; alt: LocalizedString }>;
  spaces: CmsSpace[];
  realizations: CmsRealization[];
  faq: CmsFaqItem[];
};
