import type { Locale } from "@/data/i18n";
import type {
  Realization,
  RealizationGalleryImage,
} from "@/data/realizations";
import type {
  Space,
  SpaceFloorPlan,
  SpaceGalleryImage,
  SpaceId,
} from "@/data/spaces";
import { localize } from "@/lib/cms-messages";
import type { CmsDocument, CmsRealization, CmsSpace } from "@/lib/cms-types";

export function cmsSpaceToSpace(space: CmsSpace, locale: Locale = "pl"): Space {
  return {
    id: space.id,
    name: localize(space.name, locale),
    shortName: localize(space.shortName, locale),
    subtitle: localize(space.subtitle, locale),
    order: space.order,
    description: localize(space.description, locale),
    overview: space.overview[locale]?.length
      ? space.overview[locale]
      : space.overview.pl,
    uses: [],
    layouts: space.floorPlans.map((plan) => ({
      label: localize(plan.title, locale),
      capacity: localize(plan.capacityLabel, locale),
    })),
    equipment: [],
    idealFor: space.idealFor[locale]?.length
      ? space.idealFor[locale]
      : space.idealFor.pl,
    technicalSpecs: space.technicalSpecs[locale]?.length
      ? space.technicalSpecs[locale]
      : space.technicalSpecs.pl,
    gallery: space.gallery.map(
      (img): SpaceGalleryImage => ({
        src: img.src,
        alt: localize(img.alt, locale),
        caption: img.caption ? localize(img.caption, locale) : undefined,
      }),
    ),
    sanitaryGallery: (space.sanitaryGallery ?? []).map(
      (img): SpaceGalleryImage => ({
        src: img.src,
        alt: localize(img.alt, locale),
        caption: img.caption ? localize(img.caption, locale) : undefined,
      }),
    ),
    floorPlans: space.floorPlans.map(
      (plan): SpaceFloorPlan => ({
        id: plan.id,
        title: localize(plan.title, locale),
        capacityLabel: localize(plan.capacityLabel, locale),
        note: plan.note ? localize(plan.note, locale) : undefined,
        imageSrc: plan.imageSrc,
        imageAlt: plan.imageAlt
          ? localize(plan.imageAlt, locale)
          : undefined,
      }),
    ),
    image: {
      src: space.image.src,
      alt: localize(space.image.alt, locale),
    },
  };
}

export function cmsRealizationToRealization(
  item: CmsRealization,
  locale: Locale = "pl",
): Realization {
  return {
    id: item.id,
    title: localize(item.title, locale),
    categories: [...item.categories],
    categoryLabel: localize(item.categoryLabel, locale),
    summary: localize(item.summary, locale),
    fullDescription: localize(item.fullDescription, locale),
    format: localize(item.format, locale),
    zones: [...item.zones],
    image: {
      src: item.coverSrc,
      alt:
        item.gallery.find((img) => img.src === item.coverSrc)?.alt[locale] ??
        localize(item.title, locale),
    },
    gallery: item.gallery.map(
      (img): RealizationGalleryImage => ({
        src: img.src,
        alt: localize(img.alt, locale),
        caption: img.caption ? localize(img.caption, locale) : undefined,
      }),
    ),
    published: item.published,
    inquiryEventType: item.inquiryEventType,
  };
}

export function getVisibleCmsSpaces(doc: CmsDocument): CmsSpace[] {
  return [...doc.spaces]
    .filter((space) => space.visible)
    .sort((a, b) => a.order - b.order);
}

export function getCmsSpaceById(
  doc: CmsDocument,
  id: SpaceId,
): CmsSpace | undefined {
  return doc.spaces.find((space) => space.id === id);
}
