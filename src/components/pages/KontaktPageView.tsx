"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { InquiryConfiguratorLazy } from "@/components/inquiry/InquiryConfiguratorLazy";
import { LocationFaq } from "@/components/home/LocationFaq";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";

export function KontaktPageView() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;
  const copy = t.kontakt;
  const photo = images.contactPhoto;
  const photoAlt = locale === "en" ? (photo.altEn ?? photo.alt) : photo.alt;

  return (
    <>
      <section className="border-b border-border-light bg-paper pt-10 pb-4 md:pt-14">
        <div className="container-site">
          <h1 className="font-display text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.1] text-ink">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-border-light bg-paper">
        <div className="container-site grid gap-10 py-10 md:grid-cols-2 md:items-center md:py-12 lg:gap-16">
          <ul className="grid gap-8 sm:grid-cols-1">
            <li>
              <Mail className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">
                {copy.email}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <Phone className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">
                {copy.phone}
              </p>
              <a
                href={`tel:${contact.phone}`}
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <MapPin className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">
                {copy.address}
              </p>
              <a
                href={contact.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.address.streetPrimary}, {contact.address.district},{" "}
                {contact.address.city}
              </a>
            </li>
            <li className="flex flex-wrap gap-3 pt-2">
              <Button href="#konfigurator" variant="primary">
                {copy.fillInquiry}
              </Button>
              <Button href={`tel:${contact.phone}`} variant="secondary">
                {copy.callUs}
              </Button>
            </li>
          </ul>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
            <Image
              src={photo.src}
              alt={photoAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized={photo.src.startsWith("data:")}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <InquiryConfiguratorLazy />

      <LocationFaq />
    </>
  );
}
