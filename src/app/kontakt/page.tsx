import type { Metadata } from "next";
import { KontaktPageView } from "@/components/pages/KontaktPageView";

export const metadata: Metadata = {
  title: "Kontakt i dojazd",
  description:
    "Skontaktuj się z Halą Radość: konfigurator zapytania o wynajem, dane kontaktowe, dojazd do Stoczni Cesarskiej i FAQ.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return <KontaktPageView />;
}