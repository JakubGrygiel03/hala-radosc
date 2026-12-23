"use client";

import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { AddressText } from "@/components/ui/AddressText";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { navigation } from "@/data/content";

const iconProps = {
  className: "size-4 shrink-0 text-brick",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function FacebookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37a4 4 0 1 1-7.914 1.174A4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;

  return (
    <footer className="no-print bg-anthracite text-paper">
      <div className="container-site grid gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2.2fr)] lg:gap-14">
        <div>
          <p className="font-display text-xl font-semibold text-brick">
            {t.common.venueName}
          </p>
          <p className="mt-2 text-xs tracking-wide text-brick">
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
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-dark">
            <Building2 className="mt-0.5 size-4 shrink-0 text-brick" aria-hidden />
            <span>{t.footer.administrator}</span>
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
                    className="text-sm text-muted-dark transition-colors hover:text-amarant"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="text-sm text-muted-dark transition-colors hover:text-amarant"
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
                  className="inline-flex items-center gap-2 text-muted-dark hover:text-amarant"
                >
                  <Mail className="size-4 text-brick" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 text-muted-dark hover:text-amarant"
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
                  className="inline-flex items-center gap-2 text-muted-dark hover:text-amarant"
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
            <ul className="mt-4 space-y-3 text-sm">
              {[
                {
                  name: "Facebook",
                  url: contact.social.facebook.url,
                  icon: <FacebookIcon />,
                },
                {
                  name: "Instagram",
                  url: contact.social.instagram.url,
                  icon: <InstagramIcon />,
                },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-dark hover:text-amarant"
                  >
                    {item.icon}
                    {item.name}
                  </a>
                </li>
              ))}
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
        </div>
      </div>
    </footer>
  );
}
