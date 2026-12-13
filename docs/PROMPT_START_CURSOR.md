# GOTOWY PROMPT DO WKLEJENIA W CURSOR (Onboarding Dewelopera — Hala Radość 2.0)

> **Instrukcja użycia:** Otwórz folder `HalaRadość` w Cursorze, przełącz czat na tryb **Agent / Composer** (zalecany model: Claude Sonnet/Opus lub Gemini Pro), skopiuj cały tekst poniżej linii `---` i wklej do Cursora.

---

Cześć! Witam Cię na pokładzie projektu **Hala Radość 2.0 (`halaradosc.pl`)**. Wdrażam Cię właśnie jako naszego **Principal Frontend Architecta i Product Designera**. Twoim zadaniem jest zbudowanie tej strony **kompletnie od zera** w tym repozytorium — na poziomie komercyjnej realizacji klasy premium.

Zanim napiszesz choćby jedną linijkę kodu, chcę, żebyś zrozumiał **cały kontekst projektu, dlaczego robimy każdą funkcję oraz z jakiego dokumentu w folderze `docs/` masz korzystać na każdym etapie**. Nie pomijaj żadnego pliku — każdy z nich pełni konkretną rolę.

---

### KROK 0: Twój Onboarding — Mapa dokumentów w `docs/` (Przeczytaj wszystkie przed startem!)

Przejrzyj dokładnie następujące pliki znajdujące się w tym projekcie:

1. **`@docs/00_PRZEWODNIK_PROJEKTU.md`** — szybki przegląd struktury dokumentacji.
2. **`@docs/01_STRATEGIA_I_AUDYT_BIZNESOWY.md`** — **DLACZEGO to robimy.** Poznasz kontekst biznesowy Hali Radość (zabytkowa Hala 40A, ~800 m² w Stoczni Cesarskiej w Gdańsku, wynajmowana B2B/kulturalnie w tyg., a w niedziele o 10:30 będąca domem Kościoła Radość), 3 persony użytkowników oraz listę realnych problemów biura Hali, które nasz produkt ma rozwiązać.
3. **`@docs/06_AUDYT_TECHNICZNY_OBECNYCH_STRON.md`** — **CO DZIŚ NIE DZIAŁA i czego NIE wolno powtórzyć.** Zobaczysz pełną analizę obecnego, niedokończonego WordPressa (`halaradosc.pl` wygenerowanego kreatorem Extendify AI — z martwym CTA, błędami Mixed Content, 2,35 MB PNG, czarnym prostokątem zamiast mapy, znikającymi sekcjami i 2 różnymi numerami tel.) oraz analizę strony kościelnej (`radosckosciol.org`), z której wyciągnęliśmy dokładny kolor akcentowy marki-matki (`#E72C57` — amarant).
4. **`@docs/02_ARCHITEKTURA_INFORMACJI_I_COPYWRITING.md`** — **CO MA BYĆ NA STRONIE (Struktura i Treść).** Masz tam mapę 4 tras, ścieżki użytkowników i gotowe, naturalne polskie teksty dla każdej sekcji, konfiguratora eventowego, dojazdu w Stoczni Cesarskiej oraz FAQ. Zakaz stosowania „Lorem Ipsum”.
5. **`@docs/03_DESIGN_SYSTEM_I_KIERUNEK_WIZUALNY.md`** — **JAK TO MA WYGLĄDAĆ (Art Direction & Standardy).** Motyw *„Industrial Heritage meets Warm Hospitality”*, dokładna paleta kolorów (`#F7F5F0`, `#121417`, `#E72C57`, `#C86D3B`), typografia z pełnym `latin-ext`, zasady animacji, fotografii i widoku do druku PDF (`@media print`).
6. **`@docs/04_PLAN_ROZEGRANIA_I_PITCH_DO_KOSCIOLA.md`** — **JAK TO BĘDZIE PREZENTOWANE.** Przeczytaj szczególnie scenariusz 15-minutowego spotkania przy kawie — strona będzie pokazywana na żywo na laptopie i telefonie jako klikalne demo na Vercel. Musi robić natychmiastowy efekt „WOW” i działać bez zająknięcia od pierwszego kliknięcia.
7. **`@docs/05_MASTER_PROMPT_CURSOR.md`** — **TWOJA GŁÓWNA SPECYFIKACJA TECHNICZNA I FUNKCJONALNA.** Szczegółowy brief architektoniczny (stack, zasady separacji danych od UI, zakres wszystkich 4 tras i kryteria jakości).

> **Ważna zasada organizacyjna:** Katalog `docs/` musi pozostać nietknięty. Nową aplikację Next.js zainicjuj czysto w katalogu głównym tego projektu.

---

### PLAN PRACY KROK PO KROKU (Realizuj faza po fazie, weryfikując po każdej!)

Nie pisz wszystkiego chaotycznie naraz. Pracuj jak doświadczony senior — przechodź przez kolejne etapy i po każdym krótko sprawdź, czy nic nie jest zepsute:

#### ETAP 1: Fundament, Stack i Konfiguracja
- **Na czym budujesz:** Next.js (najnowszy stabilny App Router), TypeScript (`strict`), Tailwind CSS, `framer-motion`, `lucide-react`, fonty przez `next/font/google` z podzbiorem `latin-ext` (dla perfekcyjnych polskich znaków `ą ć ę ł ń ó ś ź ż`).
- **Posiłkuj się:** `@docs/03_DESIGN_SYSTEM_I_KIERUNEK_WIZUALNY.md` (tokeny kolorów i fontów) oraz `@docs/05_MASTER_PROMPT_CURSOR.md` i `@docs/06_AUDYT_TECHNICZNY_OBECNYCH_STRON.md`.
- **Co ma tu powstać:**
  - Zainicjowany, czysty projekt z globalnymi tokenami design systemu.
  - Przekierowania `301` dla starych, niedokończonych ścieżek z obecnego WordPressa (`/o-nas`, `/sala-koncertowa`, `/sala-konferencyjne`, `/foyer`, `/kawiarnia`, `/nasze-realizacje`).
  - Pełna baza SEO (`metadata`, Open Graph, `sitemap`, `robots`, język dokumentu `lang="pl"`, dane strukturalne JSON-LD typu `EventVenue` dla Hali 40A w Gdańsku).

#### ETAP 2: Warstwa Danych (Single Source of Truth)
- **Posiłkuj się:** `@docs/02_ARCHITEKTURA_INFORMACJI_I_COPYWRITING.md` oraz `@docs/01_STRATEGIA_I_AUDYT_BIZNESOWY.md`.
- **Dlaczego to ważne:** Po spotkaniu z biurem Hali Radość właściciel repozytorium będzie musiał w 5 minut podmienić prawdziwe zdjęcia, potwierdzić numer telefonu i dopisać finalne pojemności sal bez grzebania w komponentach.
- **Co ma tu powstać:**
  - Czysto wydzielona, typowana warstwa danych (wszystkie polskie teksty, 4 strefy obiektu, parametry techniczne, realizacje, FAQ, linki do ekosystemu Kościoła Radość oraz konfiguracja kontaktowa).
  - Jawne, czytelne komentarze w konfiguracji przy polach wymagających finalnego potwierdzenia z biurem Hali (np. konflikt numeru telefonu `...757 929` vs `...797 929` opisany w `06` oraz orientacyjne pojemności sal).
  - Dobrze zorganizowane obrazy demo (realistyczne, estetyczne zdjęcia industrialnych wnętrz/koncertów/konferencji/kawiarni z poprawnymi `alt` po polsku) przygotowane tak, by łatwo podmienić je na lokalne pliki z Hali 40A.

#### ETAP 3: Nawigacja, Stopka i Strona Główna (`/`)
- **Posiłkuj się:** `@docs/02_ARCHITEKTURA_INFORMACJI_I_COPYWRITING.md`, `@docs/03_DESIGN_SYSTEM_I_KIERUNEK_WIZUALNY.md`, `@docs/05_MASTER_PROMPT_CURSOR.md`.
- **Co ma tu powstać:**
  - Responsywny **Sticky Header** (logo `HALA RADOŚĆ`, max 4 linki + wyraźny przycisk `Zapytaj o termin`, wygodne menu mobilne) — **nigdy nie może nachodzić na tytuły sekcji**.
  - Kompletna strona główna `/` z pełną ścieżką decyzyjną:
    1. **Hero** (klimat Stoczni Cesarskiej, 2 działające CTA, pasek 4 kluczowych metryk).
    2. **Interaktywny Eksplorator 4 Przestrzeni** (przełączane zakładki: Sala Główna, Sale Konferencyjne, Foyer, Kawiarnia — ze zdjęciem, opisem, tagami i układami pojemności).
    3. **Formaty Wydarzeń** (4 konkretne karty zastosowań B2B i kulturalnych).
    4. **Zaplecze Techniczne** (ciemna sekcja + przycisk do Karty Obiektu / PDF).
    5. **Wybrane Realizacje** (dowód społeczny: m.in. konferencja typu *UkraineRecovery*, koncert, Dzień Otwarty / Noc Muzeów, warsztaty).
    6. **Historia Hali 40A & Gospodarz Miejsca** — elegancki, nienachalny most do **Kościoła Radość** (*Niedziela o 10:30* + realne linki do `radosckosciol.org`, YouTube `@radosckosciol`, Instagram `@radosckosciol`, Facebook `@radosckosciol`, *Radość Podcast* na Spotify).
    7. **Interaktywny 3-krokowy Konfigurator Zapytania o Event** z podglądem briefu aktualizującym się na żywo, walidacją, bezpiecznym endpointem API (gotowym na Resend/Web3Forms przez env) oraz **uczciwym trybem demo** (ekran potwierdzenia + przycisk „Skopiuj brief” + `mailto:` fallback).
    8. **Dojazd (Stocznia Cesarska: ul. Dokowa / ul. Odlewników + SKM) z czystą, niezasłoniętą mapą** oraz **akordeonem FAQ**.
  - Ciemna, uporządkowana **Stopka** ze wszystkimi klikalnymi danymi (`tel:`, `mailto:`, Google Maps) i linkami.

#### ETAP 4: Podstrony Pro (`/przestrzenie`, `/realizacje`, `/kontakt`) + Widok PDF
- **Posiłkuj się:** `@docs/05_MASTER_PROMPT_CURSOR.md` i `@docs/02_ARCHITEKTURA_INFORMACJI_I_COPYWRITING.md`.
- **Co ma tu powstać:**
  - **`/przestrzenie`:** Rozbudowany opis 4 stref + czytelna **tabela porównawcza przestrzeni i układów** + specyfikacja techniczna (Rider Overview) + działający przycisk **„Drukuj / Zapisz Kartę Obiektu jako PDF”** z dopracowanymi stylami `@media print`.
  - **`/realizacje`:** Portfolio z działającym filtrowaniem po kategoriach i przyciskiem „Zorganizuj podobne wydarzenie” przenoszącym do konfiguratora z automatycznie wybranym typem wydarzenia.
  - **`/kontakt`:** Dedykowana strona z danymi Hali, konfiguratorem, wskazówkami dojazdu oraz dyskretnym odniesieniem do biura Kościoła Radość (`ul. Menonitów 2a`, `biuro@radosckosciol.org`).
  - Prosta podstrona (lub modal) z Polityką Prywatności.

#### ETAP 5: Samodzielna Kontrola Jakości (Sprawdź sam siebie przed oddaniem!)
**Nie kończ pracy na „napisałem kod”.** Zachowaj się jak odpowiedzialny Senior Engineer i **samodzielnie zweryfikuj cały projekt**:
1. Uruchom build produkcyjny (`npm run build`) oraz linter/TypeScript — napraw absolutnie każdy błąd i ostrzeżenie.
2. Przejdź po kodzie i zweryfikuj naszą checklistę jakości (porównując z błędami ze starego `halaradosc.pl` w `@docs/06_AUDYT_TECHNICZNY_OBECNYCH_STRON.md`):
   - Czy wszystkie linki, przyciski CTA i zakładki działają? (Zero martwych kotwic i pustych `href=""`!)
   - Czy nie ma agresywnych animacji `opacity: 0`, przez które sekcje mogłyby znikać podczas przewijania?
   - Czy na szerokości mobilnej (`360–390 px`) nie ma nigdzie poziomego paska przewijania?
   - Czy hierarchia nagłówków (`H1 → H2 → H3`), kontrast kolorów, `aria-label` oraz `alt` na zdjęciach są w 100% poprawne? (I brak zagnieżdżania `<button>` wewnątrz `<a>`!)
   - Czy polskie znaki działają poprawnie we wszystkich fontach (nagłówki, body, mono)?
   - Czy wszystkie 3 kroki konfiguratora, kopiowanie briefu oraz widok `@media print` działają czysto?
   - Czy mapa Google ładuje się bez zasłaniających bloków i bez błędów?

#### ETAP 6: Raport Końcowy i Instrukcja Przekazania
Po pełnym, zielonym buildzie przedstaw mi zwięzłe podsumowanie:
1. Co dokładnie zostało zbudowane i jakie usprawnienia względem obecnego `halaradosc.pl` zostały wdrożone.
2. Wyniki Twojej samodzielnej weryfikacji (build, lint, checklist UX/mobile/SEO).
3. Krótką instrukcję: jak uruchomić projekt lokalnie (`npm run dev`), jak wrzucić go w 3 minuty na darmowy **Vercel** oraz dokładną listę plików, w których podmienię zdjęcia i finalny numer telefonu po spotkaniu z biurem Hali Radość.

Zaczynaj od **KROKU 0** — przeczytaj najpierw pliki w `docs/`, a potem płynnie zrealizuj wszystkie etapy od 1 do 6. Powodzenia!
