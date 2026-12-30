# Handover (29 December 2026)

## Where we are
Phase 1 (decisions, rubric, prototypes) and Phase 2 (environment, deployment, database) are done.
Next: Phase 3, design system and landing page.

## Run and deploy
- Develop: `npm run dev` (http://localhost:5173)
- Type-check and build: `npm run build`
- Deploy: `npm run build` then `npx wrangler deploy` (always build first)
- Types for bindings: `npx wrangler types` after changing wrangler.jsonc
- Migrations: `npx wrangler d1 migrations apply algorythm-diagnostic --local` and `--remote`
- Live site: https://algorythm-diagnostic.phub-ink.workers.dev

## Structure
- src/ React app (components/, sections/, dev/)
- worker/index.ts Hono API (all routes start with /api/)
- migrations/ SQL files, applied in order
- wrangler.jsonc Cloudflare config (binding DB = D1 database)
- docs/ decisions, rubric, engine lessons, model trials
- evals/ throwaway prototypes and personas (output ignored by Git)

## Versions to know
- @cloudflare/vite-plugin is pinned to 1.x (2.x needs the new cf CLI and cloudflare.config.ts). Migrate later with `cf migrate`.
- Vite 8, Node 24.

## Known issues and leftovers
- /api/db-check and the setup_check table are temporary; remove when real tables exist.
- Domain algorythmlabs.co (Namecheap) is not connected yet.
- No logo file yet; the header uses a text wordmark.
- Wrangler on Windows prints a harmless "Assertion failed ... UV_HANDLE_CLOSING" on exit.
- Cloudflare free limits are per account and shared with the other app.