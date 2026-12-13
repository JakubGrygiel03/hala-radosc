/**
 * KONFIGURACJA KONTAKTOWA HALI RADOŚĆ
 * =====================================
 * Po spotkaniu z biurem Hali podmień wyłącznie wartości w tym pliku.
 *
 * UWAGA (komentarz roboczy — NIE pokazywać w UI):
 * Na starej stronie WP występowały dwa numery: +48 698 757 929 (kontakt)
 * oraz +48 698 797 929 (stopka). Poniżej używamy wariantu 757 z sekcji kontaktowej.
 */

export const contact = {
  venueName: "Hala Radość",
  hallCode: "Hala 40A",
  email: "kontakt@halaradosc.pl",
  phone: "+48698757929",
  phoneDisplay: "+48 698 757 929",
  address: {
    streetPrimary: "ul. Dokowa 1 / ul. Odlewników",
    district: "Stocznia Cesarska",
    postalCode: "80-863",
    city: "Gdańsk",
    country: "Polska",
    full: "Hala Radość (Hala 40A), ul. Dokowa 1 / ul. Odlewników, Stocznia Cesarska, 80-863 Gdańsk",
  },
  maps: {
    lat: 54.3708,
    lng: 18.6542,
    googleMapsUrl: "https://maps.app.goo.gl/CSA3PT7fzDJhe8Cu6",
    embedUrl:
      "https://www.google.com/maps?q=Hala+Rado%C5%9B%C4%87+Stocznia+Cesarska+Gda%C5%84sk+Dokowa&output=embed",
  },
  responseTime: "Odpowiadamy zwykle w ciągu 24 godzin roboczych.",
  siteUrl: "https://halaradosc.pl",
} as const;

export type ContactConfig = typeof contact;
