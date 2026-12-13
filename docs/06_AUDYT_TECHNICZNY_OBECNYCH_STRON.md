# 06. Audyt Techniczny Obecnych Stron: `halaradosc.pl` vs `radosckosciol.org`

> **Co znajdziesz w tym dokumencie?**
> Pełną, zweryfikowaną „sekcję zwłok” obu obecnych stron Kościoła Radość i Hali Radość — **na czym dokładnie stoją, jak zostały napisane, czy były generowane przez AI/kreatory**, co się na nich psuje pod maską oraz **konkretną listę tego, co zachować, a co poprawić**, jeśli na danej stronie będziemy bazować.

---

## 1. Werdykt w skrócie (Porównanie obu stron)

| Kryterium | `halaradosc.pl` (Hala Radość) | `radosckosciol.org` (Kościół Radość) |
| :--- | :--- | :--- |
| **Technologia / CMS** | **WordPress** (6.6–7.x) + motyw blokowy **`Extendable` v2.2.3** | **Vue 3** (`v3.5.17`) + **Vite** + **Tailwind CSS v4.1.11** (SPA) |
| **Serwer / Hosting** | **LiteSpeed** (z wtyczką `litespeed-cache 7.9.5`, kompresja Brotli) | **Apache** (kompresja gzip, przekierowanie SPA fallback na `index.html`) |
| **Czy była generowana (AI / kreator)?** | **TAK — wygenerowana kreatorem AI (`Extendify` v3.3.5)**, a potem częściowo i nieudolnie edytowana ręcznie | **NIE — napisana ręcznie przez polskiego programistę** we współpracy z grafikiem (Adobe Illustrator + Adobe Fonts) |
| **Data ostatnich prac / buildu** | Wrzesień–Grudzień 2026 (szkice podstron niedokończone) | Build z **25 lutego 2026** |
| **Ogólny stan techniczny** | **Słaby / niedokończony** (10+ błędów w konsoli, 2,35 MB PNG, martwe CTA, znikające sekcje, 2 różne numery tel.) | **Czysty wizualnie, ale z „niedoróbkami startera”** (`lang="en"`, zepsute `robots.txt`, `<button>` w `<a>`, brak `H1` i meta SEO) |
| **Wniosek strategiczny dla Ciebie** | **Tu jest pilna dziura i nikt tego nie dokończył — idealny projekt do zrobienia od zera!** | **Ktoś ze zboru włożył w to serce — NIE wyrzucaj mu tej pracy, tylko bądź jego sojusznikiem i zasugeruj konkretne ulepszenia.** |

> **Bezcenna obserwacja relacyjna:**
> To odkrycie zmienia wszystko w sposobie rozmowy z Kościołem Radość! W zborze **już jest programista/grafik** (zrobił im w lutym 2026 bardzo stylowe `radosckosciol.org` w Vue 3 + Tailwind v4), ale najwyraźniej **nie miał czasu na stronę Hali Radość**, więc ktoś z biura uruchomił automatyczny kreator AI na hostingu WordPressa (`Extendify`) i utknął w połowie. Przychodząc z gotową, porządną stroną **`halaradosc.pl`**, nie wchodzisz temu programiście w kompetencje — **zdejmujesz mu ciężar z głowy i stajesz się jego partnerem!**

---

## 2. Głęboka analiza: `halaradosc.pl` (WordPress + kreator AI Extendify)

### Na czym dokładnie stoi i co ma zainstalowane?
- **CMS:** WordPress (wersja ukryta w nagłówkach, zabezpieczone `/wp-json/` → HTTP 401 i `/feed/` → HTTP 403, ale `/wp-sitemap.xml` jest publiczne).
- **Motyw:** `Extendable` v2.2.3 (oficjalny motyw blokowy firmy Extendify).
- **Wykryte wtyczki:**
  1. **`extendify` v3.3.5** — popularny w polskich hostingach (m.in. przy automatycznej instalacji WP) **kreator stron AI**. Zadaje użytkownikowi kilka pytań i generuje gotowy szkielet strony z gotowych wzorców.
  2. **`litespeed-cache` v7.9.5** — cachowanie, łączenie CSS/JS oraz agresywny lazy-loading obrazów i mapy (`data-src`).
  3. **`fancybox-for-wordpress` v3.4.2** — ładuje skrypt galerii lightbox (`fancyBox 3.5.7`), mimo że zdjęcia na stronie głównej nie działają jak poprawny lightbox.
  4. Pozostałości CSS po wtyczce do map (`.sc_map_canvas`).

### Twarde dowody, że strona była generowana kreatorem AI (i porzucona w połowie)
1. **Szablonowe klasy generatora Extendify** w całej strukturze DOM: preset **`natural-1`** (`is-style-ext-preset--group--natural-1--header-1--1`, `--cover-overlay-1--4`, `--item-card-1--align-start--24`) oraz wzorzec Hero o losowej nazwie z biblioteki Extendify: **`ext-hero-section--amused-fox`**.
2. **Martwa kotwica po szablonie:** Główny przycisk *„Dowiedz się więcej”* kieruje do **`#extendify-hero-cta`** — dokładnie taki link wstawia generator Extendify. Ktoś usunął lub przebudował sekcję niżej i kotwica zniknęła, więc przycisk nie robi kompletnie nic.
3. **Niedokończone szkice w `wp-sitemap.xml`:** Kreator/użytkownik utworzył 7 podstron (`/strona-glowna-nowa/`, `/o-nas/`, `/sala-koncertowa/`, `/sala-konferencyjne/`, `/foyer/`, `/nasze-realizacje/`, `/kawiarnia/` z wpisanym ręcznie **`„Ogólny opis :-)”`**) oraz zostawił domyślny wpis WordPressa **`/2026/09/15/witaj-swiecie/`**. Żadna z tych stron nie jest podpięta do menu, bo menu w nagłówku zostało ręcznie skasowane.
4. **Ręczne, niespójne poprawki:** Ktoś z biura wrzucił we wrześniu 2026 prawdziwe zdjęcia ze Stoczni, dodał logo (`Hala-Radosc-logo-black.png`), wkleił mapę Google i ręcznie wpisał stopkę — robiąc przy okazji literówkę w numerze telefonu (`+48 698 757 929` w sekcji kontaktu vs `+48 698 797 929` w stopce).

### Wszystkie konkretne błędy techniczne wykryte na `halaradosc.pl`
1. **10–14 błędów Mixed Content w konsoli (zablokowane fonty):** Strona działa po `HTTPS`, ale WordPress Font Library próbuje ładować fonty **`IBM Plex Mono`** po niezabezpieczonym **`http://halaradosc.pl/wp-content/uploads/fonts/...woff2`**. Przeglądarka blokuje te żądania (`status: 0`).
2. **47 niepotrzebnych definicji `@font-face` w kodzie:** Motyw Extendable wrzuca inline kilkadziesiąt fontów (od `Archivo` i `Baloo Tamma 2` po `Rubik` i `Koulen`), choć realnie używa głównie `Oswald` i `Inter` (sam plik `inter-variable.woff2` ma 326 KB).
3. **Błąd Google Maps + konflikt z LiteSpeed lazy-load:** Konsola rzuca błędem `PLACES_GET_PLACE: PERMISSION_DENIED` z API Google Maps, a lazy-loading LiteSpeeda zostawia `iframe` jako `about:blank` dopóki użytkownik na niego nie najedzie — stąd na ekranie widać wielki czarny/ciemny prostokąt zasłaniający mapę!
4. **Znikające sekcje (błąd animacji Extendify):** Klasa `ext-animate--on` używa animacji `ext-hold-fade-up` z `opacity: 0`. Podczas szybszego przewijania środkowe sekcje lub stopka potrafią zostać całkiem puste.
5. **Brak optymalizacji zdjęć (brak WebP/AVIF):** Zdjęcia są wrzucone w gigantycznych rozmiarach prosto z aparatu/dysku — np. `Hala-Stocznia-ladne-zdjecie-1536x1077.png` waży aż **2,35 MB**, a `20260612-UkraineRecovery-98.jpg` prawie **0,5 MB** (kilka zdjęć ma rozdzielczość `2560 px`).
6. **Zerowe SEO i dostępność (Accessibility):**
   - Tytuł strony w przeglądarce to gołe `halaradosc.pl`, brak `<meta name="description">`, brak tagów Open Graph (`og:title`, `og:image`).
   - Zepsuta hierarchia nagłówków: `H1` → skok do `H3` → dopiero potem `H2`.
   - **Wszystkie 14 zdjęć treści i 3 ikony kart mają pusty `alt=""`** (Google i czytniki ekranu nie wiedzą, co jest na zdjęciach).
   - `<iframe>` mapy nie ma atrybutu `title`.
7. **Błędy responsywności i nawigacji:** Poziomy pasek przewijania na telefonie (`390 px`), pływający nagłówek pigułkowy (`floating-pill`) nachodzi na tytuły sekcji, 0 linków w menu, 3 puste linki `href=""` w miejscu ikon social media, nieklikalne karty oferty i dane kontaktowe.

---

## 3. Głęboka analiza: `radosckosciol.org` (Ręcznie pisane Vue 3 + Tailwind v4)

### Na czym dokładnie stoi i jak została napisana?
- **Framework i bundler:** **Vue 3** (`@vue/shared 3.5.17`) + **Vite**, montowane w `<div id="app">`.
- **Paczki w bundlu (`/assets/index-BYCw_Wdj.js`, ~42,5 KB gzipped):** Zawiera **`vue-router`** i **`pinia`**, mimo że aplikacja ma na razie tylko jedną stronę (`/`). To typowy ślad użycia oficjalnego startera `npm create vue@latest` z domyślnie zaznaczonym routerem i Pinią.
- **Stylowanie:** Najnowszy **Tailwind CSS v4.1.11** + style komponentowe Vue (`<style scoped>`), z własnym breakpointem `xs` (`475 px`) i niestandardowymi klasami pomocniczymi (np. `.ml-diff`).
- **Typografia:** **Adobe Fonts (Typekit)** — kit `use.typekit.net/bhz7vty.css` z elegancką parą fontów:
  - **`IvyPresto Display`** (szeryfowy, lekki `300`, nagłówki / styl editorial)
  - **`Halyard Display`** (nowoczesny bezszeryfowy `500`, przyciski i UI)
- **Hosting:** Standardowy serwer **Apache** (z prostym przekierowaniem wszystkich adresów na `index.html`, bez zewnętrznego CDN typu Cloudflare/Vercel).

### Twarde dowody, że strona NIE była generowana przez AI (tylko pisana ręcznie!)
Brak jakichkolwiek śladów generatorów typu Lovable, Bolt, v0 czy Webflow. W kodzie widać wyraźny „odcisk palca” **polskiego programisty pracującego z plikiem od grafika**:
1. **Polskie nazwy zmiennych kolorów w Tailwindzie:** `amarant` (`#e72c57`), `sjena` (`#f36f4e`), obok `blue` (`#001380`), `aquamarine` (`#b7c754`), `violet` (`#d789d4`), `brown` (`#2f1f1e`). Generatory AI nie nazywają tokenów `bg-amarant` ani `bg-sjena`!
2. **Grafiki wektorowe eksportowane ręcznie z Adobe Illustratora:** W osadzonych SVG znajdują się oryginalne polskie nazwy warstw z Illustratora, m.in. **`id='Warstwa_2'`**.
3. **Konto Adobe Fonts (Typekit):** Świadomy dobór płatnych/licencjonowanych fontów editorial (`IvyPresto Display` + `Halyard Display`), idealnie pasujących do stylu plakatu Kościoła Radość.
4. **Ręczna animacja modala:** Użycie natywnego tagu HTML `<dialog>` z ręcznie napisaną animacją `@keyframes bounce-in` dla potwierdzenia skopiowania numeru konta.

### Konkretne błędy techniczne wykryte na `radosckosciol.org`
Strona nie ma żadnych błędów w konsoli ani poziomego scrolla na telefonie — wizualnie działa czysto. Ma natomiast **6 konkretnych niedoróbek technicznych** (łatwych do poprawy w 1 godzinę!):
1. **Zepsute `/robots.txt` i `/sitemap.xml`:** Przez regułę Apache SPA fallback oba te adresy zwracają kod `HTTP 200` z pustym plikiem `index.html` zamiast prawdziwego `robots.txt` i mapy strony!
2. **Zły język dokumentu (`<html lang="en">`):** Zostało ze startera Vue na w 100% polskiej stronie (psuje m.in. podpowiedzi tłumaczenia w Chrome i syntezatory mowy).
3. **Brak metadanych SEO i Social Sharing:** Zero `<meta name="description">`, zero tagów Open Graph (`og:title`, `og:description`, `og:image` — po wklejeniu linku na Messengera/FB nie wyświetla się ładna grafika ani opis!).
4. **Błędne zagnieżdżenie HTML5 (`<button>` wewnątrz `<a>`):** Wszystkie 3 główne przyciski (`dołącz`, `obserwuj`, `szybki przelew`) mają strukturę `<a href="..."><button>...</button></a>`. To naruszenie specyfikacji HTML5 — powoduje podwójny fokus z klawiatury (`Tab`) i dezorientuje czytniki ekranu.
5. **Zepsuta hierarchia nagłówków i brak opisów przycisków kopiowania:** Na stronie **nie ma w ogóle `<h1>` ani `<h2>`** (zaczyna się od pustego `<h3>`, a w stopce przeskakuje do `<h5>`). Oba przyciski „Kopiuj numer konta” są ikonami bez `aria-label` (dla osoby niewidomej to „pusty przycisk”).
6. **Przeładowany bundle JS jak na statyczną stronę:** Dla 1 strony bez podstron przeglądarka pobiera Vue 3 + `vue-router` + `pinia` (~42,5 KB gzipped) — podczas gdy sama strona potrzebuje tylko przycisku kopiowania i komunikatu.

---

## 4. Co dokładnie poprawić w stronie, na której będziemy bazować?

Poniżej masz precyzyjną checklistę **„Co zachować” vs „Co poprawić”** — rozbitą na **oba warianty**, zależnie od tego, czy w centrum stawiasz **Halę Radość** (nasz priorytet #1), czy chcesz również ruszyć / rozbudować **Kościół Radość**.

### WARIANT A: Bazujemy na `halaradosc.pl` (Rekomendowany projekt główny)

#### Co warto ZACHOWAĆ z obecnej `halaradosc.pl`:
- **Autentyczne zdjęcia obiektu i wydarzeń** ze Stoczni Cesarskiej (koncerty, *UkraineRecovery*, Dzień Otwarty, foyer, kawiarnia) — po ich konwersji do WebP/AVIF i przycięciu do właściwych rozmiarów.
- **Oficjalne logo `Hala Radość`** (w wersji jasnej na ciemny Hero/stopkę i ciemnej na jasne tło).
- **Industrialno-nowoczesny klimat typograficzny** (`Oswald` / `Space Grotesk` + `Inter` + działający już poprawnie `IBM Plex Mono` z polskimi znakami!).
- **Dyskretny ukłon w stronę marki-matki:** dokładny kolor **`amarant` (`#E72C57`)** podejrzany właśnie w kodzie `radosckosciol.org`! Użyty bardzo oszczędnie jako kolor akcentowy na przyciskach CTA natychmiast spina wizualnie Halę i Kościół w jeden spójny ekosystem!

#### 12 konkretnych rzeczy do POPRAWY (co zmieniamy względem obecnej wersji):
1. **Wyrzucenie ciężkiego WordPressa + Extendify** → przejście na szybki, darmowy w hostingu **Next.js (Vercel)** bez wtyczek, bez dziur i bez 47 niepotrzebnych fontów.
2. **Naprawa nawigacji** → dodanie czystego menu (4 linki + CTA `Zapytaj o termin`) i usunięcie pływającej pigułki zasłaniającej nagłówki.
3. **Naprawa martwego Hero CTA** → prawdziwy, działający przycisk kierujący do konfiguratora zapytań i eksploratora sal.
4. **Uporządkowanie 7 niedokończonych podstron** → zastąpienie pustych szkiców (`„Ogólny opis :-)”`) pełnym, interaktywnym przewodnikiem po 4 strefach (Sala Główna, Sale Konferencyjne, Foyer, Kawiarnia) + przekierowania `301` ze starych adresów WP.
5. **Ujednolicenie danych kontaktowych i klikalność** → potwierdzenie jednego prawidłowego numeru telefonu (`757` vs `797`) i zmiana telefonu, maila i adresu na klikalne linki `tel:`, `mailto:` i Google Maps.
6. **Dodanie 3-krokowego Konfiguratora Zapytania o Event** → zamiast pustego e-maila, biuro dostaje ustrukturyzowany brief (typ eventu, liczba gości, strefy, technika/kawa, termin).
7. **Dodanie Specyfikacji Technicznej i Karty Obiektu do PDF (`@media print`)** → zamiast martwego kafelka „Specyfikacja”.
8. **Naprawa mapy Stoczni Cesarskiej** → usunięcie błędu lazy-load / czarnego prostokąta oraz jasne wyjaśnienie relacji wejścia **ul. Dokowa / ul. Odlewników** + dojście z SKM i parking.
9. **Optymalizacja obrazów i eliminacja błędów w konsoli** → konwersja 2,35 MB PNG do lekkich WebP (~100–200 KB), 0 błędów Mixed Content `http://`, 0 znikających sekcji z `opacity: 0`.
10. **Pełne SEO lokalne i dane strukturalne** → poprawne `<title>`, `meta description`, Open Graph, `alt` na każdym zdjęciu, poprawna hierarchia `H1 → H2 → H3` i JSON-LD `EventVenue`.
11. **Zero poziomego przewijania na telefonach** → prawdziwy layout mobile-first sprawdzony na 360–390 px.
12. **Stworzenie eleganckiego mostu do Kościoła Radość** → dodanie sekcji „Gospodarz miejsca / Niedziela w Hali Radość 10:30” z prawdziwymi linkami do `radosckosciol.org`, YouTube, Instagrama, Facebooka i Spotify (zamiast 3 pustych linków `href=""`).

---

### WARIANT B: Gdybyście (równolegle lub w Etapie 2) rozbudowywali `radosckosciol.org`

#### Co BEZWZGLĘDNIE ZACHOWAĆ (bo jest świetne!):
- **Całą paletę kolorów marki** (dokładnie te wartości z ich kodu!):
  - Amarant: `#e72c57` · Niebieski: `#001380` · Sjena (pomarańcz): `#f36f4e` · Oliwkowy (`aquamarine`): `#b7c754` · Fiolet: `#d789d4` · Ciemny brąz tekstu: `#2f1f1e`.
- **Parę fontów editorial** (`IvyPresto Display` + `Halyard Display`) i autorski logotyp `RADOŚĆ` + minimalistyczny styl bloków kolorystycznych.
- **Praktyczne kopiowanie numerów IBAN** z natywnym komunikatem potwierdzenia.

#### 10 konkretnych rzeczy do POPRAWY na `radosckosciol.org`:
1. **Poprawki techniczne SEO/HTML „od ręki”:** zmiana `<html lang="en">` na `lang="pl"`, dodanie `meta description` i `og:*` (ładny podgląd linku na FB/Messengerze!), wystawienie prawdziwych plików `/robots.txt` i `/sitemap.xml` przed regułą SPA rewrite w `.htaccess`.
2. **Poprawki dostępności (a11y):** rozdzielenie `<a href><button>` (ostylowanie samego `<a>` jako przycisku!), dodanie poprawnego `<h1>` (np. na logo/nagłówku) i `<h2>` dla sekcji, dodanie `aria-label="Skopiuj numer głównego konta"` na przyciskach kopiowania IBAN.
3. **Klikalne kontakty w stopce:** `tel:+48583026842`, `mailto:biuro@radosckosciol.org` oraz link Google Maps dla biura na `ul. Menonitów 2a`.
4. **Podpięcie WSZYSTKICH mediów kościoła (nie tylko Instagrama!):** Dodanie wyrazistych linków/sekcji do **YouTube (`@radosckosciol` — transmisje niedzielne i worship)**, **Spotify / Apple Podcasts (*Radość Podcast*)**, **Facebooka (`@radosckosciol` — 4,1 tys. osób)** oraz profili młodzieżowych (`@petragda`, `@mlodzi_z_radosci`).
5. **Wbudowanie ostatniego kazania z YouTube** (1 kliknięcie i nowy gość może posłuchać, jak mówią i grają w Radości!).
6. **Dodanie ścieżki „Jestem tu nowy / Pierwsza wizyta”:** 4 krótkie odpowiedzi w ich kolorowym stylu blokowym (*Kiedy? Gdzie w Stoczni wejść i zaparkować? Co z dziećmi? Kawa po spotkaniu*).
7. **Dodanie linku do `halaradosc.pl`** (wzajemne linkowanie obu domen wzmacnia SEO obu stron!).
8. **Wyjaśnienie celu funduszu „Nowy Dom”:** Jedno zdanie kontekstu przy drugim numerze konta, na co dokładnie zbierane są środki w Hali Radość (transparentność zwiększa zaufanie darczyńców).
9. **Sekcja „Dołącz do zespołu / Służby”:** Prosta lista zespołów (Uwielbienie, Media/Wideo/IT, Dzieci, Gościnność, Kawiarnia) z prostym formularzem zgłoszeniowym.
10. **Odchudzenie lub wykorzystanie `vue-router`:** Skoro już mają w bundlu `vue-router`, warto go faktycznie użyć do tych 2–3 podstron (`/nowy`, `/media`, `/sluzby`) — albo usunąć z projektu, jeśli strona ma pozostać jednostronicową wizytówką.
