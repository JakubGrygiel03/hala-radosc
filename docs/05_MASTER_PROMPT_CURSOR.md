# 05. MASTER PROMPT DLA CURSORA — Projekt „Hala Radość 2.0” (od zera)

> **Jak użyć tego pliku w Cursorze:**
> 1. Otwórz folder `HalaRadość` w Cursorze.
> 2. Otwórz tryb **Agent / Composer** (zalecany model klasy Claude Sonnet / Opus lub Gemini Pro).
> 3. Skopiuj całą treść poniżej linii `---` **ALBO** wpisz po prostu:
>    `Przeczytaj dokładnie @docs/05_MASTER_PROMPT_CURSOR.md (oraz pomocniczo @docs/02_ARCHITEKTURA_INFORMACJI_I_COPYWRITING.md i @docs/03_DESIGN_SYSTEM_I_KIERUNEK_WIZUALNY.md) i zrealizuj cały projekt od zera zgodnie z opisanymi fazami.`
> 4. Jeśli folder projektu jest pusty (poza katalogiem `docs/`), pozwól Cursorowi zainicjować projekt w katalogu głównym (z zachowaniem folderu `docs/`).

---

## ROLA I STANDARD JAKOŚCI

Wciel się w rolę **Principal Product Designera i Senior Frontend Architecta** z topowego europejskiego studia cyfrowego. Twoim zadaniem jest zaprojektowanie i zbudowanie od zera kompletnej, produkcyjnej aplikacji webowej dla **Hali Radość (Hala 40A, Stocznia Cesarska, Gdańsk)** — odrestaurowanej, wielofunkcyjnej industrialnej przestrzeni eventowej, kulturalnej i społecznej.

To projekt tworzony pro bono jako profesjonalny prototyp gotowy do wdrożenia na docelowej domenie `halaradosc.pl`. Musi prezentować jakość komercyjnej realizacji klasy premium (na poziomie najlepszych obiektów eventowych w Polsce i Europie), działać bezbłędnie na urządzeniach mobilnych oraz realnie ułatwiać codzienną pracę biuru obiektu.

**Język aplikacji i wszystkich treści dla użytkownika:** 100% naturalny, nowoczesny, konkretny **język polski** (zero tekstów „Lorem Ipsum”, zero anglicyzmów tam, gdzie istnieje naturalny polski odpowiednik, pełna obsługa polskich znaków diakrytycznych `ą ć ę ł ń ó ś ź ż`).

---

## 1. KONTEKST BIZNESOWY I CELE PROJEKTU

### Czym jest Hala Radość?
- **Obiekt:** Zrewitalizowana zabytkowa **Hala 40A (dawna wręgownia)** na terenie **Stoczni Cesarskiej w Gdańsku** (łączna powierzchnia ok. **800 m²**, wejście od strony **ul. Dokowej 1 / ul. Odlewników**, 80-863 Gdańsk, ok. 10 min pieszo z dworca Gdańsk Główny / SKM Gdańsk Stocznia).
- **Podwójna rola miejsca:**
  1. **Poniedziałek–Sobota (główny cel strony):** Wynajem komercyjny, kulturalny i społeczny — konferencje biznesowe i międzynarodowe (np. *UkraineRecovery*), koncerty muzyczne, gale, szkolenia, warsztaty, wystawy sztuki i wydarzenia miejskie (np. *Noc Muzeów*, *Dzień Otwarty*).
  2. **Niedziela (godz. 10:30):** Gospodarzem i sercem miejsca jest **Kościół Radość** (współczesna gdańska wspólnota ewangelikalna, `radosckosciol.org`). Nabożeństwa z muzyką na żywo, transmisjami YouTube i kawiarnią w foyer — otwarte dla każdego.
- **Konkurencja lokalna:** Obiekt konkuruje o klientów eventowych z takimi miejscami w Gdańsku jak *Plenum*, *Stary Maneż* czy *Montownia*.

### Jakie problemy musi rozwiązać nowa strona?
1. **Zbudować natychmiastowe zaufanie B2B i kulturalne** — pokazać 4 konkretne strefy obiektu, zaplecze techniczne (scena, nagłośnienie, oświetlenie, streaming, kawiarnia) i dowód społeczny w postaci realizacji.
2. **Oszczędzić czas biura Hali** — zamiast gołego adresu e-mail, dostarczyć **interaktywny, 3-krokowy konfigurator zapytania o event**, który zamienia chaotyczne zapytania klientów w ustrukturyzowany brief (typ wydarzenia, liczba gości, wybrane strefy, potrzeby techniczne/kawiarniane, data).
3. **Ułatwić pracę agencjom eventowym i realizatorom** — udostępnić przejrzystą specyfikację techniczną oraz **Kartę Obiektu gotową do druku / zapisania jako PDF**.
4. **Rozwiązać problem logistyki w Stoczni Cesarskiej** — czytelnie wyjaśnić relację adresów (ul. Dokowa / ul. Odlewników), dojście z SKM, parking i osadzić czystą, niezasłoniętą mapę z linkiem do Google Maps.
5. **Zbudować elegancki most do Kościoła Radość** — z wyczuciem i klasą przedstawić gospodarza miejsca, niedzielne spotkania (10:30) oraz wszystkie ich oficjalne kanały (`radosckosciol.org`, YouTube `@radosckosciol`, Instagram `@radosckosciol`, Facebook `@radosckosciol`, *Radość Podcast* na Spotify).

---

## 2. STACK TECHNOLOGICZNY I ARCHITEKTURA („NA CZYM” I „JAK”)

Zbuduj projekt w oparciu o nowoczesny, lekki, darmowy w utrzymaniu stack (docelowy hosting: **Vercel** lub **Cloudflare Pages** za 0 zł):

- **Framework:** Next.js (najnowsza stabilna wersja, **App Router**, pełne wsparcie React Server Components i SEO metadata API).
- **Język:** TypeScript (tryb strict — zero błędów typowania).
- **Stylowanie:** Tailwind CSS (z centralnymi zmiennymi CSS dla tokenów kolorów i typografii).
- **Typografia:** Google Fonts ładowane lokalnie i bezbłędnie przez `next/font/google` z podzbiorem `latin-ext` (dla idealnych polskich znaków):
  - Nagłówki: `Plus Jakarta Sans` lub `Space Grotesk` (wyraziste, nowoczesne, ciasny tracking).
  - Tekst główny: `Inter` (maksymalna czytelność).
  - Detale architektoniczne / parametry techniczne: `IBM Plex Mono` lub `JetBrains Mono`.
- **Ikony i mikro-animacje:** `lucide-react` + `framer-motion` (stosowane oszczędnie, płynnie, z pełnym poszanowaniem `prefers-reduced-motion` — **absolutny zakaz** chowania całych sekcji pod agresywnym `opacity: 0` wywołującym puste ekrany podczas szybkiego scrollowania!).
- **Architektura separacji treści od kodu (Single Source of Truth):**
  - Wszystkie teksty, konfiguracja danych kontaktowych, lista przestrzeni z parametrami, realizacje, elementy specyfikacji technicznej, FAQ i linki społecznościowe muszą być wydzielone w czystej, typowanej warstwie danych (np. osobny katalog danych), całkowicie oddzielonej od komponentów prezentacyjnych.
  - Zaprojektuj tę warstwę tak, aby osoba nietechniczna lub przyszła integracja z lekkim darmowym CMS-em (np. Sanity / Keystatic) mogła w kilka minut podmienić zdjęcia, zaktualizować numer telefonu albo dodać nową realizację bez ingerencji w layout.
- **Konfiguracja przekierowań i czystego SEO:**
  - Uwzględnij w konfiguracji aplikacji mapowanie starych ścieżek WordPressa (`/o-nas`, `/sala-koncertowa`, `/sala-konferencyjne`, `/foyer`, `/kawiarnia`, `/nasze-realizacje`) jako przekierowania (301) na nowe trasy.
  - Wygeneruj dynamiczne lub statyczne `sitemap` i `robots`, kompletne metadane `<title>`, `description`, Open Graph oraz dane strukturalne **JSON-LD typu `EventVenue`** z gdańską lokalizacją obiektu.
- **Obsługa formularza (Gotowy do dema i produkcji):**
  - Formularz w konfiguratorze musi mieć pełną walidację po stronie klienta i serwera (lub dedykowanego endpointu API w Next.js) z czytelną architekturą gotową do podpięcia darmowego dostawcy poczty (np. Resend lub Web3Forms poprzez zmienne środowiskowe).
  - W trybie demonstracyjnym (bez skonfigurowanego klucza API) wysłanie briefu musi działać płynnie i uczciwie: wyświetlić eleganckie potwierdzenie z podsumowaniem całego briefu, przycisk **„Skopiuj treść zapytania”** oraz opcję **„Otwórz w programie pocztowym (`mailto:`)”**, dzięki czemu prototyp od razu działa na żywo podczas prezentacji klientowi!

---

## 3. KIERUNEK WIZUALNY I DESIGN SYSTEM

**Motyw przewodni:** **„Industrial Heritage meets Warm Hospitality”** (Editorial Architectural / Modern Cultural Venue).

- **Paleta barw (kontrastowy rytm jasnych i ciemnych sekcji):**
  - Jasne tło architektoniczne (ciepły papier/beton): `#F7F5F0` + czyste karty `#FFFFFF` z subtelną ramką `#E5E0D8`.
  - Ciemne sekcje (Hero, Zaplecze Techniczne, Stopka — stoczniowy antracyt): `#121417` + karty `#1C2026` z delikatną ramką `rgba(255,255,255,0.10)`.
  - Tekst główny na jasnym: `#16181D`, tekst pomocniczy: `#5A606B` (na ciemnym: `#F7F5F0` i `#A0A7B4`).
  - **Akcent główny:** `#E72C57` (dokładny kolor `amarant` z oficjalnej identyfikacji Kościoła Radość — dyskretne, spójne nawiązanie do marki-matki, używane oszczędnie na główne CTA, aktywne stany i kluczowe detale).
  - **Akcent uzupełniający:** `#C86D3B` (ceglany bursztyn — nawiązanie do cegły Hali 40A i kawiarni).
- **Styl fotografii i zasobów:**
  - Stwórz uporządkowaną konfigurację zdjęć z jasnym komentarzem w kodzie/danych, jak podmienić je w 5 minut na oryginalne fotografie z Hali 40A.
  - Na potrzeby gotowego do prezentacji dema wykorzystaj estetyczne, realistyczne zdjęcia industrialnych przestrzeni konferencyjnych, koncertowych, kawiarnianych i ceglanych wnętrz (z bezpieczną obsługą ładowania obrazów i poprawnymi proporcjami `16:9` / `4:3`, czytelnymi opisami `alt` po polsku oraz eleganckim przyciemnieniem tam, gdzie na zdjęciu leży jasny tekst).
- **Zasady UI/UX (Czego NIE robić):**
  - Zero generycznych fioletowo-niebieskich gradientów, świecących „cyber” neonów, losowych emoji w nagłówkach czy nadmiarowych cieni.
  - Nawigacja górna (sticky header) musi być estetyczna, czytelna i **nigdy nie może nachodzić na tytuły sekcji** (odpowiednie offsety scrollowania).
  - Pełna responsywność **mobile-first** (zero poziomego przewijania na szerokości 360–390 px, wygodne przyciski dotykowe, czytelne menu mobilne).

---

## 4. ARCHITEKTURA STRON I ZAKRES FUNKCJONALNY („CO MA ZBUDOWAĆ”)

Zbuduj spójną aplikację składającą się ze **wspólnej nawigacji, stopki i 4 głównych tras**:

### Nawigacja główna (Sticky Header)
- Logo tekstowo-architektoniczne: **HALA RADOŚĆ** (z subtelnym detalem `40A · GDAŃSK`).
- Maksymalnie 4 linki tekstowe: `Przestrzenie`, `Realizacje`, `Specyfikacja`, `Dojazd i FAQ` (z aktywnym stanem bieżącej trasy).
- Wyraźny przycisk CTA po prawej: **`Zapytaj o termin`** (prowadzący do konfiguratora).
- Na mobile: eleganckie menu rozwijane (drawer) z pełnym dostępem do sekcji i szybkim przyciskiem kontaktu.

### Trasa 1: `/` — Strona Główna (Kompletna ścieżka decyzyjna)
1. **Sekcja Hero:**
   - Monospace badge: `HALA 40A · STOCZNIA CESARSKA · GDAŃSK`.
   - Mocny nagłówek H1 o industrialnej przestrzeni eventowej w sercu Gdańskiej Stoczni + konkretny podtytuł (wręgownia ~800 m², konferencje, koncerty, kawiarnia).
   - Dwa działające przyciski CTA: **`Zapytaj o termin i wycenę`** oraz **`Poznaj przestrzenie`**.
   - Pasek 4 kluczowych parametrów (np. `~800 m² powierzchni`, `4 niezależne strefy`, `Scena, AV i kawiarnia`, `10 min od SKM / PKP`).
2. **Interaktywny Eksplorator Przestrzeni (4 strefy):**
   - Przełączane zakładki/panele: **Sala Główna (Koncertowa & Konferencyjna)**, **Sale Konferencyjne i Warsztatowe**, **Foyer & Strefa Powitalna**, **Kawiarnia & Catering**.
   - Każda strefa prezentuje zdjęcie, konkretny opis, kluczowe zastosowania (tagi) oraz czytelne wskaźniki pojemności/układów (teatralny, koncertowy, bankietowy, warsztatowy) z dyskretnym, profesjonalnym oznaczeniem, że wartości są orientacyjne do dopasowania pod układ wydarzenia.
   - Link prowadzący do pełnego porównania na `/przestrzenie`.
3. **Formaty Wydarzeń (Bento / 4 karty):**
   - Konferencje i kongresy · Koncerty i wydarzenia artystyczne · Szkolenia i eventy firmowe · Wystawy i inicjatywy społeczne.
4. **Zaplecze Techniczne i Udogodnienia (Ciemna sekcja):**
   - Podkreślenie, że obiekt pracuje co tydzień na żywo (gotowa scena, nagłośnienie, oświetlenie, możliwości streamingu hybrydowego, Wi-Fi, dostępność z poziomu parteru, strefa kawiarniana).
   - Wyraźny przycisk otwierający/drukujący **Kartę Obiektu (Specyfikacja do PDF)**.
5. **Wybrane Realizacje (Preview Portfolio):**
   - 3–4 dopracowane karty pokazujące różnorodność obiektu (konferencja międzynarodowa typu *UkraineRecovery*, koncert na żywo, Dzień Otwarty / Noc Muzeów w Stoczni, warsztaty firmowe) z linkiem do `/realizacje`.
6. **Historia Hali 40A i Gospodarz Miejsca (Most do Kościoła Radość):**
   - Ciepła, merytoryczna opowieść o rewitalizacji zabytkowej wręgowni w Stoczni Cesarskiej oraz o gospodarzu — **Kościele Radość**.
   - Elegancka, nienachalna karta **„Niedziela w Hali Radość”** (nabożeństwa co niedzielę o **10:30**, muzyka na żywo, kawa w foyer) z dyskretnymi linkami do `radosckosciol.org`, YouTube (`@radosckosciol`), Instagram (`@radosckosciol`), Facebook (`@radosckosciol`) oraz Spotify (*Radość Podcast*).
7. **Interaktywny Konfigurator Zapytania o Event (3 kroki + podgląd briefu na żywo):**
   - **Krok 1:** Wybór typu wydarzenia (karty z ikonami) + szacowana liczba uczestników (wybór przedziału lub suwak).
   - **Krok 2:** Wybór potrzebnych stref (multi-select: Sala Główna, Sale Konferencyjne, Foyer, Kawiarnia) + opcje dodatkowe (Nagłośnienie/Oświetlenie, Obsługa techniczna, Streaming online, Kawa/Catering) + preferowana data lub przełącznik „Termin elastyczny”.
   - **Krok 3:** Dane kontaktowe (imię i nazwisko, organizacja/firma, e-mail, telefon, opcjonalne uwagi) + zgoda kontaktowa.
   - **Panel boczny (Desktop) / podsumowanie (Mobile):** Dynamicznie budowana karta „Twój brief wydarzenia”, aktualizująca się w czasie rzeczywistym.
   - Płynna nawigacja Wstecz/Dalej, czytelna walidacja, ekran sukcesu z możliwością skopiowania briefu jednym kliknięciem lub otwarcia w aplikacji pocztowej.
8. **Dojazd (Stocznia Cesarska) + Akordeon FAQ:**
   - Jasna instrukcja dotarcia (Stocznia Cesarska, Hala 40A, wejście od ul. Dokowej 1 / ul. Odlewników, dojście piesze z Gdańsk Główny / SKM Gdańsk Stocznia, wskazówki parkingowe) + działająca, czysta mapa bez żadnych nakładających się elementów + przycisk „Otwórz w Google Maps”.
   - Rozwijane FAQ (6 konkretnych pytań i odpowiedzi dla organizatorów i gości).

### Trasa 2: `/przestrzenie` — Szczegółowy Przewodnik & Karta Obiektu (Print-to-PDF)
- Rozbudowana prezentacja wszystkich 4 stref obiektu.
- Przejrzysta **tabela porównawcza przestrzeni i układów** (Sala Główna, Sale Konferencyjne, Foyer, Kawiarnia × Zastosowanie, Układ teatralny/stojący/bankietowy, Wyposażenie).
- **Sekcja Specyfikacji Technicznej (Rider Overview):** Scena, Audio, Światło, Multimedia/Streaming, Zaplecze i Logistyka.
- **Przycisk „Drukuj / Zapisz Kartę Obiektu jako PDF”:** Dedykowane style druku (`@media print`) tworzące estetyczną, czytelną kartę techniczną obiektu bez nawigacji i przycisków, gotową do wysłania mailem do agencji eventowej.

### Trasa 3: `/realizacje` — Portfolio Wydarzeń
- Interaktywny filtr kategorii (`Wszystkie`, `Konferencje`, `Koncerty`, `Kultura i Miasto`, `Warsztaty`).
- Siatka realizacji z opisem formatu, wykorzystanych stref i orientacyjnej skali wydarzenia + CTA „Zorganizuj podobne wydarzenie” kierujące prosto do konfiguratora (opcjonalnie z automatycznym wybraniem odpowiedniego typu wydarzenia w konfiguratorze!).

### Trasa 4: `/kontakt` — Dedykowana Strona Kontaktu, Dojazdu i Konfiguratora
- Pełne dane kontaktowe Hali Radość (`kontakt@halaradosc.pl`, klikalny telefon z wyraźnym komentarzem w pliku konfiguracyjnym o konieczności potwierdzenia jednej cyfry z biurem: `757` vs `797`, adres Hali 40A, wskazówka do wizji lokalnej).
- Pełny Konfigurator Zapytania + szczegółowy przewodnik dojazdu + odniesienie do biura Kościoła Radość (`ul. Menonitów 2a`, `biuro@radosckosciol.org`) dla spraw ściśle kościelnych.

### Stopka (Footer — Ciemna, uporządkowana)
- 4 logiczne kolumny: O Hali Radość (krótki opis + adres Hali 40A), Nawigacja, Kontakt bezpośredni (wszystkie dane klikalne: `tel:`, `mailto:`, Google Maps), Gospodarz & Social Media (`radosckosciol.org`, FB, IG, YT, Spotify).
- Na dole: copyright `Hala Radość · Gdańsk`, informacja o polityce prywatności (prosta strona lub modal).

---

## 5. PLAN WYKONANIA (PRACUJ ETAPOWO I SYSTEMATYCZNIE)

Realizuj projekt w poniższej kolejności, weryfikując jakość na każdym kroku:

1. **Faza 1 — Fundament i Design System:** Zainicjuj projekt Next.js (App Router, TypeScript, Tailwind CSS) w katalogu głównym repozytorium (nie naruszając folderu `docs/`). Skonfiguruj fonty (`latin-ext`), paletę tokenów CSS, konfigurację obrazów, przekierowań ze starego WordPressa oraz bazowe metadane SEO i JSON-LD.
2. **Faza 2 — Warstwa Danych i Treści:** Stwórz czystą, typowaną warstwę danych zawierającą wszystkie polskie teksty, dane 4 stref, parametry techniczne, realizacje, FAQ, linki do ekosystemu Kościoła Radość oraz konfigurację kontaktową (z jawnymi komentarzami w miejscach wymagających finalnego potwierdzenia przez biuro Hali).
3. **Faza 3 — Layout, Nawigacja i Strona Główna:** Zbuduj responsywny sticky header, stopkę oraz wszystkie sekcje strony głównej `/` wraz z działającym Eksploratorem Przestrzeni, sekcją techniczną, mostem do Kościoła Radość, 3-krokowym Konfiguratorem Zapytania, czystą mapą i FAQ.
4. **Faza 4 — Podstrony i Funkcje Pro:** Zbuduj `/przestrzenie` (wraz z tabelą porównawczą i stylami `@media print` dla Karty Obiektu), `/realizacje` (z działającym filtrowaniem i głębokimi linkami do konfiguratora) oraz `/kontakt`. Dodaj obsługę endpointu formularza z uczciwym trybem demo (kopiowanie briefu + `mailto:`).
5. **Faza 5 — Kontrola Jakości i Weryfikacja Produkcyjna:**
   - Uruchom pełny build produkcyjny i sprawdź brak błędów TypeScript / ESLint.
   - Zweryfikuj kluczowe detale: polskie znaki, kontrast tekstu, brak poziomego scrolla na mobile, klikalność wszystkich linków i CTA (zero martwych przycisków!), brak zasłaniania nagłówków przez sticky header, poprawny wygląd widoku do druku oraz działanie każdego kroku konfiguratora.
   - Na koniec przygotuj krótką, konkretną instrukcję uruchomienia lokalnego (`npm run dev`), wdrożenia na Vercel w 3 minuty oraz listę plików, w których należy podmienić finalne zdjęcia i potwierdzone dane po spotkaniu z biurem Hali Radość.
