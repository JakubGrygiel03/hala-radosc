"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { InquiryConfiguratorLazy } from "@/components/inquiry/InquiryConfiguratorLazy";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";
import { images } from "@/data/images";

export function WynajemPageView() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;
  const copy = t.wynajem;

  return (
    <>
      <CinematicHero
        title={copy.title}
        subtitle={copy.subtitle}
        image={images.wynajemHero}
        meta={copy.districtMeta}
        actions={
          <>
            <Button href="#konfigurator" variant="primary">
              {copy.fillInquiry}
            </Button>
            <Button href={`tel:${contact.phone}`} variant="outline-light">
              {copy.callUs}
            </Button>
          </>
        }
      />

      <section className="border-b border-border-light bg-paper">
        <div className="container-site py-10 md:py-12">
          <ul className="grid gap-8 sm:grid-cols-3">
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
                {contact.address.streetPrimary}, {contact.address.city}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <InquiryConfiguratorLazy />

      <section className="border-t border-border-light bg-warm-white">
        <div className="container-site flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between md:py-12">
          <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {copy.bottomLead}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/kontakt" variant="secondary">
              {copy.toKontaktFaq}
            </Button>
            <Button href="/#dojazd" variant="secondary">
              {copy.toDirections}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
