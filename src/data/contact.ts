/**
 * KONFIGURACJA KONTAKTOWA HALI RADOŚĆ
 * =====================================
 * Po spotkaniu z biurem Hali podmień wyłącznie wartości w tym pliku.
 */

export const contact = {
  venueName: "Hala Radość",
  districtLine: "Stocznia Cesarska · Gdańsk",
  email: "kontakt@halaradosc.pl",
  phone: "+48698757929",
  phoneDisplay: "+48 698 757 929",
  address: {
    streetPrimary: "ul. Dokowa 1 / ul. Odlewników",
    district: "Stocznia Cesarska",
    postalCode: "80-863",
    city: "Gdańsk",
    country: "Polska",
    full: "Hala Radość, ul. Dokowa 1 / ul. Odlewników, Stocznia Cesarska, 80-863 Gdańsk",
  },
  social: {
    facebook: {
      label: "Facebook — Hala Radość",
      url: "https://www.facebook.com/profile.php?id=61574322111569",
    },
    instagram: {
      label: "Instagram — Hala Radość",
      url: "https://www.instagram.com/halaradosc",
    },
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
