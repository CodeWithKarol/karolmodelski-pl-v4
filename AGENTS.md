# AGENTS.md

Astro + shadcn/ui site (personal brand of Karol Modelski: tech entrepreneurship, Growth Lab experiments, Dziennik Foundera newsletter). Node `>=22.23.4`, ESM (`"type": "module"`).

## Commands

- `npm run dev` — Astro dev server
- `npm run build` — static build to `dist/`
- `npm run preview` — preview the built site
- `npm run lint` — ESLint (ts/tsx only; ignores `dist`, `.astro`)
- `npm run typecheck` — `astro check`
- `npm run format` — Prettier over `**/*.{ts,tsx,astro}`

No test runner is configured. `.astro/` is generated (gitignored) — run `npx astro sync` if `astro check` complains about missing types. Before reporting a change: `npm run typecheck && npm run build`; after editing `.astro`/`.ts` files run `npm run format` (ESLint does not cover `.astro`, so formatting is the only automated check for pages).

Canonical user-facing copy is **Copywriting 4.0 — Authentic Founder Voice / osobista wizja** (Notion: `karolmodelski.pl — Copywriting 4.0 — Authentic Founder Voice / osobista wizja`, approved 29.12.2026; supersedes 3.5/3.0). It covers `/` as hero + eight numbered sections and the subpages, plus navigation/footer, article and experiment templates, form microcopy and metadata. The strategic/internal sections ("Strategia 4.0 (wewnętrzna)", "Wdrożenie", "Specyfikacja zapowiedzi (wewnętrzna)", "SEO & Content Depth — specyfikacja wdrożeniowa (wewnętrzna)", "Checklista przed publikacją") and source links are internal — never publish them or their integration comments. When copy and code disagree, the draft is the source of truth.

Copywriting 4.0 keeps the standing rule: write in Polish, do not translate Anglo-American marketing language. Avoid calques such as "buduję biznesy", "pokazuję, jak robię to od środka", "butikowe studio" or "tworzenie wartości" (public H1 stays concrete: "Buduję firmę technologiczną. Dzielę się tym, czego uczę się po drodze."; the internal positioning "Buduję biznesy. Pokazuję, jak robię to od środka." is not the public H1). Do not turn Karol into a business mentor or guru: separate fact, hypothesis, opinion, own experience and planned action; attribute other people's work; TAU uses "my" for the team and "ja" for Karol's story. `public/llms*.txt` and the OG image must follow the 4.0 hero copy.

## Stack quirks (easy to get wrong)

- **Astro-first, not a SPA.** Pages live in `src/pages/*.astro`; layout is `src/layouts/main.astro`. React components only hydrate when given a `client:*` directive — the site currently has none; interactivity is native (`<details>` accordions in FAQ) or inline `<script is:inline>` (reveal/GTM/pixel scripts in the layout). The GTM/Pixel calendly-click listeners in `main.astro` are dormant — no Calendly links on the site since V3.
- **shadcn uses Base UI, not Radix.** `components.json` style is `base-nova`; primitives come from `@base-ui/react`. Add components with `npx shadcn@latest add <name>`; they land in `src/components/ui/`. Do not introduce Radix packages. Most pages use `buttonVariants()` as a class helper, not as an island.
- **Tailwind v4, CSS-first.** No `tailwind.config.*`. Theme tokens/`@theme` and design variables live in `src/styles/global.css`. The Vite plugin is wired in `astro.config.mjs`.
- **`cn` is the `cn` npm package** (compiled clsx + tailwind-merge replacement), not `clsx`/`tailwind-merge`. It's re-exported from `@/lib/utils`; shadcn components may import it directly from `"cn"`.
- **Path alias** `@/*` → `src/*` (defined in `tsconfig.json`; resolved by Astro/Vite).
- **`wiedza` collection:** articles are Markdown in `src/content/wiedza/` (schema: `src/content.config.ts`). List that directory for what is published — don't trust a hardcoded list here; existing article content is not rewritten as part of copy 4.0 work. Categories in `src/data/wiedza.ts` (`WIEDZA_CATEGORY_IDS`: marketing-i-growth, sprzedaz-i-psychologia-klienta, budowanie-biznesu, produkty-cyfrowe, ai-i-automatyzacja, skill-stacking), thumbnails mapped by slug in `src/data/wiedza-images.ts`. `/wiedza/` renders its article grid only when the collection is non-empty — the page copy itself is static (Copywriting 4.0). Search + category filters live in `src/components/wiedza-library.astro` and render only when articles exist; don't re-add the old app-building articles.
- **`eksperymenty` collection:** long-form experiment card text is Markdown in `src/content/eksperymenty/*.md` (schema: `src/content.config.ts`), rendered at `/growth-lab/[eksperyment]/` (`src/pages/growth-lab/[eksperyment].astro`); covers mapped in `src/data/experiment-images.ts`. `src/data/experiments.ts` holds identity, status, dates and links — keep both in sync when publishing.
- **Article template:** `src/pages/wiedza/[...slug].astro` + `src/components/article/*` (frontmatter modules `keyTakeaways`, `sources`, `faq`, `tocLabels`, inline HTML modules styled by `src/styles/article.css`). Read `src/components/article/README.md` before changing the template.
- **`astro.config.mjs` sitemap logic:** only content pages (`wiedza`, `eksperymenty`) get `lastmod` from frontmatter dates; articles with an empty Markdown body are drafts (noindex, excluded from sitemap); `/lab/` is excluded; `satteri` markdown processor adds table labels (`src/lib/satteri-table-labels.mjs`).
- **MailerLite:** account/form ids in `src/data/mailing.ts`; the embed is `src/components/newsletter-signup.astro` on `/newsletter/` and in the homepage newsletter section (`src/components/home-newsletter.astro`). The form's visible text (heading, consent, success message) lives in the MailerLite panel, not in code — it must match the "Dziennik Foundera" copy in Copywriting 4.0 (Polish double opt-in instructions, no "bezpłatna checklista" leftovers, no technical "double opt-in" heading). The contact page (`/kontakt/`) uses e-mail/WhatsApp links and states the form is being prepared; do not ship a dead form.
- **Old URLs:** any deletion/rename needs paired 301s in `vercel.json` `redirects` (with and without trailing slash) — never remove existing redirects; the current table is the source of truth. `/przedsiewziecia/` keeps the `#tau-technologies` anchor for old links, while TAU details live on `/przedsiewziecia/tau-technologies/`. Legacy `/wiedza/*` articles 301 to matching `https://tautechnologies.pl/wiedza/<slug>`; `/checklista` → `/newsletter/`. Legacy app-offer URLs (`/projektowanie-mvp`, `/aplikacje-internetowe-dla-firm`, `/doradztwo-techniczne-dla-firm`, old `/blog/*`) go to `/`, not to Growth Lab.

## Conventions

- Prettier: no semicolons, double quotes, 2-space, width 80, Astro + Tailwind class-sorting plugins (`tailwindStylesheet: src/styles/global.css`, sorts `cn`/`cva` args).
- ESLint is flat config (`eslint.config.js`) and covers only `.ts`/`.tsx`; `.astro` files are not linted.
- `opencode.json` wires two MCP servers: Astro docs and shadcn — prefer them for framework/component API questions.
- Page sections share a design language: `shell` / `section-y`, `SectionHeading` with numbered eyebrows (`01 · Co buduję` … `08 · Kontakt` on the homepage), alternating `bg-paper` / `bg-surface-muted` / dark `bg-ink` blocks, breadcrumbs + sticky in-page nav on subpages.

## Copy changes — consistency check (required)

After ANY change to user-facing copy, re-check every place that repeats it. Do not stop at the visible section:

- `src/layouts/main.astro` — default `<title>`/`description`, Open Graph/Twitter meta, `og:image:alt` and JSON-LD graph (`WebPage`, `Organization`, `Person`, `WebSite`; pages add `BreadcrumbList`/`FAQPage` via the `jsonLd` prop). No `Service`/`Offer` schema since V3.
- Architektura stron wg Copywriting 4.0 to 8 stron: `/`, `/o-mnie/`, `/przedsiewziecia/`, `/przedsiewziecia/tau-technologies/`, `/growth-lab/`, `/wiedza/` (+ `/wiedza/[slug]/`), `/newsletter/`, `/kontakt/` oraz wspierające `/polityka-prywatnosci/` i 404. FAQ i metodologia są sekcjami na stronach formatów, nie osobnymi URL-ami. Katalog `/przedsiewziecia/` jest krótkim przeglądem trzech inicjatyw z kotwicą `#tau-technologies` na karcie TAU; szczegóły TAU żyją na dedykowanej podstronie. Copywriting 4.0 nie zmienia istniejących URL, kotwic, filtrów ani formularzy; nie tworzy osobnego URL manifestu — wizja żyje w sekcji O mnie na home i w „W co wierzę” na `/o-mnie/`.
- `public/llms.txt` — short AI summary + per-page resource lines.
- `public/llms-full.txt` — full text mirror of the homepage; keep it in sync section by section (`## 00 · Wstęp` = HERO, `## 01` Co buduję … `## 08` Kontakt; the homepage itself has eight numbered sections plus hero).
- `public/og-image.png` — text baked into the social preview image; regenerate with `tools/og-image.html` (render command in its header comment), then rebuild.
- Other places that repeat claims: `src/pages/404.astro`, `src/components/compact-footer.astro` (3-column footer links + tagline), `src/components/site-header.astro` (desktop + mobile menus), nav/mobile CTA labels, `vercel.json` redirect targets.

Hard rules:

- V3 has no pricing anywhere. Do not reintroduce "7 900 zł", "2 900 / 4 900 zł", the 30-day implementation promise, "bezpłatna 30-minutowa rozmowa"/Calendly CTAs, or `pricing.md`.
- Positioning: personal brand of a tech entrepreneur. Growth Lab is an experimental project — not an agency, not a ready implementation service, and it explicitly does not take growth implementation orders. No guarantees of leads/revenue; no numbers, opinions, dates or finished-test statuses without verification (per Copywriting 4.0 internal notes). Three paths: follow the story (Dziennik Foundera), have a tech need (TAU), or have complementary competences/an initiative and want to talk (Kontakt — contextual, not a competing main CTA or job offer).
- Copywriting 4.0 uses the full name **TAU Technologies** (not "TAU"). Public CTA "Poznaj TAU Technologies" points to `/przedsiewziecia/tau-technologies/`; the `#tau-technologies` anchor on `/przedsiewziecia/` stays for old links. TAU company site is `https://tautechnologies.pl/`; project inquiry CTA targets `https://tautechnologies.pl/rozmowa` only after end-to-end verification (previously verified path otherwise).
- The contact form spec in Copywriting 4.0 is still not implemented (no backend): `/kontakt/` uses verified e-mail/phone/WhatsApp/LinkedIn links and states that the form is being prepared. Do not ship a dead form. Newsletter form uses MailerLite double opt-in; do not display the technical term "double opt-in" as a heading.
- Copywriting 4.0 architecture on home: Hero → compact TAU block with two client paths + two team examples → O mnie + vision statement → Dziennik Foundera → Co jeszcze rozwijam → Tematy → Zapowiedzi → Wiedza → Kontakt. Planned publication dates are plans, not guaranteed publications; hide expired previews (`src/data/previews.ts` filters them by date in Europe/Warsaw).
- Experiment records live in `src/data/experiments.ts` (metadata/status) and `src/content/eksperymenty/*.md` (card text); publish only verified statuses and results (no invented data).
- Keep the meta description ≤ ~160 characters; changes to it also change the `WebPage` JSON-LD description.
- Audience and CTA wording must not contradict `llms*.txt` or schema `description`/`knowsAbout`.
- `dist/` is generated — never edit it. Astro keeps HTML comments in the build, so integration comments (e.g. `<!-- INTEGRACJA: … -->`) must never be added to page sources. Rebuild (`npm run build`) and, when JSON-LD changed, verify the emitted schema in `dist/index.html`.
- When reporting back, state explicitly which files were checked and updated, and which were checked and left unchanged.
