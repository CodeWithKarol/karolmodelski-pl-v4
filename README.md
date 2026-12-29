# karolmodelski.pl

Osobista strona Karola Modelskiego (TAU Technologies, Growth Lab, Dziennik
Foundera). Astro + shadcn/ui (Base UI) + Tailwind v4, build statyczny na
Vercelu.

Instrukcje dla agentów i konwencje projektu (copy, struktura, pułapki stacku)
są w [`AGENTS.md`](./AGENTS.md).

## Komendy

```bash
npm run dev        # serwer deweloperski
npm run build      # build statyczny do dist/
npm run preview    # podgląd builda
npm run typecheck  # astro check
npm run lint       # ESLint (tylko .ts/.tsx)
npm run format     # Prettier (.ts/.tsx/.astro)
```

Wymagany Node `>=22.23.4`.

## Struktura

- `src/pages/` — strony (Astro), routing plikowy
- `src/layouts/main.astro` — layout, meta, JSON-LD, skrypty zgód/analityki
- `src/components/` — komponenty sekcji, `ui/` (shadcn), `article/` (szablon artykułu)
- `src/content/wiedza/`, `src/content/eksperymenty/` — treści Markdown
- `src/data/` — dane stron (eksperymenty, zapowiedzi, kategorie, mailing)
- `src/styles/` — tokeny i style globalne (`global.css`, `article.css`)
- `public/` — pliki statyczne (`llms*.txt`, `og-image.png`, ikony)
- `tools/` — szablony HTML do renderowania grafik (`og-image.png`, okładki artykułów)
- `vercel.json` — przekierowania 301 i nagłówki bezpieczeństwa/CSP

## Nowy komponent shadcn

```bash
npx shadcn@latest add <name>
```

Komponenty trafiają do `src/components/ui/`. Projekt używa Base UI
(`@base-ui/react`), nie Radix.
