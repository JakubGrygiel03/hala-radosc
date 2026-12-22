# Odpowiedzi techniczne do polityki prywatności

Stan kodu na 22.12.2026, zadanie 023. Źródło pytań: `01_aktualne_ustalenia/13_ROZMOWA_Z_ANIA_I_PACZKA_2026-12-22.md`, sekcja „Pytania do programisty”.

To opis działania kodu, nie opinia prawna. Czego nie da się stwierdzić z repozytorium, oznaczono **DO USTALENIA**. Haseł, plików `.env` i konfiguracji poczty nie czytano.

## 1. Hosting

Kod jest przygotowany na dwa warianty:

- build Next.js (`npm run build`) z trasą `/api/inquiry` — tak działa obecny podgląd;
- eksport statyczny (`BUILD_TARGET=static`) na hosting bez Node.js, z formularzem pod `public/api/inquiry.php`.

W `src/data/privacy.ts` jako dostawca hostingu wpisany jest dhosting.pl, a jako poczta dpoczta.pl. To treść polityki, nie dowód, gdzie strona stoi dziś.

**DO USTALENIA:**

- gdzie strona będzie stała po uruchomieniu i czy podgląd na Vercel wtedy zostaje;
- gdzie fizycznie będą dane (kraj serwera strony, poczty i ewentualnej przyszłej bazy);
- pełna lista dostawców i podwykonawców hostingu;
- czy na dhosting będzie baza danych — w obecnym kodzie bazy nie ma.

## 2. Cookies, localStorage, sessionStorage, analityka, mapa, zasoby zewnętrzne

W kodzie strony nie ma ustawiania cookies (`document.cookie` ani nagłówka `Set-Cookie`). Nie ma skryptów analityki ani marketingu (brak Google Analytics, pikseli, tag managera).

`sessionStorage` nie jest używany.

`localStorage` w przeglądarce odwiedzającego lub redaktora:

| Klucz | Po co | Jak długo |
| --- | --- | --- |
| `hala-radosc-lang` | zapamiętanie ręcznego wyboru PL/EN | do ręcznego wyczyszczenia danych strony; sam wybór z języka telefonu nie jest zapisywany |
| `hala-cms-published` | opublikowana treść CMS, tylko w tej przeglądarce | do wyczyszczenia |
| `hala-cms-draft` | szkic CMS | do wyczyszczenia |
| `hala-cms-inquiries` | demo-lista zapytań w panelu, nie prawdziwa skrzynka z formularza | do wyczyszczenia |
| `hala-cms-auth` | flaga „zalogowano” w panelu demo, wartość `1` | do wylogowania albo wyczyszczenia |

Mapa: na stronie głównej, w sekcji dojazdu, jest osadzony `iframe` Google Maps (`https://www.google.com/maps?...&output=embed`). Ładuje się dopiero, gdy sekcja wejdzie w widok. Linki „Otwórz w Google Maps” prowadzą do `maps.app.goo.gl` i same nie osadzają mapy.

Czcionki Fraunces, DM Sans i JetBrains Mono są ładowane przez `next/font/google`. Next pobiera je przy budowaniu i serwuje z własnej domeny. W działającej stronie przeglądarka nie powinna łączyć się z `fonts.googleapis.com`. CSP dopuszcza czcionki tylko z `'self'` i `data:`.

Z zewnątrz, po stronie odwiedzającego, kod dopuszcza ramkę mapy z `https://www.google.com` i `https://maps.google.com`. Linki do Facebooka i Instagrama to zwykłe odnośniki, bez osadzonych widgetów.

**DO USTALENIA:** czy Google przy osadzonej mapie ustawia własne cookies i na jakich warunkach — tego kod strony nie opisuje. Polityka cookies Google jest po stronie Google.

## 3. Logi

Aplikacja nie zapisuje własnego dziennika odwiedzin. Formularz używa adresu IP tylko do limitu wysyłek:

- PHP (`public/api/inquiry.php`): IP z `X-Forwarded-For`, `X-Real-IP` albo `REMOTE_ADDR`. W katalogu tymczasowym serwera powstaje plik `hala_inquiry_rl_<ip>.json` z listą znaczników czasu. Okno limitu to 15 minut, ale kod nie kasuje starych plików.
- Next (`src/app/api/inquiry/route.ts`): IP z nagłówków `x-forwarded-for` albo `x-real-ip`, trzymane w pamięci procesu. Nie jest zapisywane do pliku przez ten kod. Jeśli nagłówków nie ma, IP ma wartość `unknown`.

Treść zapytania nie trafia do tych plików limitu. PHP ma wyłączone wyświetlanie błędów (`display_errors=0`). Kod nie zapisuje treści formularza do logu aplikacji.

**DO USTALENIA:**

- czy hosting zapisuje logi dostępu (IP, adres, data, przeglądarka) i jak długo je trzyma;
- kto ma dostęp do logów hostingu i poczty;
- czy katalog tymczasowy PHP jest czyszczony przez hosting.

## 4. Formularz i baza

Nie ma bazy danych zapytań. Formularz wysyła JSON na `/api/inquiry` (build Next) albo `/api/inquiry.php` (eksport statyczny).

Na wariancie PHP:

- dane idą mailem przez SMTP (PHPMailer), szyfrowanie połączenia SSL albo STARTTLS według konfiguracji;
- konfiguracja SMTP leży poza katalogiem publicznym, w `private/hala_mail_config.php`;
- odbiorcy są w tej konfiguracji; kod nie zgaduje dodatkowych adresów;
- po wysłaniu skrypt nie zapisuje zapytania na dysku strony.

Na wariancie Next:

- jeśli jest klucz, mail idzie przez Resend albo Web3Forms;
- bez klucza endpoint zwraca tryb demo i nie wysyła maila;
- dane nie są zapisywane w bazie.

Ochrona przed spamem, w obu wariantach:

- ukryte pole `website` (honeypot) — przy wypełnieniu odpowiedź udaje sukces i mail nie wychodzi;
- odrzucenie wysyłki szybszej niż 2,5 s od otwarcia formularza;
- limit 5 prób z jednego IP w 15 minut;
- limit rozmiaru 16 KB, walidacja pól, obcinanie znaków sterujących;
- sprawdzenie nagłówka Origin.

Szyfrowanie treści: połączenie strony ma nagłówek HSTS. Osobnego szyfrowania treści zapytania w bazie nie ma, bo baza nie istnieje. Kopia zostaje w skrzynce pocztowej odbiorcy.

Usuwanie, poprawianie i eksport: w kodzie strony nie ma panelu ani procedury do danych z formularza. Te czynności zależą od skrzynki mailowej i od tego, kto ma do niej dostęp.

**DO USTALENIA:**

- docelowa skrzynka lub skrzynki i czy zapytania mają też trafiać na pocztę Mateusza (adresu w kodzie nie ma);
- retencja maili u dostawcy poczty;
- DPA z dostawcą hostingu, poczty i ewentualnym Resend albo Web3Forms, jeśli któryś z nich zostanie na produkcji.

## 5. Panel

`/admin` jest w buildzie produkcyjnym Next i w eksporcie statycznym. Strona odpowiada kodem 200, nie ma jej w menu, ma `noindex` i jest na liście `Disallow` w `robots.txt`. To nie zamyka adresu.

Logowanie jest wyłącznie w przeglądarce: hasło demo jest w kodzie JavaScript, a po poprawnym wpisaniu panel zapisuje w `localStorage` flagę `hala-cms-auth=1`. Nie ma sesji serwera, `password_hash`, osobnych kont, uprawnień ani 2FA. Treść CMS i demo-zapytania też siedzą tylko w `localStorage` tej przeglądarki i nie są wspólną bazą.

Sprawdzenie 22.12.2026: na `next start` i na eksporcie statycznym formularz logowania jest publicznie dostępny, a hasło demo otwiera panel. Hasła w tym pliku nie powtarzam. Kodu panelu to zadanie nie zmieniało.

Jedna propozycja: nie publikować `/admin` na produkcji, dopóki logowanie nie będzie sprawdzane po stronie serwera (na dhosting: sesja PHP i hash hasła), a obecne hasło demo nie zniknie z paczki JavaScript.

## 6. Poza EOG

Z kodu widać możliwych odbiorców poza samym serwerem strony:

- Google, gdy odwiedzający załaduje osadzoną mapę albo otworzy link do Map Google;
- Facebook i Instagram, dopiero po kliknięciu odnośnika;
- Resend albo Web3Forms, tylko jeśli na buildzie Next ustawiono ich klucze;
- dostawca SMTP z konfiguracji poczty.

**DO USTALENIA:**

- którzy z tych dostawców zostaną na produkcji i w jakich krajach przetwarzają dane;
- czy dochodzi do przekazania poza EOG;
- umowy powierzenia (DPA) i lista podwykonawców;
- zabezpieczenia po stronie hostingu, poczty i Google — kod strony ich nie opisuje.
