"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { AddressText } from "@/components/ui/AddressText";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { navigation } from "@/data/content";

export function Footer() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;

  return (
    <footer className="no-print bg-anthracite text-paper">
      <div className="container-site grid gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2.2fr)] lg:gap-14">
        <div>
          <p className="font-display text-xl font-semibold">
            {t.common.venueName}
          </p>
          <p className="mt-2 text-xs tracking-wide text-muted-dark">
            {t.common.districtLine}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-dark">
            {t.footer.blurb}
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-dark">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brick" aria-hidden />
            <span>
              <AddressText text={t.footer.addressFull} />
            </span>
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              {t.footer.navigation}
            </p>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/90 transition-colors hover:text-amarant"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="text-sm text-paper/90 transition-colors hover:text-amarant"
                >
                  {t.footer.privacy}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              {t.footer.directContact}
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <Mail className="size-4 text-brick" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <Phone className="size-4 text-brick" aria-hidden />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.maps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <MapPin className="size-4 text-brick" aria-hidden />
                  {t.footer.openMaps}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              {t.footer.socialMedia}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={contact.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  {contact.social.facebook.label}
                </a>
              </li>
              <li>
                <a
                  href={contact.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  {contact.social.instagram.label}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p>{t.footer.copyright}</p>
            <LanguageSwitch variant="dark" />
          </div>
          <p>
            <a href={`mailto:${contact.email}`} className="hover:text-paper">
              {contact.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
