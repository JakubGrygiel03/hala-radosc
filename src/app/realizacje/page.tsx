import type { Metadata } from "next";
import { RealizacjePageView } from "@/components/pages/RealizacjePageView";

export const metadata: Metadata = {
  title: "Realizacje",
  description:
    "Portfolio wydarzeń w Hali Radość: konferencje międzynarodowe, koncerty, wydarzenia miejskie i warsztaty firmowe w Stoczni Cesarskiej.",
  alternates: { canonical: "/realizacje" },
};

export default function RealizacjePage() {
  return <RealizacjePageView />;
}