"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ChevronDown, ExternalLink, MapPin } from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function LocationFaq() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const locationPhoto = images.location;
  const locationAlt =
    locale === "en"
      ? (locationPhoto.altEn ?? locationPhoto.alt)
      : locationPhoto.alt;
  const mapRef = useRef<HTMLDivElement>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [mapVisible, setMapVisible] = useState(false);
  const faqIds = useMemo(
    () =>
      [...content.faq]
        .sort((a, b) => a.order - b.order)
        .map((item) => item.id),
    [content.faq],
  );
  const [openId, setOpenId] = useState<string | null>(() => faqIds[0] ?? null);
  const activeId = openId && faqIds.includes(openId) ? openId : null;

  useEffect(() => {
    if (!isClient || mapVisible) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setMapVisible(true), 0);
      return () => window.clearTimeout(id);
    }
    const node = mapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isClient, mapVisible]);

  const showMap = isClient && mapVisible;

  return (
    <section
      id="dojazd"
      className="section-anchor bg-paper"
      aria-labelledby="dojazd-title"
    >
      <div className="container-site">
        <SectionHeading
          id="dojazd-title"
          title={t.location.title}
          description={t.location.lead}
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
                  <strong className="text-ink">{t.location.driversLabel}</strong>
                  {t.location.drivers}
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brick"
                  aria-hidden
                />
                <span>
                  <strong className="text-ink">{t.location.transitLabel}</strong>
                  {t.location.transit}
                </span>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brick"
                  aria-hidden
                />
                <span>
                  <strong className="text-ink">{t.location.parkingLabel}</strong>
                  {t.location.parking}
                </span>
              </li>
            </ul>

            <div className="mt-5">
              <Button
                href={content.contact.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                {t.location.openMaps}
                <ExternalLink className="size-4" aria-hidden />
              </Button>
            </div>

            <div className="mt-6 grid gap-4">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-iron">
                <Image
                  src={locationPhoto.src}
                  alt={locationAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized={locationPhoto.src.startsWith("data:")}
                  className="object-cover"
                />
              </div>
              <div
                ref={mapRef}
                className="overflow-hidden rounded-[2px] border border-border-light bg-warm-white"
              >
                {showMap ? (
                  <iframe
                    title={t.location.mapIframeTitle}
                    src={content.contact.maps.embedUrl}
                    className="aspect-[4/3] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="aspect-[4/3] w-full animate-pulse bg-border-light/40"
                    aria-hidden
                  />
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              {t.location.faqTitle}
            </h3>
            <div className="mt-4 divide-y divide-border-light border-y border-border-light">
              {faqIds.map((id) => {
                const item = t.faq[id];
                if (!item) return null;
                const open = activeId === id;
                return (
                  <div key={id}>
                    <h4>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink md:text-base"
                        aria-expanded={open}
                        aria-controls={`faq-${id}`}
                        onClick={() =>
                          setOpenId((current) =>
                            current === id ? null : id,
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
                      id={`faq-${id}`}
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
