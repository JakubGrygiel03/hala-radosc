"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { spaces, type SpaceId } from "@/data/spaces";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function SpacesExplorer() {
  const [activeId, setActiveId] = useState<SpaceId>("sala-glowna");
  const reduceMotion = useReducedMotion();
  const active = spaces.find((s) => s.id === activeId) ?? spaces[0];

  return (
    <section
      id="przestrzenie"
      className="section-anchor bg-paper"
      aria-labelledby="przestrzenie-title"
    >
      <div className="container-site">
        <SectionHeading
          id="przestrzenie-title"
          title="Cztery strefy, jeden elastyczny obiekt"
          description="Przełącz zakładki i sprawdź, jak Hala 40A dopasowuje się do konferencji, koncertu, gali lub warsztatu."
        />

        <div
          role="tablist"
          aria-label="Strefy obiektu"
          className="mt-12 flex flex-wrap gap-x-3 gap-y-1 border-b border-border-light pb-px sm:gap-x-6"
        >
          {spaces.map((space) => {
            const selected = space.id === activeId;
            return (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={selected}
                id={`tab-${space.id}`}
                aria-controls={`panel-${space.id}`}
                className={cn(
                  "border-b-2 pb-3 text-sm font-medium transition-colors",
                  selected
                    ? "border-amarant text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
                onClick={() => setActiveId(space.id)}
              >
                {space.shortName}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-14"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-iron">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="absolute inset-0"
                initial={reduceMotion ? false : { opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0.35 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={cn("object-cover", active.image.objectClassName)}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center lg:py-4">
            <h3 className="font-display text-3xl font-semibold text-ink md:text-[2.1rem]">
              {active.name}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {active.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2">
              {active.uses.map((use) => (
                <span
                  key={use}
                  className="text-sm font-medium text-ink/80 underline decoration-border-light underline-offset-4"
                >
                  {use}
                </span>
              ))}
            </div>

            <ul className="mt-8 space-y-4 border-t border-border-light pt-8">
              {active.layouts.map((layout) => (
                <li key={layout.label} className="grid gap-1 sm:grid-cols-[minmax(0,0.9fr)_1.1fr] sm:gap-6">
                  <span className="text-sm font-semibold text-ink">
                    {layout.label}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {layout.capacity}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={`/przestrzenie#${active.id}`}
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-amarant hover:text-amarant-hover"
            >
              Pełne porównanie stref
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
