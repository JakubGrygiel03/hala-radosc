import { EventFormats } from "@/components/home/EventFormats";
import { Hero } from "@/components/home/Hero";
import { HostSection } from "@/components/home/HostSection";
import { LocationFaq } from "@/components/home/LocationFaq";
import { RealizationsPreview } from "@/components/home/RealizationsPreview";
import { SpacesExplorer } from "@/components/home/SpacesExplorer";
import { TechSection } from "@/components/home/TechSection";
import { InquiryConfiguratorLazy } from "@/components/inquiry/InquiryConfiguratorLazy";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SpacesExplorer />
      <EventFormats />
      <TechSection />
      <RealizationsPreview />
      <HostSection />
      <InquiryConfiguratorLazy />
      <LocationFaq />
    </>
  );
}
