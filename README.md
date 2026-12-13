# Hala Radość 2.0 (`halaradosc.pl`)

Premiumowa strona industrialnej hali eventowej (Hala 40A, Stocznia Cesarska, Gdańsk) — Next.js App Router, TypeScript, Tailwind CSS.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

## Build produkcyjny

```bash
npm run build
npm start
```

## Wdrożenie na Vercel (0 zł)

1. Wypchnij repozytorium na GitHub / GitLab.
2. Wejdź na [vercel.com](https://vercel.com) → **Add New Project** → wybierz repo.
3. Framework: Next.js (wykryty automatycznie) → **Deploy**.
4. Po spotkaniu z biurem: podłącz domenę `halaradosc.pl` (tylko rekordy A/CNAME WWW — **nie ruszaj MX**).

## Podmiana danych po spotkaniu z biurem

| Co zmienić | Plik |
| :--- | :--- |
| Numer telefonu (757 vs 797) | `src/data/contact.ts` |
| Zdjęcia | `src/data/images.ts` + pliki w `public/images/` |
| Pojemności sal | `src/data/spaces.ts` |
| Rider / specyfikacja | `src/data/tech.ts` |
| Realizacje | `src/data/realizations.ts` |
| FAQ | `src/data/faq.ts` |
| Linki Kościoła Radość | `src/data/church.ts` |

Dokumentacja strategiczna: katalog `docs/` (nietknięty).
