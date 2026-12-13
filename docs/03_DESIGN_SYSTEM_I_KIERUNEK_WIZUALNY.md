# 03. Design System i Kierunek Wizualny — „Industrial Heritage meets Warm Hospitality”

> **Cel dokumentu:** Zdefiniowanie spójnego, niepowtarzalnego języka wizualnego dla **Hali Radość**. Strona nie może wyglądać jak „kolejny losowy szablon AI z fioletowymi gradientami” ani jak „stara strona parafialna”. Ma wyglądać jak **architektoniczna wizytówka jednej z najciekawszych hal eventowych w Gdańsku** — z subtelnym, ciepłym ukłonem w stronę gościnności Kościoła Radość.

---

## 1. Filozofia Art Direction: Stocznia + Ciepło + Kultura

Hala 40A ma unikalne DNA, którego nie ma żaden hotel konferencyjny:
1. **Surowe dziedzictwo Stoczni Cesarskiej:** czerwona cegła, stalowe kratownice, historia, przestrzeń, konkretne parametry techniczne (`HALA 40A`, `800 m²`, `54°21'N`).
2. **Życie, światło i gościnność:** ciepła kawa w foyer, otwarci ludzie, energia koncertów, radość wspólnoty.

**Kierunek estetyczny:** **Editorial Architectural / Modern Venue** — wysoki kontrast, dużo powietrza (whitespace), precyzyjne siatki (bento / editorial grid), wyrazista typografia i duże, autentyczne fotografie obiektu w centrum uwagi.

**Czego BEZWZGLĘDNIE unikamy (tzw. „AI Slop”):**
- Generycznych niebiesko-fioletowych gradientów i świecących neonów.
- Przeładowanych kart z grubymi cieniami (`drop-shadow-2xl`) i losowych emoji w nagłówkach.
- Znikających przy scrollowaniu sekcji (tzw. agresywny `opacity: 0` scroll-reveal, który dziś psuje `halaradosc.pl`).
- Pływających nagłówków zasłaniających tekst.

---

## 2. Paleta Kolorów (System Tokenów)

Zamiast ciężkiej, mrocznej „klubowej” czerni (jak np. typowe kluby techno), stosujemy **wyważony rytm kontrastowych sekcji**: ciepłą, architektoniczną jasność jako bazę do czytania oferty + głęboki stoczniowy antracyt w Hero, sekcji technicznej i stopce — przełamane jednym wyrazistym kolorem akcentowym.

| Rola | Nazwa tokenu | Wartość HEX | Zastosowanie i psychologia koloru |
| :--- | :--- | :--- | :--- |
| **Tło główne (Jasne)** | `Shipyard Paper` | `#F7F5F0` | Ciepła złamana biel (kolor jasnego betonu/papieru architektonicznego) — znacznie szlachetniejsza niż sterylne `#FFFFFF`. |
| **Powierzchnie kart (Jasne)** | `Warm White` | `#FFFFFF` | Karty przestrzeni, formularz konfiguratora, tabele parametrów (z subtelnym obramowaniem `#E5E0D8`). |
| **Tło ciemne (Hero / Tech / Footer)** | `Steel Anthracite` | `#121417` | Głęboki grafit stoczniowej stali — nadaje klasę premium, świetnie eksponuje zdjęcia koncertów i światła sceniczne. |
| **Powierzchnie kart (Ciemne)** | `Iron Surface` | `#1C2026` | Panele specyfikacji technicznej, karty na ciemnych sekcjach (obramowanie `rgba(255,255,255,0.10)`). |
| **Tekst główny (na jasnym)** | `Ink Charcoal` | `#16181D` | Maksymalna czytelność (kontrast > 14:1, pełna zgodność WCAG AAA). |
| **Tekst pomocniczy** | `Muted Slate` | `#5A606B` | Opisy, etykiety, metadane na jasnym tle (na ciemnym tle: `#A0A7B4`). |
| **Akcent główny (Stocznia + Radość)** | `Radość Amarant` | `#E72C57` | **Dokładny kolor `amarant` z oficjalnej identyfikacji Kościoła Radość** (`radosckosciol.org`). Używany OSZCZĘDNIE: wyłącznie na główne przyciski CTA, aktywne stany i kluczowe detale. |
| **Akcent uzupełniający (Cegła/Ciepło)** | `Brick Amber` | `#C86D3B` | Subtelne etykiety nawiązujące do cegły Hali 40A i aromatu kawiarni (np. badge kategorii, ciepłe detale). |

> **Dlaczego ten akcent jest genialny?**
> Gdy osoby z Kościoła Radość zobaczą subtelną obecność ich koloru koralowego (`#E13B5A`) w profesjonalnym, stoczniowym antracycie i ciepłym kremie, podświadomie poczują: *„To jest NAPRAWDĘ nasze miejsce, ktoś odrobił lekcję z naszej marki!”* — a jednocześnie klient biznesowy z Gdańska odbierze to jako ekskluzywną, nowoczesną identyfikację obiektu kulturalnego.

---

## 3. Typografia (Pełne wsparcie polskich znaków: `ą ć ę ł ń ó ś ź ż`)

W polskich projektach kluczowe jest użycie fontów, które mają perfekcyjne polskie znaki diakrytyczne (`extended Latin`). Stosujemy **triadę typograficzną** charakterystyczną dla stron architektury i nowoczesnych przestrzeni kultury:

1. **Nagłówki (Display / Editorial):** `Plus Jakarta Sans` lub `Syne` / `Space Grotesk` (wagi `600`, `700`) — geometryczna, pewna siebie, świetna do dużych tytułów sekcji i H1 z ciasnym trackingiem (`-0.025em`).
2. **Tekst główny (Body / UI):** `Inter` lub `Plus Jakarta Sans` (wagi `400`, `500`, `600`) — bezkompromisowa czytelność na telefonach i w formularzach.
3. **Detale techniczne i architektoniczne (Mono):** `JetBrains Mono` lub `IBM Plex Mono` (wagi `400`, `500`) — do etykiet typu `HALA 40A`, `~800 M²`, `UL. DOKOWA / ODLEWNIKÓW`, `01 / SALA GŁÓWNA`, współrzędnych i parametrów sal. *(Zwróć uwagę: na obecnej stronie próbowali użyć IBM Plex Mono, ale zepsuli ścieżki `http://` — my robimy to poprawnie przez `next/font/google`, lokalnie zoptymalizowane i bez błędów!)*

### Skala i rytm
- Duży, wyraźny kontrast między H1 (`clamp(2.5rem, 5vw, 4.5rem)`) a tekstem (`16px–18px`).
- Duże odstępy między sekcjami (`py-20` do `py-28` na desktopie) — przestrzeń daje poczucie jakości premium i oddechu, tak jak sama Hala!

---

## 4. Fotografia i Obsługa Mediów (Klucz do wiarygodności)

Strona przestrzeni eventowej **żyje zdjęciami**. Ponieważ tworzysz prototyp **przed** dostaniem od nich oficjalnej paczki zdjęć w wysokiej rozdzielczości:
- Zaprojektuj kontenery fotograficzne w czystych, stałych proporcjach (`16:9` w Hero, `4:3` w eksploratorze przestrzeni i realizacjach, `3:4` dla detali pionowych).
- W prototypie użyj starannie dobranych, legalnych zdjęć industrialnych przestrzeni eventowych / koncertowych / kawiarnianych (z Unsplash lub czystych, oznaczonych assetów lokalnych) **z czytelną architekturą katalogu `/public/images/`**, tak aby po spotkaniu z biurem Hali podmiana na ich prawdziwe zdjęcia z Hali 40A (koncerty, *UkraineRecovery*, Dzień Otwarty, kawiarnia) zajęła **dosłownie 5 minut** — bez grzebania w kodzie!
- Każde zdjęcie musi mieć elegancki, subtelny gradient (scrim) tam, gdzie leży na nim biały tekst, oraz poprawny opis `alt` po polsku (dla SEO i dostępności).

---

## 5. Mikro-interakcje, Motion i Standardy UX

- **Animacje w służbie treści, nigdy przeciwko niej:** Delikatne, krótkie przejścia (`200–350 ms`, `ease-out`) przy przełączaniu zakładek przestrzeni, kroków konfiguratora i akordeonu FAQ. **Żadna sekcja nie może pozostać niewidoczna po szybkim przewinięciu** (szanujemy `prefers-reduced-motion`).
- **Nawigacja (Sticky Header):** Czysty, pełnoszerokościowy pasek z subtelnym rozmyciem (`backdrop-blur`) po przewinięciu i wyraźnym marginesem górnym dla sekcji (`scroll-mt-24`), dzięki czemu nagłówek **nigdy nie zasłania tytułów sekcji**.
- **Mobile-First (ponad 70% pierwszych wizyt to telefon!):**
  - Zero poziomego przewijania (`overflow-x-hidden` z rozwagą, responsywne gridy).
  - Na telefonie czytelne menu wysuwane (drawer) + zawsze dostępny, wyraźny przycisk **`Zapytaj o termin`**.
  - Wszystkie numery telefonu (`tel:`), adresy e-mail (`mailto:`) i linki do nawigacji są w pełni klikalne jednym dotknięciem kciuka.
- **Widok do druku (`@media print`) dla Karty Obiektu:** Gdy agencja eventowa kliknie *„Pobierz / Wydrukuj Kartę Obiektu”*, strona automatycznie chowa nawigację i zbędne elementy, renderując czysty, jedno- lub dwustronicowy dokument specyfikacji Hali 40A gotowy do zapisania jako PDF!

---

## 6. Standardy Techniczne (Definicja „Profesjonalnej Jakości”)

Projekt zbudowany w Cursorze musi spełniać realne kryteria produkcyjne:
- **Lighthouse (Mobile & Desktop):** Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- **Semantyczny HTML5:** Jeden `<h1>` na podstronę, logiczna hierarchia `<h2>`–`<h3>`, poprawne etykiety `<label>` w formularzach, pełna obsługa klawiatury (`Tab`, `Enter`, `Esc`) i czytelne stany `focus-visible`.
- **SEO & Social Sharing:** Unikalne `<title>` i `meta description` dla każdej podstrony, tagi Open Graph (żeby link wysłany na Messengerze/LinkedInie/WhatsAppie wyglądał profesjonalnie!) oraz dane strukturalne **JSON-LD (`EventVenue`)** z adresem Stoczni Cesarskiej w Gdańsku.
- **Czysta warstwa danych:** Wszystkie teksty, lista sal, parametry, realizacje, FAQ i dane kontaktowe trzymane w czytelnej warstwie danych (np. `src/data/`), całkowicie oddzielonej od komponentów UI — gotowej do natychmiastowego podmienienia danych po spotkaniu z biurem Hali lub podpięcia pod darmowy CMS.
