# LEGIA a.s. Trenčín – nový web

Statický web postavený v [Astro](https://astro.build). Ukážka: https://jakubmichalec-debug.github.io/legia-trencin/

## Úpravy obsahu

| Čo | Kde |
|---|---|
| Kontakty, adresa, otváracie hodiny | `src/data/company.ts` |
| Služby (úvodná stránka) | `src/data/services.ts` |
| Texty jednotlivých služieb | `src/data/pages/*.ts` (jeden súbor = jedna stránka) |
| Moduly systému PIS | `src/data/pis-modules.ts` |
| Ochrana osobných údajov | `src/pages/ochrana-osobnych-udajov.astro` |
| Fotky (a ich autori) | `src/assets/photos/`, `CREDITS.md` |

Po pushnutí do vetvy `main` sa web sám zostaví a nasadí (`.github/workflows/deploy.yml`).

## Spustenie u seba

```
npm install
npm run dev        # http://localhost:4321
npm test           # unit testy
npm run test:e2e   # testy v prehliadači
```

Nastavenia (Google Analytics, formulár) sú v `.env.example`.
