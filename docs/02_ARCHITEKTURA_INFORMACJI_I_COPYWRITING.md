# 02. Architektura Informacji, Ścieżki Użytkownika i Copywriting — Hala Radość

> **Cel dokumentu:** Zanim ktokolwiek (lub AI w Cursorze) zacznie projektować layout, musi znać **dokładną strukturę strony, hierarchię informacji oraz gotowe, mądre teksty po polsku**. Zbyt wiele stron stworzonych przez AI wygląda jak „puste szablony z laniem wody”. Ten dokument daje konkretny, realistyczny szkielet treści pod **Halę Radość (Hala 40A, Stocznia Cesarska, Gdańsk)** — z uczciwie oznaczonymi miejscami `[DO POTWIERDZENIA]` tam, gdzie dokładne liczby (np. dokładny model nagłośnienia czy cennik) musi podać biuro Hali.

---

## 1. Mapa Strony (Sitemap) — Optymalna struktura (Zero przeładowania)

Zamiast budować 15 cienkich podstron, których nikt nie będzie aktualizował (co widać po obecnych 7 pustych szkicach na WordPressie), stosujemy nowoczesną architekturę **„High-Impact Multi-Section Hub + 3 kluczowe podstrony”** (lub płynną architekturę Next.js z dedykowanymi trasami dla SEO):

```
halaradosc.pl/
├── /                      → Strona główna (Pełna podróż: Hero → Przestrzenie → Dla kogo → Realizacje → Technika → Gospodarz/Niedziela → Konfigurator Zapytania)
├── /przestrzenie          → Szczegółowy przewodnik po 4 strefach (Sala Główna, Sale Konferencyjne, Foyer, Kawiarnia) + porównanie układów + Karta Obiektu (widok do druku / PDF)
├── /realizacje            → Portfolio wydarzeń (filtrowane: Konferencje / Koncerty / Kultura i Społeczność) + galeria
└── /kontakt               → Konfigurator zapytania o wynajem + dane kontaktowe + interaktywny przewodnik dojazdu do Stoczni Cesarskiej + FAQ
```

**Dlaczego taki podział (4 trasy, max 5 linków w menu)?**
- **Prostota nawigacji:** Brak zmęczenia decyzyjnego. Menu górne zawiera wyłącznie: `Przestrzenie`, `Specyfikacja`, `Realizacje`, `Dojazd i FAQ` oraz wyrazisty przycisk CTA **`Zapytaj o termin`**.
- **Mocne SEO lokalne:** Osobna trasa `/przestrzenie` i `/realizacje` pozwalają Google dobrze indeksować frazy: *„wynajem sali konferencyjnej Gdańsk Stocznia”*, *„industrialna hala eventowa Gdańsk”*, *„sala koncertowa Stocznia Cesarska”*.
- **Łatwość utrzymania:** Mały zespół administracyjny bez problemu zapanuje nad taką liczbą podstron.

---

## 2. Kluczowe Ścieżki Użytkownika (User Journeys)

### Ścieżka A: Event Manager z firmy (Czas docelowy do wysłania zapytania: < 2 minuty)
1. **Ląduje na Hero:** W 3 sekundy widzi klimatyczne zdjęcie Hali 40A, metraż (`~800 m²`), lokalizację (`Stocznia Cesarska, Gdańsk`) i dwa przyciski: **`Zapytaj o termin`** oraz **`Zobacz przestrzenie`**.
2. **Przewija na Przestrzenie:** Przełącza zakładki (`Sala Główna` / `Sale Konferencyjne` / `Foyer` / `Kawiarnia`), sprawdza orientacyjne pojemności i układy.
3. **Sprawdza wiarygodność:** Widzi sekcję *Realizacje* (konferencje, koncerty, spotkania biznesowe) oraz *Zaplecze techniczne* (nagłośnienie, oświetlenie, scena, kawiarnia, szybki internet) — z opcją pobrania/wydruku **Karty Obiektu**.
4. **Wypełnia Konfigurator Zapytania (3 krótkie kroki):** Wybiera typ wydarzenia → liczbę osób i strefy → termin i kontakt → wysyła gotowy brief. Dostaje jasne potwierdzenie na ekranie (*„Odpowiemy w ciągu 24h roboczych”*).

### Ścieżka B: Gość koncertu lub osoba szukająca Kościoła Radość (Czas: < 30 sekund)
1. Wchodzi na stronę z telefonu.
2. Klika `Dojazd i FAQ` (lub przewija do sekcji *Niedziela w Hali / Dojazd*).
3. Widzi czytelną mapę Stoczni Cesarskiej, jasne wyjaśnienie wejścia (`Hala 40A — dojście od ul. Dokowej / ul. Odlewników`), odległość od SKM Gdańsk Główny / Stocznia oraz przycisk **`Otwórz w Google Maps`** + link do niedzielnych spotkań **Kościoła Radość (niedziela 10:30)** i kanałów YouTube/Instagram.

---

## 3. Gotowy Copywriting i Sekcje Strony Głównej (Draft do prototypu)

Poniższe teksty są napisane **żywym, nowoczesnym, konkretnym językiem polskim** — bez pustych sloganów.

### Sekcja 1: HERO (Nad linią zgięcia)
- **Etykieta (Badge monospace):** `HALA 40A · STOCZNIA CESARSKA · GDAŃSK`
- **Nagłówek H1:** **Industrialna przestrzeń eventowa w sercu Gdańskiej Stoczni.**
- **Podtytuł:** Odrestaurowana historyczna wręgownia (~800 m²), która łączy surowy charakter cegły i stali z nowoczesnym zapleczem scenicznym, konferencyjnym i kawiarnianym. Miejsce na koncerty, konferencje, gale i wydarzenia z energią.
- **Przyciski CTA:**
  - Główny: **`Zapytaj o termin i wycenę`** *(przenosi do Konfiguratora)*
  - Drugi: **`Poznaj przestrzenie`** *(przewija do Eksploratora Stref)*
- **Pasek kluczowych faktów (Key Metrics Strip):**
  - `~800 m²` — Łączna powierzchnia obiektu
  - `4 strefy` — Sala główna, konferencyjne, foyer, kawiarnia
  - `AV & Scena` — Gotowe nagłośnienie i oświetlenie na miejscu
  - `10 min` — Pieszo z dworca Gdańsk Główny / SKM Stocznia

---

### Sekcja 2: EKSPLORATOR PRZESTRZENI („Cztery strefy, jeden elastyczny obiekt”)
Interaktywne zakładki (Tabs) — kliknięcie każdej zmienia zdjęcie, opis, zastosowania i parametry:

1. **Sala Główna (Koncertowa & Konferencyjna)**
   - *Opis:* Serce Hali 40A. Przestronna, świetnie wygłuszona sala z profesjonalną sceną, oświetleniem scenicznym i pełną elastycznością aranżacji — od dużych konferencji biznesowych i gal po koncerty na żywo.
   - *Układy (dane orientacyjne do potwierdzenia przez biuro):*
     - Teatralny / Konferencyjny: `[ok. 300–400 os. — do potwierdzenia]`
     - Koncert stojący: `[ok. 500+ os. — do potwierdzenia]`
     - Bankietowy / Okrągłe stoły: `[ok. 180–220 os. — do potwierdzenia]`
   - *Idealna na:* Konferencje, koncerty, gale, premiery, nagrania wideo.

2. **Sale Konferencyjne i Warsztatowe**
   - *Opis:* Kameralne, wydzielone przestrzenie idealne na panele równoległe (breakout rooms), szkolenia firmowe, warsztaty strategiczne lub zaplecze VIP / garderoby dla prelegentów i artystów.
   - *Zastosowanie:* Szkolenia, spotkania zarządu, warsztaty, pokoje dla prelegentów.

3. **Foyer & Strefa Powitalna**
   - *Opis:* Przestronna, doświetlona strefa wejściowa z industrialnym charakterem. Idealna na rejestrację uczestników, stoiska wystawiennicze partnerów, networking w przerwach oraz wystawy fotografii i sztuki.
   - *Zastosowanie:* Rejestracja gości, strefa Expo / partnerów, networking, wystawy.

4. **Kawiarnia & Strefa Cateringu**
   - *Opis:* Prawdziwa kawa speciality na miejscu i przestrzeń przygotowana pod przerwy kawowe oraz catering eventowy. Nadaje każdemu wydarzeniu ciepłą, gościnną atmosferę, która wyróżnia Halę Radość na tle chłodnych sal hotelowych.
   - *Zastosowanie:* Przerwy kawowe, śniadania biznesowe, strefa relaksu, catering zewnętrzny.

---

### Sekcja 3: FORMATY WYDARZEŃ („Co zorganizujesz w Hali Radość?”)
4 przejrzyste karty z ikonami i krótkim konkretem:
- **Konferencje i kongresy** — scena, nagłośnienie, multimedia, foyer na rejestrację i mniejsze sale na ścieżki tematyczne.
- **Koncerty i wydarzenia artystyczne** — świetny klimat ceglanych murów, gotowa scena, oświetlenie i akustyka sprawdzona co tydzień na żywo.
- **Szkolenia, warsztaty i eventy firmowe** — od kameralnych warsztatów zespołowych po spotkania *all-hands* i integracje z kawą speciality.
- **Wystawy, debaty i inicjatywy społeczne** — otwarta przestrzeń wpisana w kulturalną mapę Młodego Miasta i Stoczni Cesarskiej.

---

### Sekcja 4: ZAPLECZE TECHNICZNE I UDOGODNIENIA („Wchodzisz i działasz”)
Podkreślamy największą przewagę obiektu: Hala Radość działa co tydzień z zespołem muzycznym na żywo i transmisją wideo na YouTube — więc **nie jest pustą skorupą**, tylko działającym obiektem z realną infrastrukturą!
- **Nagłośnienie i akustyka** — system nagłośnienia koncertowo-konferencyjnego, mikrofony bezprzewodowe, obsługa realizatora na życzenie.
- **Oświetlenie sceniczne i architektoniczne** — możliwość zbudowania klimatu konferencyjnego lub koncertowego.
- **Multimedia i streaming** — ekran/projekcja, możliwość profesjonalnej realizacji wideo i transmisji online (eventy hybrydowe!).
- **Komfort i logistyka** — szybkie Wi-Fi, strefa kawiarniana, dostępność dla osób z niepełnosprawnościami (parter), łatwy rozładunek sprzętu.
- **CTA:** Przycisk **`Pobierz Kartę Obiektu (PDF / Wydruk)`** *(otwiera dedykowaną, czysto sformatowaną kartę specyfikacji gotową do wydruku jako PDF z przeglądarki lub pobrania pliku — z wyraźnym oznaczeniem wersji roboczej do uzupełnienia przez biuro)*.

---

### Sekcja 5: REALIZACJE (Dowód społeczny)
Karty pokazujące realny rozmach (na podstawie materiałów już obecnych w sieci Hali):
1. **Konferencje międzynarodowe i biznesowe** *(np. UkraineRecovery)* — pełna sala, obsługa multimedialna, strefa networkingowa w foyer.
2. **Koncerty i wieczory muzyczne** — klimatyczna scena, oświetlenie koncertowe, pełna widownia.
3. **Wydarzenia miejskie i kulturalne** *(Dzień Otwarty Hali 40A, Noc Muzeów)* — integracja z historią Stoczni Cesarskiej.
4. **Warsztaty i spotkania kameralne** — wykorzystanie sal konferencyjnych i kawiarni.

---

### Sekcja 6: HISTORIA I GOSPODARZ MIEJSCA („Stoczniowe dziedzictwo z ludzkim sercem”)
To kluczowy most łączący **Halę Radość** z **Kościołem Radość** — napisany z ogromnym wyczuciem i klasą (szanuje tożsamość kościoła, a jednocześnie wzbudza sympatię klientów biznesowych):
- **Tytuł:** Od zabytkowej wręgowni po tętniącą życiem Halę Radość.
- **Tekst:** Hala 40A to jeden z unikalnych poprzemysłowych budynków Stoczni Cesarskiej, któremu daliśmy nowe życie. Gospodarzem obiektu jest **Kościół Radość** — współczesna gdańska wspólnota, która od lat angażuje się w życie miasta, kulturę i budowanie relacji. Wynajmując Halę Radość na swoje wydarzenie, zyskujesz nie tylko wyjątkową architekturę i życzliwą obsługę, ale też wspierasz rozwój otwartej przestrzeni społeczno-kulturalnej w Gdańsku.
- **Subtelny box „Niedziela w Hali Radość”:**
  - *„W każdą niedzielę o **10:30** Hala Radość wypełnia się muzyką na żywo, rozmowami przy kawie i spotkaniem Kościoła Radość. Każdy jest mile widziany.”*
  - Dyskretne linki: `radosckosciol.org` · `YouTube (Transmisje live)` · `Instagram` · `Facebook` · `Radość Podcast (Spotify)`

---

### Sekcja 7: KONFIGURATOR ZAPYTANIA O EVENT (Serce konwersji!)
Zamiast nudnego formularza `Imię / Email / Wiadomość`, tworzymy **przyjazny, 3-krokowy konfigurator briefu** (zajmuje 45 sekund):
- **Krok 1 — Co planujesz?**
  - Wybór kartą: `Konferencja / Kongres` | `Koncert / Widowisko` | `Szkolenie / Warsztat` | `Gala / Bankiet` | `Wystawa / Inne`
  - Szacowana liczba gości (interaktywny suwak lub przedziały): `do 50` | `50–150` | `150–300` | `300+`
- **Krok 2 — Przestrzenie i potrzeby**
  - Checkboxy stref: `Sala Główna`, `Sale Konferencyjne`, `Foyer / Strefa Expo`, `Kawiarnia / Przerwa kawowa`
  - Dodatkowe wsparcie: `Nagłośnienie i oświetlenie`, `Obsługa techniczna / realizator`, `Transmisja online / streaming`, `Wsparcie cateringowe`
  - Preferowany termin (pole daty + opcja *„Termin elastyczny”*)
- **Krok 3 — Dane kontaktowe i podsumowanie**
  - Imię i nazwisko, Firma / Organizacja (opcjonalnie), E-mail, Telefon, krótkie uwagi.
  - Podgląd automatycznie wygenerowanego podsumowania briefu po prawej stronie!
  - Przycisk: **`Wyślij zapytanie o dostępność`** *(w trybie demo: walidacja + ekran podziękowania + opcja „Skopiuj brief” lub `mailto:` fallback, a po wdrożeniu podpięcie pod Web3Forms/Resend na `kontakt@halaradosc.pl`)*.

---

### Sekcja 8: DOJAZD (STOCZNIA CESARSKA) I FAQ
- **Czytelna instrukcja lokalizacji:**
  - `Hala Radość (Hala 40A), Stocznia Cesarska, Gdańsk`
  - *Wskazówka dla kierowców i pieszych:* Wejście na teren Stoczni Cesarskiej od strony **ul. Dokowej 1 / ul. Odlewników** (w pobliżu ul. Ks. Jerzego Popiełuszki i ECS).
  - *Komunikacja:* ok. 10 min pieszo z dworca **Gdańsk Główny** oraz przystanku **SKM Gdańsk Stocznia**; blisko przystanków tramwajowych (Brama Oliwska / Jana z Kolna).
  - *Przycisk:* **`Otwórz nawigację Google Maps`** + czysto osadzona mapa bez zasłaniających bloków!
- **Konkretne FAQ (Akordeon):**
  1. *Czy Halę Radość można wynająć na komercyjny event firmowy lub koncert?* → Tak, od poniedziałku do soboty (oraz w uzgodnione terminy) obiekt jest dostępny na wydarzenia biznesowe, kulturalne i społeczne.
  2. *Czy obiekt posiada własne nagłośnienie, scenę i oświetlenie?* → Tak, Hala jest wyposażona w stałą infrastrukturę sceniczną i konferencyjną, co znacząco obniża koszty produkcji wydarzenia.
  3. *Jak wygląda kwestia kawy i cateringu?* → Na miejscu działa strefa kawiarniana; współpracujemy też z zewnętrznymi firmami cateringowymi zgodnie z potrzebami wydarzenia.
  4. *Czy można obejrzeć Halę przed rezerwacją (wizja lokalna)?* → Oczywiście! Wystarczy zaznaczyć to w formularzu lub zadzwonić — chętnie oprowadzimy po Hali 40A przy dobrej kawie.
  5. *Jak dojechać i gdzie zaparkować?* → Konkretna wskazówka od ul. Dokowej / Odlewników oraz parkingów na terenie Stoczni Cesarskiej i okolic ECS.
  6. *Czy w niedziele Hala jest dostępna?* → W niedziele rano Hala Radość gości cotygodniowe nabożeństwa Kościoła Radość (godz. 10:30). W sprawie nietypowych terminów prosimy o kontakt indywidualny.

---

### Sekcja 9: STOPKA (Czysta, spójna, klikalna)
- **Dane Hali Radość:**
  - Hala Radość (Hala 40A), ul. Dokowa / ul. Odlewników, Stocznia Cesarska, 80-863 Gdańsk
  - E-mail: `kontakt@halaradosc.pl` *(klikalny `mailto:`)*
  - Telefon: `[DO POTWIERDZENIA: +48 698 757 929 lub +48 698 797 929]` *(klikalny `tel:` — w prototypie wyraźny komentarz do weryfikacji z biurem!)*
- **Linki nawigacyjne + Social Media:** Facebook (Hala Radość), Kościół Radość (`radosckosciol.org`), YouTube, Instagram, Polityka prywatności.
