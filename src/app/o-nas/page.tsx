import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "O nas",
  description:
    "Poznaj historię Hali Radość — od wręgowni na Stoczni Cesarskiej po nowoczesną, industrialną przestrzeń eventową w Gdańsku.",
  alternates: { canonical: "/o-nas" },
};

export default function AboutPage() {
  return <AboutPageView />;
}