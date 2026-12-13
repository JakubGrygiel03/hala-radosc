import Image from "next/image";
import { images } from "@/data/images";
import { techItems } from "@/data/tech";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechSection() {
  return (
    <section
      id="technika"
      className="section-anchor bg-anthracite text-paper"
      aria-labelledby="technika-title"
    >
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="technika-title"
            title="Wchodzisz i działasz"
            description="Hala Radość pracuje co tydzień z zespołem muzycznym na żywo i transmisją wideo — to nie pusta skorupa, tylko działający obiekt z realną infrastrukturą."
            tone="dark"
          />

          <ul className="mt-12 grid gap-0 border-t border-white/15 sm:grid-cols-2">
            {techItems.map((item) => (
              <li
                key={item.id}
                className="border-b border-white/15 px-0 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
              >
                <h3 className="font-display text-lg font-semibold text-paper">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-dark">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10" data-print-hide="true">
            <Button href="/przestrzenie#specyfikacja" variant="primary">
              Pobierz Kartę Obiektu (PDF / Wydruk)
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
          <Image
            src={images.tech.src}
            alt={images.tech.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="scrim-bottom absolute inset-0" aria-hidden />
          <p className="absolute bottom-4 left-4 text-xs tracking-[0.08em] text-paper/90 uppercase">
            Scena · AV · Streaming
          </p>
        </div>
      </div>
    </section>
  );
}
