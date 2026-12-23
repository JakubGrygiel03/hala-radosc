"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

export function KontaktPageView() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;
  const copy = t.kontakt;
  const photo = images.contactPhoto;
  const photoAlt = locale === "en" ? (photo.altEn ?? photo.alt) : photo.alt;

  const faqIds = useMemo(
    () =>
      [...content.faq]
        .sort((a, b) => a.order - b.order)
        .map((item) => item.id),
    [content.faq],
  );
  const [openId, setOpenId] = useState<string | null>(() => faqIds[0] ?? null);
  const activeId = openId && faqIds.includes(openId) ? openId : null;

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
          <div>
            <ul className="divide-y divide-border-light border-y border-border-light">
              <li className="flex items-center gap-5 py-5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[2px] bg-amarant/10">
                  <Mail className="size-6 text-amarant" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-muted">
                    {copy.email}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-0.5 block text-lg font-semibold md:text-xl text-ink hover:text-amarant"
                  >
                    {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-5 py-5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[2px] bg-amarant/10">
                  <Phone className="size-6 text-amarant" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-muted">
                    {copy.phone}
                  </p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="mt-0.5 block text-lg font-semibold md:text-xl text-ink hover:text-amarant"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-5 py-5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[2px] bg-amarant/10">
                  <MapPin className="size-6 text-amarant" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-muted">
                    {copy.address}
                  </p>
                  <a
                    href={contact.maps.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-lg font-semibold md:text-xl text-ink hover:text-amarant"
                  >
                    {contact.address.streetPrimary}, {contact.address.district},{" "}
                    {contact.address.city}
                  </a>
                </div>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/wynajem" variant="primary">
                {copy.toWynajem}
              </Button>
              <Button href="/#dojazd" variant="secondary">
                {copy.toDirections}
              </Button>
            </div>
          </div>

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

      <section
        className="bg-warm-white py-12 md:py-16"
        aria-labelledby="kontakt-faq-title"
      >
        <div className="container-site">
          <div className="max-w-3xl">
          <h2
            id="kontakt-faq-title"
            className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-semibold text-ink"
          >
            {copy.faqTitle}
          </h2>
          <div className="mt-6 divide-y divide-border-light border-y border-border-light">
            {faqIds.map((id) => {
              const item = t.faq[id];
              if (!item) return null;
              const open = activeId === id;
              return (
                <div key={id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink md:text-base"
                      aria-expanded={open}
                      aria-controls={`kontakt-faq-${id}`}
                      onClick={() =>
                        setOpenId((current) => (current === id ? null : id))
                      }
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "size-5 shrink-0 text-brick transition-transform duration-200",
                          open && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  <div
                    id={`kontakt-faq-${id}`}
                    role="region"
                    hidden={!open}
                    className={cn(!open && "hidden")}
                  >
                    <p className="pb-4 text-sm leading-relaxed text-muted md:text-[0.95rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
