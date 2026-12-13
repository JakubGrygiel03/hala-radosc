import type { Metadata } from "next";
import { contact } from "@/data/contact";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności strony Hala Radość — zasady przetwarzania danych z formularza zapytań o wynajem.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PolitykaPrywatnosciPage() {
  return (
    <section className="section-pad bg-paper">
      <div className="container-site max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink md:text-4xl">
          Polityka prywatności
        </h1>
        <div className="prose-hala mt-8 space-y-6 text-base leading-relaxed text-muted">
          <p>
            Administratorem danych przekazanych przez formularz zapytania na
            stronie {contact.siteUrl.replace("https://", "")} jest Hala Radość
            ({contact.hallCode}), kontakt:{" "}
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-amarant"
            >
              {contact.email}
            </a>
            .
          </p>
          <h2 className="font-display text-xl font-semibold text-ink">
            Jakie dane zbieramy?
          </h2>
          <p>
            Imię i nazwisko, adres e-mail, numer telefonu, nazwa organizacji
            (opcjonalnie) oraz treść zapytania o wynajem (typ wydarzenia, liczba
            gości, wybrane strefy, termin, uwagi).
          </p>
          <h2 className="font-display text-xl font-semibold text-ink">
            W jakim celu?
          </h2>
          <p>
            Wyłącznie w celu odpowiedzi na zapytanie o dostępność i wycenę
            wynajmu Hali Radość oraz — jeśli wyrazisz zgodę — kontaktu
            związanego z organizacją wydarzenia.
          </p>
          <h2 className="font-display text-xl font-semibold text-ink">
            Podstawa i okres
          </h2>
          <p>
            Przetwarzanie odbywa się na podstawie zgody oraz prawnie
            uzasadnionego interesu (obsługa zapytań B2B). Dane przechowujemy
            przez okres niezbędny do obsługi zapytania i ewentualnej współpracy,
            nie dłużej niż wymagają przepisy.
          </p>
          <h2 className="font-display text-xl font-semibold text-ink">
            Twoje prawa
          </h2>
          <p>
            Masz prawo dostępu do danych, ich sprostowania, usunięcia,
            ograniczenia przetwarzania oraz cofnięcia zgody. W sprawie realizacji
            praw napisz na {contact.email}.
          </p>
          <p className="text-sm">
            Niniejsza polityka ma charakter uproszczony i może zostać
            uzupełniona po wdrożeniu produkcyjnym wspólnie z biurem Hali Radość.
          </p>
        </div>
      </div>
    </section>
  );
}
