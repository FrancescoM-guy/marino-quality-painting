# Marino Quality Painting

The website for **Marino Quality Painting**, a residential and commercial painting company, built to live at [marino-quality-painting.com](https://marino-quality-painting.com). It's bright, bold and friendly: paint-drip section edges, brush-stroke underlines, a rotating "free estimates" sticker, a scrolling ticker, and an interactive "paint the wall" color playground.

## Pages

| Path | What's there |
| --- | --- |
| `/` | Home: hero, services bento grid, color playground, residential vs commercial, process and stats, reviews, call to action |
| `/services` | Overview of every service, alternating photo layout |
| `/services/interior` | Interior painting |
| `/services/exterior` | Exterior painting |
| `/services/decks-fences` | Deck and fence staining |
| `/services/cabinets` | Cabinet refinishing |
| `/services/commercial` | Commercial painting |
| `/gallery` | Project gallery with category filters and a lightbox |
| `/about` | Company story, stats and promises |
| `/contact` | Free estimate request form plus phone, email and hours |

Every service page includes what's included, highlights, FAQs and its own estimate form with that service preselected.

## Technology

- [TanStack Start](https://tanstack.com/start) with React 19 and file-based routing
- Tailwind CSS v4 (theme tokens in `src/styles.css`)
- **Netlify Forms** for estimate requests (no backend code or database)
- **Netlify Image CDN** to resize and serve photography as WebP
- Custom photography generated for the site with Netlify AI Gateway (stored in `public/img`)
- Google Fonts: Bricolage Grotesque, Figtree and Caveat

## Running locally

```bash
pnpm install
pnpm dev          # Vite on http://localhost:3000
# or, to emulate Netlify features such as the Image CDN:
netlify dev
```

Form submissions are only processed on a deployed Netlify site. Locally the form shows its error state instead of pretending to send.

```bash
pnpm test         # data sanity tests
```

## Making it yours

- **Contact details** (phone, email, hours, service area): `src/data/site.ts`
- **Services** copy, FAQs and photos: `src/data/services.ts`
- **Reviews, stats, gallery projects and wall colors**: `src/data/content.ts`. Reviews and stats are sample copy, so swap in real ones before launch.
- **Photos**: drop files into `public/img` and register them in `src/data/images.ts`

## Custom domain

The site is configured for `https://marino-quality-painting.com` (canonical URL and social metadata). Connect the domain to this Netlify project in the domain settings so it serves from there.

## Estimate notifications

Submissions appear in the Netlify dashboard under the `quote-request` form. Add an email notification there to get new requests in your inbox.
