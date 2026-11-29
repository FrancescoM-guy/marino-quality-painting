# AGENTS.md: Marino Quality Painting

Marketing site for a residential and commercial painting company (target domain: marino-quality-painting.com). TanStack Start + React 19 + Tailwind v4, deployed on Netlify. There is no backend code: the only dynamic feature is the estimate request form, which goes through Netlify Forms.

## Key directories

- `src/routes/`: file routes. `__root.tsx` is the shell (fonts, meta, header, footer, `RevealObserver`). Pages: `index`, `services/index`, `services/$serviceId`, `gallery`, `about`, `contact`. `src/routeTree.gen.ts` is generated, so don't edit it.
- `src/components/`: `SiteHeader` (also exports `Logo`), `SiteFooter` (also exports `CtaBand`), `QuoteForm`, `ColorPlayground`, `NotFoundPage`, and `ui.tsx` (PaintStroke, DripEdge, Sticker, Eyebrow, Photo, PageHero, RevealObserver).
- `src/data/`: all copy lives here. `site.ts` (brand, contact details, form name/endpoint), `services.ts` (service pages + accent class map), `content.ts` (stats, steps, testimonials, gallery, wall colors, values), `images.ts` (photo registry + Image CDN helpers).
- `public/img/`: source photography (AI-generated JPEGs). `public/__forms.html`: static Netlify Forms registration.

## Conventions and non-obvious decisions

- **Images**: always render via `Photo` / `cdn()` from `src/data/images.ts`, which go through `/.netlify/images` (WebP, resized). Never reference `/img/...` directly in markup. When `ratio` is given, `fit=cover` is used with both w and h.
- **Tailwind class names must be literal.** Accent colors per service go through `accentClasses` in `services.ts`. Don't build class names with string replacement.
- **Custom classes** (`btn`, `btn-primary`, `btn-ghost`, `chip`, `card-pop`, `form-label`, `form-input`) are in `@layer components` in `styles.css` so utilities can override them. Keep them there.
- **Motion**: `.rise` = on-load staggered entrance (use `animationDelay`). `.reveal` = scroll-in, toggled by `RevealObserver` in the root (re-scans on pathname change). Don't put `.reveal` on an element that also has its own hover `transform`. Wrap it instead. Tailwind v4 `rotate-*` / `translate-*` / `scale-*` use individual CSS properties, so they coexist with `.reveal`'s `transform`.
- **Forms**: `QuoteForm` POSTs URL-encoded data to `/__forms.html` (not `/`, which is the SSR catch-all). Field names must match `public/__forms.html` exactly; update both together. The form rejects the unprocessed registration HTML, so local Vite shows the error state, not false success. `.netlify/features/netlify-forms` marks form detection for enablement.
- **Contact search param**: `/contact?service=<serviceId>` preselects a service; `validateSearch` drops unknown ids.
- **Palette**: marine, but the token *names* are legacy — `coral` is the primary ocean blue `#0b6fb4`, not a red. cream `#f7f3e8`, ink `#12262f`, sun `#e9b13c`, teal `#0e7a5f`, navy `#0d2b4a`, mint, blush, paper (see `@theme` in `styles.css`). Display font Bricolage Grotesque, body Figtree, handwritten accents Caveat.
- **Netlify plugin is build-only**: `vite.config.ts` loads `@netlify/vite-plugin-tanstack-start` only when `NETLIFY` is set, because its module chain crashes a sandboxed dev server. The same file adds a dev-only middleware that answers `/.netlify/images` from `public/img`, so photos render locally. Don't make either unconditional.
- **Bundle server dependencies**: keep `ssr.noExternal: true` in Vite so Lovable deployments include npm dependencies rather than attempting unsupported runtime package resolution.
- **Sample content**: testimonials, stats and gallery locations are placeholders for the owner to replace. The phone, email and hours in `src/data/site.ts` are the business's real ones. Keep all of it in `src/data/` only.
- Spelling is US English.

## Commands

`pnpm dev`, `pnpm test`, `pnpm typecheck` (run dev/build once first to generate route types). Don't add persistence, auth or external services unless a feature needs them.
