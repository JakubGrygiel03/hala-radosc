/**
 * Ekosystem Kościoła Radość — gospodarz Hali 40A.
 * Linki oficjalne; Spotify usunięty (fałszywy URL 404).
 */

export const church = {
  name: "Kościół Radość",
  website: "https://radosckosciol.org",
  sundayService: {
    day: "niedziela",
    time: "10:30",
    label: "Niedziela w Hali Radość",
    description:
      "W każdą niedzielę o 10:30 Hala Radość wypełnia się muzyką na żywo, rozmowami przy kawie i spotkaniem Kościoła Radość. Każdy jest mile widziany.",
  },
  office: {
    street: "ul. Menonitów 2a",
    city: "Gdańsk",
    email: "biuro@radosckosciol.org",
    phone: "+48583026842",
    phoneDisplay: "58 302 68 42",
    hours: "Pon–Pt, 10:00–16:00",
    note: "Sprawy ściśle kościelne (nie wynajem Hali) — biuro Kościoła Radość.",
  },
  social: {
    youtube: {
      label: "YouTube — transmisje live",
      url: "https://www.youtube.com/@radosckosciol",
      handle: "@radosckosciol",
    },
    instagram: {
      label: "Instagram",
      url: "https://www.instagram.com/radosckosciol/",
      handle: "@radosckosciol",
    },
    facebook: {
      label: "Facebook",
      url: "https://www.facebook.com/radosckosciol",
      handle: "@radosckosciol",
    },
  },
} as const;

export type ChurchConfig = typeof church;
