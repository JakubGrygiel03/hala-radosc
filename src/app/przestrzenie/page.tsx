import type { Metadata } from "next";
import { PrzestrzeniePageView } from "@/components/pages/PrzestrzeniePageView";

export const metadata: Metadata = {
  title: "Przestrzenie",
  description:
    "Cztery strefy Hali Radość: Sala Koncertowa, Sale Konferencyjne, Foyer i Kawiarnia — wynajmij jedną, kombinację albo cały obiekt.",
  alternates: { canonical: "/przestrzenie" },
};

export default function PrzestrzeniePage() {
  return <PrzestrzeniePageView />;
}