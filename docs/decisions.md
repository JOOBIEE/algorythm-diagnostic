# Algorythm Labs Diagnostic: Decisions

Last updated: 23 December 2026

## Product
- Free AI-led business diagnostic; diagnostic value first, leads second.
- Delivered as a popup chat (bottom right) on algorythmlabs.co; full report opens as a full page.
- No payments in version 1.

## Constraints
- AI budget: $0. Hosting budget: $0 to start.
- Solo developer working with AI assistance; learning TypeScript and React as we go.
- Market: worldwide eventually, so consent and privacy are built in from the start.
- Only the domain exists today; the landing page is part of this project.

## Stack
- TypeScript everywhere.
- Frontend: React + Vite + Tailwind, static landing page.
- Backend: Hono on Cloudflare Workers.
- Database: Cloudflare D1 with Drizzle.
- Validation: Zod. Email: Resend. Tests: Vitest and Playwright.
- Hosting: Cloudflare (Vercel's free plan is non-commercial only).

## AI providers
- Interview turns: Groq gpt-oss-120b at medium effort first, then Groq qwen3.8-27b.
- Overflow (never for UK, EU or Swiss visitors): Gemini 3.1 Flash Lite, then 3.5 Flash Lite.
- Cloudflare Workers AI: to be tested in Phase 2.
- Report writing model: undecided (Phase 1.9 onward).
- Avoid: gpt-oss-20b, Gemma 4, Gemini 3.8 Flash, any high reasoning effort.
- Provider hidden behind one interface; model names live in configuration.
- When all providers are exhausted: answers stay saved, visitor can resume later.
- Free limits support a pilot of a handful of assessments a day on Groq, tens a day on Gemini Lite. See docs/model-trials.md.

## Design rules
- Code controls coverage, stopping and scoring; AI asks, extracts and explains.
- Scores are four named levels with cited evidence, plus "not enough information". No overall number.
- Priority matrix uses impact, urgency and ease.
- Visitor text is untrusted data. Names and contact details stay out of AI prompts where possible.
- The interview prototype (evals/interview-sim.mjs) is frozen. Lessons are in docs/engine-lessons.md and will be built properly in TypeScript.

## Open items
- Where the domain is registered and managed (affects Cloudflare setup in Phase 2).
- Logo and brand files.
- Privacy notice review by a lawyer before launch.



## Design direction (30 December 2026)
- Typefaces: Familjen Grotesk (headings and body, weights 400 to 700) and IBM Plex Mono (labels, coordinates). Inter is dropped.
- Aldrich is kept for the "Algorythm Labs" wordmark only: single weight, never bold, never in headings or running text.
- Colours: only near-black, warm ivory and antique gold. Other tones come from ink or ivory at reduced opacity. Gold is not used for text on ivory.
- Business site first, diagnostic second. The diagnostic is called "Business Systems Check" on the site.
- The Systems Check is a floating launcher at the bottom right that opens a panel. Its page section describes it and has a button that opens the same panel.
- No animation library to start: CSS, SVG and one IntersectionObserver script. Content is visible without JavaScript, and reduced motion is respected.
- Astro for pages and articles; React only for the Systems Check panel.
- Work, case studies and the proof strip wait for real projects, screenshots, logos and permissions.
- Careers page skipped unless hiring.
- Logo: PNG for now. Ask the designer for the SVG source, otherwise trace the PNG.