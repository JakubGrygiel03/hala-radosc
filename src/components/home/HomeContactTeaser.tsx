"use client";

import { Mail, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";

export function HomeContactTeaser() {
  const { t } = useLanguage();
  const { content } = useCmsContent();
  const copy = t.home.contactTeaser;
  const contact = content.contact;

  return (
    <section
      className="section-pad bg-warm-white"
      aria-labelledby="home-contact-title"
    >
      <div className="container-site grid gap-8 md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end">
        <div>
          <h2
            id="home-contact-title"
            className="font-display text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12] text-ink"
          >
            {copy.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {copy.body}
          </p>
          <ul className="mt-6 space-y-3 text-sm md:text-base">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-brick" aria-hidden />
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-ink hover:text-amarant"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-brick" aria-hidden />
              <a
                href={`tel:${contact.phone}`}
                className="font-semibold text-ink hover:text-amarant"
              >
                {contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
        <Button href="/kontakt" variant="secondary" className="shrink-0">
          {copy.faqCta}
        </Button>
      </div>
    </section>
  );
}
