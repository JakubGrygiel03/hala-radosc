import dynamic from "next/dynamic";
import { AboutIntro } from "@/components/home/AboutIntro";
import { Hero } from "@/components/home/Hero";
import { HomeContactTeaser } from "@/components/home/HomeContactTeaser";
import { HomeOrganizeCta } from "@/components/home/HomeOrganizeCta";
import { SpacesGrid } from "@/components/home/SpacesGrid";

const RealizationsPreview = dynamic(
  () =>
    import("@/components/home/RealizationsPreview").then(
      (m) => m.RealizationsPreview,
    ),
  {
    loading: () => (
      <section className="section-anchor bg-paper">
        <div className="container-site">
          <div className="h-64 animate-pulse rounded-[2px] bg-warm-white" />
        </div>
      </section>
    ),
  },
);

const InquiryConfiguratorLazy = dynamic(
  () =>
    import("@/components/inquiry/InquiryConfiguratorLazy").then(
      (m) => m.InquiryConfiguratorLazy,
    ),
  {
    loading: () => (
      <section id="konfigurator" className="section-anchor bg-warm-white">
        <div className="container-site">
          <div className="h-96 animate-pulse rounded-[2px] border border-border-light bg-paper" />
        </div>
      </section>
    ),
  },
);

const LocationFaq = dynamic(
  () =>
    import("@/components/home/LocationFaq").then((m) => m.LocationFaq),
  {
    loading: () => (
      <section id="dojazd" className="section-anchor bg-paper">
        <div className="container-site">
          <div className="h-72 animate-pulse rounded-[2px] bg-warm-white" />
        </div>
      </section>
    ),
  },
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <SpacesGrid />
      <RealizationsPreview />
      <HomeOrganizeCta />
      <InquiryConfiguratorLazy className="section-anchor bg-warm-white pt-4 md:pt-6" />
      <LocationFaq />
      <HomeContactTeaser />
    </>
  );
}
