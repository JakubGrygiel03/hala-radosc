"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink, MapPin } from "lucide-react";
import { contact } from "@/data/contact";
import { locationContent } from "@/data/content";
import { faqItems } from "@/data/faq";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function LocationFaq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section
      id="dojazd"
      className="section-anchor bg-paper"
      aria-labelledby="dojazd-title"
    >
      <div className="container-site">
        <SectionHeading
          id="dojazd-title"
          title={locationContent.title}
          description={locationContent.lead}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <ul className="space-y-5 text-sm leading-relaxed text-muted md:text-base">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brick"
                  aria-hidden
                />
                <span>
                  <strong className="text-ink">Dla kierowców i pieszych: </strong>
                  {locationContent.drivers}
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brick"
                  aria-hidden
                />
                <span>
                  <strong className="text-ink">Komunikacja: </strong>
                  {locationContent.transit}
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brick"
                  aria-hidden
                />
                <span>
                  <strong className="text-ink">Parking: </strong>
                  {locationContent.parking}
                </span>
              </li>
            </ul>

            <div className="mt-5">
              <Button
                href={contact.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Otwórz nawigację Google Maps
                <ExternalLink className="size-4" aria-hidden />
              </Button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[2px] border border-border-light bg-warm-white">
              <iframe
                title="Mapa dojazdu do Hali Radość — Stocznia Cesarska, Gdańsk"
                src={contact.maps.embedUrl}
                className="aspect-[4/3] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              Najczęstsze pytania
            </h3>
            <div className="mt-4 divide-y divide-border-light border-y border-border-light">
              {faqItems.map((item) => {
                const open = openId === item.id;
                return (
                  <div key={item.id}>
                    <h4>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink md:text-base"
                        aria-expanded={open}
                        aria-controls={`faq-${item.id}`}
                        onClick={() =>
                          setOpenId((current) =>
                            current === item.id ? null : item.id,
                          )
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
                    </h4>
                    <div
                      id={`faq-${item.id}`}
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
      </div>
    </section>
  );
}
