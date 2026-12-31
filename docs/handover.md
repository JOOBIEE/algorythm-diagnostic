# Handover (30 December 2026)

## Where we are
Phase 1 (decisions, rubric, prototypes) and Phase 2 (environment, deployment, database) are done.
Phase 3 (website) is in progress: Astro foundation, fonts, tokens, header, button and a hero draft are built and deployed.
Next: finish the visual foundation (SystemGrid, Reveal, DrawLine), then the animated hero symbol, services, process and remaining sections. Design direction is in docs/decisions.md.

## Run and deploy
- Pages: `npm run dev` (http://localhost:4321)
- API: `npm run dev:api` in a second terminal (http://localhost:8787, proxied at /api)
- Check and build: `npm run build` (astro check, worker type check, astro build into dist)
- Deploy: `npm run deploy` (builds, then wrangler deploy)
- Types for bindings: `npx wrangler types` after changing wrangler.jsonc
- Migrations: `npx wrangler d1 migrations apply algorythm-diagnostic --local` and `--remote`
- Live site: https://algorythm-diagnostic.phub-ink.workers.dev

## Structure
- src/pages Astro pages (index, 404)
- src/layouts BaseLayout (fonts, meta tags)
- src/components Button, TechnicalLabel, SiteHeader (Astro) and ApiStatus (React, currently unused)
- src/styles/global.css colour tokens, type roles, motion tokens
- worker/index.ts Hono API (all routes start with /api/)
- migrations/ SQL files, applied in order
- wrangler.jsonc Cloudflare config (assets from dist, API first for /api/*, D1 binding DB)
- docs/ decisions, rubric, engine lessons, model trials
- evals/ throwaway prototypes and personas (output ignored by Git)

## Versions and tooling notes
- Astro 7, Tailwind 4 via @tailwindcss/vite, React only for islands, Node 24.
- Cloudflare's Vite plugin is no longer used. Wrangler deploys the static dist folder.
- Cloudflare's new cf CLI exists; we stay on Wrangler for now.

## Known issues and leftovers
- /api/db-check and the setup_check table are temporary; remove when real tables exist.
- Domain algorythmlabs.co (Namecheap) is not connected yet; nameservers need to move to Cloudflare.
- Favicon is still the Vite default; replace with a brand favicon (needs a light-on-dark version of the mark).
- Logo is PNG only; SVG source needed for the hero animation.
- Worker is still named algorythm-diagnostic; consider a company-level name when the domain is connected.
- Wrangler on Windows prints a harmless "Assertion failed ... UV_HANDLE_CLOSING" on exit.
- Cloudflare free limits are per account and shared with the other app.