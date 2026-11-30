# AGENTS.md: Marino Quality Painting

Marketing site for a residential and commercial painting company (target domain: marino-quality-painting.com). Client-side SPA: Vite + React 19 + react-router-dom + Tailwind v4, hosted on Lovable. No backend; the estimate form opens a prefilled mailto email.

## Key directories

- `index.html` + `src/main.tsx` (BrowserRouter) + `src/App.tsx` (shell and `<Routes>`). Pages in `src/pages/`; each sets its title with `usePageTitle`.
- `src/components/`: `SiteHeader` (also exports `Logo`), `SiteFooter` (also exports `CtaBand`), `QuoteForm`, `ColorPlayground`, `NotFoundPage`, and `ui.tsx` (PaintStroke, DripEdge, Sticker, Eyebrow, Photo, PageHero, RevealObserver).
- `src/data/`: all copy lives here. `site.ts` (brand, contact details, form name/endpoint), `services.ts` (service pages + accent class map), `content.ts` (stats, steps, testimonials, gallery, wall colors, values), `images.ts` (photo registry + Image CDN helpers).
- `public/img/`: source photography (AI-generated JPEGs). 

## Conventions and non-obvious decisions

- **Images**: render via `Photo` / `cdn()` from `src/data/images.ts`, which return direct static `/img/...` paths. Why: no image CDN on Lovable hosting.
- **Tailwind class names must be literal.** Accent colors per service go through `accentClasses` in `services.ts`. Don't build class names with string replacement.
- **Custom classes** (`btn`, `btn-primary`, `btn-ghost`, `chip`, `card-pop`, `form-label`, `form-input`) are in `@layer components` in `styles.css` so utilities can override them. Keep them there.
- **Motion**: `.rise` = on-load staggered entrance (use `animationDelay`). `.reveal` = scroll-in, toggled by `RevealObserver` in the root (re-scans on pathname change). Don't put `.reveal` on an element that also has its own hover `transform`. Wrap it instead. Tailwind v4 `rotate-*` / `translate-*` / `scale-*` use individual CSS properties, so they coexist with `.reveal`'s `transform`.
- **Forms**: `QuoteForm` builds a `mailto:` to `site.email` with all fields. Why: no backend; swap to Web3Forms if an access key is provided.
- **Contact search param**: `/contact?service=<serviceId>` preselects a service; unknown ids are ignored.
- **Palette**: marine, but the token *names* are legacy — `coral` is the primary ocean blue `#0b6fb4`, not a red. cream `#f7f3e8`, ink `#12262f`, sun `#e9b13c`, teal `#0e7a5f`, navy `#0d2b4a`, mint, blush, paper (see `@theme` in `styles.css`). Display font Bricolage Grotesque, body Figtree, handwritten accents Caveat.
- **No SSR/TanStack Start/Netlify packages**: the server runtime caused 500s on Lovable; stay a static SPA.
- **Sample content**: testimonials, stats and gallery locations are placeholders for the owner to replace. The phone, email and hours in `src/data/site.ts` are the business's real ones. Keep all of it in `src/data/` only.
- Spelling is US English.

## Commands

`pnpm dev`, `pnpm test`, `pnpm typecheck` . Don't add persistence, auth or external services unless a feature needs them.
