import type { Metadata } from "next";
import Image from "next/image";
import { contact } from "@/data/contact";
import { images } from "@/data/images";
import { spaces } from "@/data/spaces";
import { techSpecSections } from "@/data/tech";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";
import { PrintButton } from "@/components/ui/PrintButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Przestrzenie i Karta Obiektu",
  description:
    "Przewodnik po 4 strefach Hali Radość (Hala 40A): Sala Główna, Sale Konferencyjne, Foyer i Kawiarnia — porównanie układów i specyfikacja techniczna do PDF.",
  alternates: { canonical: "/przestrzenie" },
};

export default function PrzestrzeniePage() {
  return (
    <>
      <CinematicHero
        title="Cztery strefy. Jedna elastyczna hala eventowa."
        subtitle="Porównaj układy, sprawdź wyposażenie i pobierz Kartę Obiektu gotową do wysłania agencji lub realizatorowi."
        image={images.pageHeroes.spaces}
        meta="Sala · Foyer · Konferencje · Kawiarnia"
        actions={
          <>
            <PrintButton label="Pobierz Kartę Obiektu" />
            <Button href="/#konfigurator" variant="outline-light">
              Zapytaj o termin
            </Button>
          </>
        }
      />

      <div className="print-only container-site py-6">
        <p className="font-mono-label text-xs">Hala Radość · Karta Obiektu</p>
        <h1 className="font-display mt-2 text-3xl font-semibold">
          {contact.venueName} ({contact.hallCode})
        </h1>
        <p className="mt-2 text-sm">{contact.address.full}</p>
        <p className="mt-1 text-sm">
          {contact.email} · {contact.phoneDisplay}
        </p>
      </div>

      <section className="bg-paper pt-8 pb-12 md:pt-10 md:pb-14">
        <div className="container-site space-y-10 md:space-y-12">
          {spaces.map((space) => (
            <article
              key={space.id}
              id={space.id}
              className="print-card scroll-mt-header grid gap-8 border-b border-border-light pb-12 last:border-0 lg:grid-cols-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] no-print">
                <Image
                  src={space.image.src}
                  alt={space.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover${space.image.objectClassName ? ` ${space.image.objectClassName}` : ""}`}
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                  {space.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {space.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {space.uses.map((use) => (
                    <span
                      key={use}
                      className="text-sm font-medium text-ink/80 underline decoration-border-light underline-offset-4"
                    >
                      {use}
                    </span>
                  ))}
                </div>
                <h3 className="mt-8 text-sm font-semibold text-ink">
                  Układy i możliwości
                </h3>
                <ul className="mt-3 space-y-3 text-sm text-muted">
                  {space.layouts.map((layout) => (
                    <li
                      key={layout.label}
                      className="grid gap-1 border-b border-border-light py-3 sm:grid-cols-[minmax(0,0.85fr)_1.15fr] sm:gap-6"
                    >
                      <span className="font-medium text-ink">{layout.label}</span>
                      <span>{layout.capacity}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-semibold text-ink">
                  Wyposażenie
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {space.equipment.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-warm-white">
        <div className="container-site">
          <SectionHeading
            title="Porównanie przestrzeni i układów"
            description="Szybki przegląd dla event managerów i agencji."
          />
          <div className="mt-8 overflow-x-auto rounded-[2px] border border-border-light bg-paper">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-anthracite text-paper">
                <tr>
                  <th className="px-4 py-3 font-semibold">Strefa</th>
                  <th className="px-4 py-3 font-semibold">Zastosowanie</th>
                  <th className="px-4 py-3 font-semibold">Układy / możliwości</th>
                  <th className="px-4 py-3 font-semibold">Wyposażenie</th>
                </tr>
              </thead>
              <tbody>
                {spaces.map((space) => (
                  <tr
                    key={space.id}
                    className="border-t border-border-light align-top"
                  >
                    <td className="px-4 py-4 font-medium text-ink">
                      {space.shortName}
                    </td>
                    <td className="px-4 py-4 text-muted">
                      {space.uses.join(", ")}
                    </td>
                    <td className="px-4 py-4 text-muted">
                      {space.layouts
                        .map((l) => `${l.label}: ${l.capacity}`)
                        .join("; ")}
                    </td>
                    <td className="px-4 py-4 text-muted">
                      {space.equipment.join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="specyfikacja"
        className="section-anchor bg-anthracite text-paper"
      >
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              title="Specyfikacja techniczna — Karta Obiektu"
              description="Przegląd zaplecza scenicznego, audio, światła, multimediów i logistyki Hali 40A."
              tone="dark"
            />
            <PrintButton />
          </div>

          <div className="mt-12 grid gap-0 border-t border-white/15 md:grid-cols-2 lg:grid-cols-3">
            {techSpecSections.map((section) => (
              <div
                key={section.id}
                className="print-card border-b border-white/15 p-5 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <h3 className="font-display text-lg font-semibold">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-dark">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-brick" aria-hidden>
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
