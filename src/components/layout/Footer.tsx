import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { church } from "@/data/church";
import { contact } from "@/data/contact";
import { navigation } from "@/data/content";

export function Footer() {
  return (
    <footer className="no-print bg-anthracite text-paper">
      <div className="container-site grid gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2.2fr)] lg:gap-14">
        <div>
          <p className="font-display text-xl font-semibold">Hala Radość</p>
          <p className="mt-2 text-xs tracking-wide text-muted-dark">
            {contact.hallCode} · Stocznia Cesarska
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-dark">
            Industrialna przestrzeń eventowa w sercu Gdańskiej Stoczni —
            konferencje, koncerty, gale i wydarzenia z energią.
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-dark">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brick" aria-hidden />
            <span>{contact.address.full}</span>
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              Nawigacja
            </p>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/90 transition-colors hover:text-amarant"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/kontakt"
                  className="text-sm text-paper/90 transition-colors hover:text-amarant"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="text-sm text-paper/90 transition-colors hover:text-amarant"
                >
                  Polityka prywatności
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              Kontakt bezpośredni
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <Mail className="size-4 text-brick" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <Phone className="size-4 text-brick" aria-hidden />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.maps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amarant"
                >
                  <MapPin className="size-4 text-brick" aria-hidden />
                  Otwórz w Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-brick uppercase">
              Gospodarz & Social
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={church.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  {church.name} — {church.website.replace("https://", "")}
                </a>
              </li>
              <li>
                <a
                  href={church.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  YouTube {church.social.youtube.handle}
                </a>
              </li>
              <li>
                <a
                  href={church.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  Instagram {church.social.instagram.handle}
                </a>
              </li>
              <li>
                <a
                  href={church.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/90 hover:text-amarant"
                >
                  Facebook {church.social.facebook.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hala Radość · Gdańsk</p>
          <p>
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-paper"
            >
              {contact.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
