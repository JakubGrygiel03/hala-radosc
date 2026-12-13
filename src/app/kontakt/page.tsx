import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryConfiguratorLazy } from "@/components/inquiry/InquiryConfiguratorLazy";
import { LocationFaq } from "@/components/home/LocationFaq";
import { Button } from "@/components/ui/Button";
import { CinematicHero } from "@/components/ui/CinematicHero";
import { church } from "@/data/church";
import { contact } from "@/data/contact";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Kontakt i dojazd",
  description:
    "Skontaktuj się z Halą Radość: konfigurator zapytania o wynajem, dane kontaktowe, dojazd do Stoczni Cesarskiej (Hala 40A) i FAQ.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <CinematicHero
        title="Porozmawiajmy o Twoim wydarzeniu"
        subtitle="Wypełnij konfigurator albo napisz / zadzwoń bezpośrednio. Chętnie umówimy wizję lokalną przy kawie."
        image={images.pageHeroes.contact}
        meta={`${contact.hallCode} · ${contact.address.district} · ${contact.address.city}`}
        actions={
          <>
            <Button href="#konfigurator" variant="primary">
              Wypełnij zapytanie
            </Button>
            <Button href={`tel:${contact.phone}`} variant="outline-light">
              Zadzwoń
            </Button>
          </>
        }
      />

      <section className="border-b border-border-light bg-paper">
        <div className="container-site py-10 md:py-12">
          <ul className="grid gap-8 sm:grid-cols-3">
            <li>
              <Mail className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">E-mail</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <Phone className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">Telefon</p>
              <a
                href={`tel:${contact.phone}`}
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <MapPin className="size-5 text-brick" aria-hidden />
              <p className="mt-3 text-xs tracking-[0.06em] text-muted">Adres</p>
              <a
                href={contact.maps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-semibold text-ink hover:text-amarant"
              >
                {contact.hallCode}, {contact.address.district}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <InquiryConfiguratorLazy />

      <section className="border-y border-border-light bg-paper py-12">
        <div className="container-site max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Sprawy kościelne (nie wynajem Hali)
          </h2>
          <p className="mt-3 text-muted">
            Biuro {church.name}: {church.office.street}, {church.office.city}
          </p>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-brick" aria-hidden />
              <a
                href={`mailto:${church.office.email}`}
                className="font-medium text-amarant hover:text-amarant-hover"
              >
                {church.office.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-brick" aria-hidden />
              <a
                href={`tel:${church.office.phone}`}
                className="font-medium text-amarant hover:text-amarant-hover"
              >
                {church.office.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 text-brick" aria-hidden />
              <span>{church.office.hours}</span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">{church.office.note}</p>
          <a
            href={church.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-sm font-semibold text-amarant hover:text-amarant-hover"
          >
            Przejdź do {church.website.replace("https://", "")}
          </a>
        </div>
      </section>

      <LocationFaq />
    </>
  );
}
