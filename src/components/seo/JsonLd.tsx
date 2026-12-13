import { contact } from "@/data/contact";
import { siteMeta } from "@/data/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: contact.venueName,
    alternateName: contact.hallCode,
    description: siteMeta.defaultDescription,
    url: contact.siteUrl,
    telephone: contact.phoneDisplay,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.streetPrimary,
      addressLocality: contact.address.city,
      postalCode: contact.address.postalCode,
      addressCountry: "PL",
      addressRegion: "pomorskie",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.maps.lat,
      longitude: contact.maps.lng,
    },
    maximumAttendeeCapacity: 500,
    isAccessibleForFree: false,
    sameAs: [
      "https://radosckosciol.org",
      "https://www.facebook.com/radosckosciol",
      "https://www.instagram.com/radosckosciol/",
      "https://www.youtube.com/@radosckosciol",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
