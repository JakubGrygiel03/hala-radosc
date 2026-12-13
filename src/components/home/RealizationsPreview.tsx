import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { realizations } from "@/data/realizations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function RealizationsPreview() {
  const items = realizations.slice(0, 4);

  return (
    <section
      id="realizacje-preview"
      className="section-anchor bg-paper"
      aria-labelledby="realizacje-preview-title"
    >
      <div className="container-site">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="realizacje-preview-title"
            title="Wybrane wydarzenia w Hali 40A"
            description="Dowód kompetencji zamiast gołej galerii — konferencje, koncerty, kultura miejska i warsztaty."
          />
          <Button href="/realizacje" variant="secondary" className="shrink-0">
            Wszystkie realizacje
          </Button>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {items.map((item) => (
            <article key={item.id}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2px]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4">
                <p className="text-xs tracking-[0.08em] text-brick uppercase">
                  {item.categoryLabel}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-semibold text-ink md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
                <Link
                  href={`/kontakt?typ=${item.inquiryEventType}#konfigurator`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amarant hover:text-amarant-hover"
                >
                  Zorganizuj podobne
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
