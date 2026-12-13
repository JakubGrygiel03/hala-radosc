import { eventFormats } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EventFormats() {
  return (
    <section className="section-pad bg-warm-white" aria-labelledby="formaty-title">
      <div className="container-site">
        <SectionHeading
          id="formaty-title"
          title="Co zorganizujesz w Hali Radość?"
          description="Jeden obiekt — wiele scenariuszy. Od międzynarodowej konferencji po kameralny warsztat przy kawie."
        />

        <ul className="mt-14 border-t border-border-light">
          {eventFormats.map((format) => (
            <li
              key={format.id}
              className="grid gap-3 border-b border-border-light py-7 md:grid-cols-[minmax(0,0.9fr)_1.2fr] md:gap-10 md:py-9"
            >
              <h3 className="font-display text-2xl font-semibold text-ink md:text-[1.65rem]">
                {format.title}
              </h3>
              <p className="text-base leading-relaxed text-muted md:pt-1">
                {format.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
