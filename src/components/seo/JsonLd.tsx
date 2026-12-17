import { contact } from "@/data/contact";
import { siteMeta } from "@/data/content";

function isConcreteProfileUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.pathname.replace(/\//g, "").length > 0;
  } catch {
    return false;
  }
}

export function JsonLd() {
  const sameAs = [
    contact.social.facebook.url,
    contact.social.instagram.url,
  ].filter(isConcreteProfileUrl);

  const data = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: contact.venueName,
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
    isAccessibleForFree: false,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
