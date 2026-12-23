"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Car,
  ExternalLink,
  MapPin,
  SquareParking,
  TrainFront,
} from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { EmphasizedText } from "@/components/ui/EmphasizedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";

const emptySubscribe = () => () => {};

function withMapZoom(embedUrl: string, zoom = 16): string {
  try {
    const url = new URL(embedUrl);
    url.searchParams.set("z", String(zoom));
    return url.toString();
  } catch {
    const joiner = embedUrl.includes("?") ? "&" : "?";
    return `${embedUrl}${joiner}z=${zoom}`;
  }
}

export function LocationFaq() {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const mapRef = useRef<HTMLDivElement>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [mapVisible, setMapVisible] = useState(false);
  const locationPhoto = images.location;
  const locationAlt =
    locale === "en"
      ? (locationPhoto.altEn ?? locationPhoto.alt)
      : locationPhoto.alt;
  const mapSrc = withMapZoom(content.contact.maps.embedUrl, 16);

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
  const boldPhrases =
    locale === "en"
      ? ["Event participants can park free of charge."]
      : ["Uczestnicy wydarzeń mogą skorzystać z bezpłatnego postoju."];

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

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-6 shrink-0 text-brick" aria-hidden />
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                {t.common.venueName}
              </p>
              <p className="text-sm text-muted md:text-base">
                {content.contact.address.streetPrimary},{" "}
                {content.contact.address.postalCode}{" "}
                {content.contact.address.city} · {content.contact.address.district}
              </p>
            </div>
          </div>
          <Button
            href={content.contact.maps.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="self-start md:self-auto"
          >
            {t.location.openMaps}
            <ExternalLink className="size-4" aria-hidden />
          </Button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron lg:aspect-auto lg:min-h-[280px]">
            <Image
              src={locationPhoto.src}
              alt={locationAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              unoptimized={locationPhoto.src.startsWith("data:")}
              className="object-cover object-[center_40%]"
            />
          </div>
          <div
            ref={mapRef}
            className="overflow-hidden rounded-[2px] border border-border-light bg-warm-white"
          >
            {showMap ? (
              <iframe
                title={t.location.mapIframeTitle}
                src={mapSrc}
                className="aspect-[4/3] h-full min-h-[280px] w-full border-0 lg:aspect-auto"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div
                className="aspect-[4/3] min-h-[280px] w-full animate-pulse bg-border-light/40 lg:aspect-auto lg:h-full"
                aria-hidden
              />
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
          {[
            { Icon: Car, label: t.location.driversLabel, text: t.location.drivers },
            { Icon: SquareParking, label: t.location.parkingLabel, text: t.location.parking },
            { Icon: TrainFront, label: t.location.transitLabel, text: t.location.transit },
          ].map(({ Icon, label, text }) => (
            <div key={label} className="space-y-2">
              <Icon className="size-5 text-brick" aria-hidden />
              <p className="text-sm font-semibold text-ink">{label}</p>
              <p className="text-sm leading-relaxed text-muted md:text-base">
                <EmphasizedText text={text} phrases={boldPhrases} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
