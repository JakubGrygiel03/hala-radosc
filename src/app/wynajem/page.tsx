import type { Metadata } from "next";
import { WynajemPageView } from "@/components/pages/WynajemPageView";

export const metadata: Metadata = {
  title: "Wynajem — zapytanie o event",
  description:
    "Porozmawiajmy o Twoim wydarzeniu w Hali Radość. Wypełnij konfigurator zapytania albo skontaktuj się bezpośrednio.",
  alternates: { canonical: "/wynajem" },
};

export default function WynajemPage() {
  return <WynajemPageView />;
}
