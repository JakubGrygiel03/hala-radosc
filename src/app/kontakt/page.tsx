import type { Metadata } from "next";
import { KontaktPageView } from "@/components/pages/KontaktPageView";

export const metadata: Metadata = {
  title: "Kontakt i FAQ",
  description:
    "Skontaktuj się z Halą Radość: dane kontaktowe, najczęściej zadawane pytania i zapytanie o event.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return <KontaktPageView />;
}
