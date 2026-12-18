# AGENTS.md

Astro + shadcn/ui site (personal brand of Karol Modelski: tech entrepreneurship, Growth Lab experiments, Dziennik Foundera newsletter). Node `>=22.23.4`, ESM (`"type": "module"`).

## Commands

- `npm run dev` — Astro dev server
- `npm run build` — static build to `dist/`
- `npm run preview` — preview the built site
- `npm run lint` — ESLint (ts/tsx only; ignores `dist`, `.astro`)
- `npm run typecheck` — `astro check`
- `npm run format` — Prettier over `**/*.{ts,tsx,astro}`

No test runner is configured. `.astro/` is generated (gitignored) — run `npx astro sync` if `astro check` complains about missing types.

Canonical user-facing copy lives in `karolmodelski-copywriting-2026-12-12-v3.0.md` (Copywriting 3.0; covers `/` as seven sections and six subpages, plus navigation/footer, article and experiment templates, form microcopy and metadata). `karolmodelski-copywriting-2026-12-01-v2.0.md` stays as history. Its "Uwagi wewnętrzne — nie publikować" section and source links are internal — never publish them or their integration comments. When copy and code disagree, the draft is the source of truth.

Copywriting 3.0 adds one standing rule: write in Polish, do not translate Anglo-American marketing language. Avoid calques such as "buduję biznesy", "pokazuję, jak robię to od środka", "butikowe studio" or "tworzenie wartości". Hero headline is the two-line "Od technologii do przedsiębiorczości." (Karol's pick, not variant A–D from the draft); `public/llms*.txt` and the OG image must follow it.

## Stack quirks (easy to get wrong)

- **Astro-first, not a SPA.** Pages live in `src/pages/*.astro`; layout is `src/layouts/main.astro`. React components only hydrate when given a `client:*` directive — the site currently has none; interactivity is native (`<details>` accordions in FAQ) or inline `<script is:inline>` (reveal/GTM/pixel scripts in the layout). The GTM/Pixel calendly-click listeners in `main.astro` are dormant — no Calendly links on the site since V3.
- **shadcn uses Base UI, not Radix.** `components.json` style is `base-nova`; primitives come from `@base-ui/react`. Add components with `npx shadcn@latest add <name>`; they land in `src/components/ui/`. Do not introduce Radix packages. Most pages use `buttonVariants()` as a class helper, not as an island.
- **Tailwind v4, CSS-first.** No `tailwind.config.*`. Theme tokens/`@theme` and design variables live in `src/styles/global.css`. The Vite plugin is wired in `astro.config.mjs`.
- **`cn` is the `cn` npm package** (compiled clsx + tailwind-merge replacement), not `clsx`/`tailwind-merge`. It's re-exported from `@/lib/utils`; shadcn components may import it directly from `"cn"`.
- **Path alias** `@/*` → `src/*` (defined in `tsconfig.json`; resolved by Astro/Vite).
- **`wiedza` content collection is empty by design.** Articles are Markdown in `src/content/wiedza/` (schema: `src/content.config.ts`); categories in `src/data/wiedza.ts` (`WIEDZA_CATEGORY_IDS`: marketing-i-growth, sprzedaz-i-psychologia-klienta, budowanie-biznesu, produkty-cyfrowe, ai-i-automatyzacja, skill-stacking), thumbnails mapped by slug in `src/data/wiedza-images.ts`. `/wiedza/` renders its article grid only when the collection is non-empty — the page copy itself is static (Copywriting 3.0). Search + category filters live in `src/components/wiedza-library.astro` and render only when articles exist; don't re-add the old app-building articles.
- **MailerLite:** account/form ids in `src/data/mailing.ts`; the embed is `src/components/newsletter-signup.astro` on `/newsletter/` and in the homepage newsletter section (`src/components/home-newsletter.astro`). The form's visible text (heading, consent, success message) lives in the MailerLite panel, not in code — it must match the "Dziennik Foundera" copy in `karolmodelski-copywriting-2026-12-12-v3.0.md`. Known mismatch as of 12.12.2026: the panel still asks for a "bezpłatna checklista" (Copywriting 2.0 leftovers) — fix in the panel, not in code. The contact page (`/kontakt/`) uses e-mail/WhatsApp links.
- **Old URLs:** deletions/renames need 301s in `vercel.json` `redirects`. V2→V3 renames: `/oferta/` → `/growth-lab/`, `/realizacje/` → `/przedsiewziecia/`, `/rozmowa/` (+ `/rozmowa/potwierdzenie`) → `/kontakt/`. Copywriting 1.1 renamed `/moje-biznesy/` → `/przedsiewziecia/`. Copywriting 3.5 consolidated the architecture: `/eksperymenty*` i `/growth-lab/eksperymenty/` → `/growth-lab/#eksperymenty`, `/jak-pracuje/` → `/growth-lab/#metoda`, `/faq/` → `/`, `/realizacje/numerabble` → `/przedsiewziecia/tau-technologies/#numerabble`. Aktualizacja 3.5 z 18.12 dodaje dedykowaną podstronę `/przedsiewziecia/tau-technologies/`; katalog `/przedsiewziecia/` pozostaje krótkim przeglądem z kotwicą `#tau-technologies` na karcie TAU dla starych odsyłaczy. Legacy: old `/wiedza/*` articles → `/wiedza/`, `/checklista` → `/newsletter/`. Per the old V3 notes, legacy app-offer URLs go to `/`, not to Growth Lab.

## Conventions

- Prettier: no semicolons, double quotes, 2-space, width 80, Astro + Tailwind class-sorting plugins (`tailwindStylesheet: src/styles/global.css`, sorts `cn`/`cva` args).
- ESLint is flat config (`eslint.config.js`) and covers only `.ts`/`.tsx`; `.astro` files are not linted.
- `opencode.json` wires two MCP servers: Astro docs and shadcn — prefer them for framework/component API questions.
- Page sections share a design language: `shell` / `section-y`, `SectionHeading` with numbered eyebrows (`01 · O mnie` … `06 · Kontakt` on the homepage), alternating `bg-paper` / `bg-surface-muted` / dark `bg-ink` blocks, breadcrumbs + sticky in-page nav on subpages.

## Copy changes — consistency check (required)

After ANY change to user-facing copy, re-check every place that repeats it. Do not stop at the visible section:

- `src/layouts/main.astro` — default `<title>`/`description`, Open Graph/Twitter meta, `og:image:alt` and JSON-LD graph (`WebPage`, `Organization`, `Person`, `WebSite`; pages add `BreadcrumbList`/`FAQPage` via the `jsonLd` prop). No `Service`/`Offer` schema since V3.
- Architektura stron wg Copywriting 3.5 (aktualizacja 18.12) to 8 stron: `/`, `/o-mnie/`, `/przedsiewziecia/`, `/przedsiewziecia/tau-technologies/`, `/growth-lab/`, `/wiedza/` (+ `/wiedza/[slug]/`), `/newsletter/`, `/kontakt/` oraz wspierające `/polityka-prywatnosci/` i 404. FAQ i metodologia są sekcjami na stronach formatów, nie osobnymi URL-ami. Katalog `/przedsiewziecia/` jest krótkim przeglądem trzech inicjatyw z kotwicą `#tau-technologies` na karcie TAU; szczegóły TAU żyją na dedykowanej podstronie.
- `public/llms.txt` — short AI summary + per-page resource lines.
- `public/llms-full.txt` — full text mirror of the homepage; keep it in sync section by section (`## 00 · Wstęp` = HERO … `## 06 · Kontakt`; the homepage itself has seven sections: hero, O mnie, Przedsięwzięcia, Filozofia, Dziennik Foundera, Wiedza, Kontakt).
- `public/og-image.png` — text baked into the social preview image; regenerate with `tools/og-image.html` (render command in its header comment), then rebuild.
- Other places that repeat claims: `src/pages/404.astro`, `src/components/compact-footer.astro` (3-column footer links + tagline), `src/components/site-header.astro` (desktop + mobile menus), nav/mobile CTA labels, `vercel.json` redirect targets.

Hard rules:

- V3 has no pricing anywhere. Do not reintroduce "7 900 zł", "2 900 / 4 900 zł", the 30-day implementation promise, "bezpłatna 30-minutowa rozmowa"/Calendly CTAs, or `pricing.md`.
- Positioning: personal brand of a tech entrepreneur. Growth Lab is an experimental project — not an agency, not a ready implementation service, and it explicitly does not take growth implementation orders. No guarantees of leads/revenue; no numbers, opinions, dates or finished-test statuses without verification (per the Copywriting 3.0 internal notes).
- Copywriting 3.0 names the digital product studio **Tau Technologies** (not "TAU"). Until an external URL is confirmed, every "Poznaj Tau Technologies" CTA points to `/przedsiewziecia/tau-technologies/`; the `#tau-technologies` anchor on `/przedsiewziecia/` stays for old links.
- The contact form spec in Copywriting 3.0 is not implemented (no backend): `/kontakt/` uses e-mail/WhatsApp links and states that the form is being prepared. Do not ship a dead form.
- Experiment records live in `src/data/experiments.ts`; publish only verified statuses and results (no invented data).
- Keep the meta description ≤ ~160 characters; changes to it also change the `WebPage` JSON-LD description.
- Audience and CTA wording must not contradict `llms*.txt` or schema `description`/`knowsAbout`.
- `dist/` is generated — never edit it. Astro keeps HTML comments in the build, so integration comments (e.g. `<!-- INTEGRACJA: … -->`) must never be added to page sources. Rebuild (`npm run build`) and, when JSON-LD changed, verify the emitted schema in `dist/index.html`.
- When reporting back, state explicitly which files were checked and updated, and which were checked and left unchanged.
