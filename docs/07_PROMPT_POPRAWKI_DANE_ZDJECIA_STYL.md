# 07. Prompt Naprawczy dla Cursora — Hala Radość (`HalaRadośćCur`)

Przeanalizowałem dokładnie wygenerowaną stronę i potrzebujemy konkretnej, dużej przebudowy w trzech obszarach:
1) naprawa danych, linków i usunięcie wszystkich roboczych dopisków z widocznego UI,
2) podmiana losowych zdjęć z Unsplasha na prawdziwe zdjęcia i logo z `https://halaradosc.pl/`,
3) mocna zmiana stylistyki — odejście od „typowego szablonu Next.js z cyferkami i pudełkami” na rzecz autorskiej, wyrazistej strony współczesnej przestrzeni kultury i architektury w Gdańsku.

Przejrzyj obecny kod w `src/` i wprowadź poniższe zmiany konsekwentnie w całym projekcie (strona główna + wszystkie podstrony):

## 1. PRAWDZIWE ZDJĘCIA I LOGO (KONIEC Z LOSOWYM UNSPLASHEM)
- Usuń z `src/data/images.ts` wszystkie przypadkowe stocki z Unsplasha (zwłaszcza szklany wieżowiec podpisany jako Stocznia Cesarska, korporacyjne biuro jako Foyer i losowe koncerty z konfetti).
- Pobierz prawdziwe zdjęcia obiektu oraz oficjalne logo bezpośrednio z obecnej strony `https://halaradosc.pl/` i zapisz je lokalnie w `/public/images/` (zoptymalizowane do lekkich `.webp` / `.jpg` < 300 KB, żeby nie ładować oryginalnych ciężkich PNG).
- Dobierz prawdziwe kadry z `halaradosc.pl` tematycznie do sekcji:
  - industrialny widok Hali 40A w Stoczni → Hero i sekcja Historia/Gospodarz,
  - sala ze sceną i koncertem → Sala Główna i Zaplecze Techniczne,
  - konferencja (np. *UkraineRecovery*) → Sale Konferencyjne i Realizacje,
  - zdjęcia foyer → Foyer,
  - barista / bar kawowy → Kawiarnia.
- Użyj prawdziwego logotypu Hali Radość w nagłówku (z dobrym kontrastem na jasnym i ciemnym tle) zamiast samego zwykłego napisu.
- Nie wstawiaj żadnych losowych stocków wieżowców czy biurowców — korzystaj wyłącznie z prawdziwych ujęć Hali Radość. Zaktualizuj `next.config.ts` pod lokalne obrazy.

## 2. NAPRAWA DANYCH, LINKÓW I USUNIĘCIE ROBOCZYCH KOMENTARZY Z UI
Strona musi wyglądać w 100% jak gotowy produkt do pokazania na spotkaniu — żadnych roboczych notatek widocznych dla użytkownika!
- Usuń z widocznego UI wszystkie robocze dopiski (zostaw je co najwyżej jako komentarze w kodzie `src/data/`):
  - ze stopki (`Footer.tsx`): usuń `Telefon roboczy: ...`,
  - z `/kontakt`: usuń dopisek `Do potwierdzenia z biurem (757 vs 797 na starej stronie).`,
  - z `/przestrzenie` i `src/data/tech.ts`: usuń wszelkie `[DO POTWIERDZENIA: ...]`, `Wersja robocza...`, `(orientacyjnie)` i `* Wartości orientacyjne — do potwierdzenia z biurem Hali`.
- Nie zmyślaj sztywnych liczb pojemności w `src/data/spaces.ts`: zamiast zgadywanych widełek (`ok. 300–400 os.`, `ok. 500+ os.`, `ok. 180–220 os.`) opisz realne możliwości obiektu ~800 m² językiem profesjonalnym i uczciwym (np. „Układ teatralny / konferencyjny — elastyczna konfiguracja dla kilkuset uczestników”, „Koncert stojący — otwarta płyta sali głównej ze sceną”, „Układ bankietowy / warsztatowy — aranżacja dopasowana do scenariusza”).
- Napraw błędne linki i dane faktograficzne:
  - `src/data/church.ts`: usuń fałszywy link `https://open.spotify.com/show/radosc-podcast` (404). Zostaw wyłącznie prawdziwe, zweryfikowane linki: `https://radosckosciol.org`, YouTube `https://www.youtube.com/@radosckosciol`, Instagram `https://www.instagram.com/radosckosciol/`, Facebook `https://www.facebook.com/radosckosciol` (oraz ewentualnie oficjalny FB Hali Radość).
  - `src/data/contact.ts`: napraw sztuczny `embedUrl` mapy (z fałszywym `0x46fd946e2c8f5e3f:0x0`) na czyste, działające osadzenie Google Maps wskazujące dokładnie Halę Radość / Stocznię Cesarską (ul. Dokowa / Odlewników, Gdańsk), a przycisk nawigacji podepnij pod prawdziwy link `https://maps.app.goo.gl/CSA3PT7fzDJhe8Cu6`.
  - `src/data/content.ts`: popraw czas dojścia na realistyczny — ok. 8–10 min pieszo z przystanku **SKM Gdańsk Stocznia** oraz ok. 15 min z dworca **Gdańsk Główny**.
  - `/kontakt`: dopisz przy biurze Kościoła Radość oficjalny telefon (`58 302 68 42`, klikalny `tel:+48583026842`) i godziny otwarcia (Pon–Pt, 10:00–16:00).
  - Popraw literówki: `obsługa pełnego eventa` → `obsługa pełnego eventu`, `konferencji, koncertu, gale` → `konferencji, koncertu, gali`.

## 3. REDESIGN STYLISTYKI — ZERO „TYPOWEGO NEXT.JS I CYFEREK”
Zamień generyczny styl SaaS/Next.js w autorską, magazynowo-architektoniczną stronę instytucji kultury w Gdańsku (z subtelnym nawiązaniem do edytorialnego charakteru `radosckosciol.org`):
1. **CAŁKOWITY ZAKAZ NUMEROWANIA SEKCJI I ZAKŁADEK:** Usuń wszystkie `01 / Przestrzenie`, `02 / Formaty`, `03 / Zaplecze`, `04 / Realizacje`, `05 / Historia`, `06 / ...`, `07 / Dojazd i FAQ` oraz cyferki `01`–`04` z zakładek i kart sal. Zrezygnuj z powtarzalnych pomarańczowych etykiet `font-mono-label` nad każdym nagłówkiem.
2. **WYRZUĆ PASEK 4 KAFELKÓW METRYK Z HERO:** Usuń z `Hero.tsx` ten szklany pasek `dl` z 4 boksami (`~800 m²`, `4 strefy`, `AV & Scena`, `10 min`). Zrób kinowy, oddechowy Hero editorial: prawdziwe zdjęcie Hali Radość na pełną szerokość, wyrazisty tytuł, zwięzły opis, 2 dobrze wyważone CTA i czystą, minimalistyczną linię lokalizacji na dole (`Stocznia Cesarska · Hala 40A · Gdańsk`) bez żadnych kafelków.
3. **ZMIEŃ TYPOGRAFIĘ NA BARDZIEJ CHARAKTERYSTYCZNĄ:** Zastąp oklepane `Plus Jakarta Sans` szlachetnym, wyrazistym **editorial serifem** w nagłówkach (np. `Fraunces` lub `Newsreader` z pełnym `latin-ext` — piękny ukłon w stronę `IvyPresto Display` z `radosckosciol.org`, od razu odróżnia stronę od 99% szablonów Next.js!) w parze z czystym `DM Sans` / `Inter` w treści. Monospace zostaw wyłącznie minimalnie (np. w podsumowaniu briefu / druku PDF).
4. **ODEJDŹ OD IDENTYCZNYCH PUDEŁEK `rounded-lg border p-6` Z IKONKAMI LUCIDE:**
   - **Przestrzenie (`SpacesExplorer`):** eleganckie, minimalistyczne zakładki z linią podkreślenia (underline tabs) zamiast pigułek z numerkami; ostre architektoniczne kadry (`rounded-none` / `rounded-[2px]`), a po prawej czysta, oddechowa typografia bez ciężkiego białego pudełka.
   - **Formaty wydarzeń (`EventFormats`):** zamiast 4 identycznych kafelków z ikonkami Lucide — elegancka redakcyjna lista oddzielona cienkimi liniami poziomymi (`border-t`), z dużym tytułem po lewej i opisem po prawej, bez pudełek i bez oklepanych ikonek.
   - **Realizacje (`RealizationsPreview`):** zamiast nudnej siatki 2×2 — asymetryczny układ magazynowy (editorial gallery: jeden szerszy kadr dominujący + zróżnicowane kadry z podpisami bezpośrednio pod zdjęciem, bez grubych ramek).
   - **Zaplecze techniczne (`TechSection`):** zamiast 4 ciemnych boksów `bg-iron rounded-lg` z ikonkami — czysty architektoniczny spis w 2 kolumnach oddzielonych cienkimi liniami `border-white/15` obok mocnego zdjęcia sali/sceny.
   - **Geometria:** przejdź z miękkiego „SaaS-owego” `rounded-lg` na ostrzejszą, architektoniczną linię (`rounded-none` lub `rounded-[2px]`), która współgra z cegłą i stalą Stoczni Cesarskiej.

## 4. WERYFIKACJA NA KONIEC
- Uruchom `npm run build` oraz sprawdź TypeScript i ESLint (0 błędów).
- Potwierdź, że wszystkie zdjęcia ładują się lokalnie z `/public/images/`, nigdzie nie ma cyferek `01 /`–`07 /` ani roboczych tekstów „do potwierdzenia / telefon roboczy”, a na mobile (`390 px`) nie ma poziomego przewijania.
- Wypisz na końcu listę pobranych zdjęć (które zdjęcie trafiło do której sekcji) oraz podsumowanie zmian.
