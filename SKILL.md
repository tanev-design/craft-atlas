---
name: plinta
description: Use when building, redesigning, styling, animating, debugging, securing, optimizing, testing, or deploying any website, web app, local browser tool, API, database, 3D scene, art/design system, or SEO/AIO/GEO setup from a simple prompt across any stack or experience level.
license: MIT
metadata:
  author: tanev-design
  version: "1.0.0"
  repository: "https://github.com/tanev-design/plinta"
  modes: "build, audit, polish, bolder, quieter, harden, optimize, teach, ship"
---

# Plinta — Universal Auto-Routing Design & Full-Stack Engineering Skill

Plinta is a single-entry, progressive-disclosure engineering & craft skill. Never dump all rules into context. Detect workspace stack + user intent, load **only the 1–3 matching playbooks**, execute cleanly, and verify with deterministic scripts.

## Step 0: Auto-Detect Stack & Route (Zero User Config)

Run the deterministic router when uncertain, or match directly:
```bash
node skills/plinta/scripts/route.mjs "<user prompt>"
```
Inspect workspace root (`package.json`, `next.config.*`, `astro.config.*`, `index.html`, `supabase/`, `Dockerfile`). Never migrate or introduce frameworks the user did not request.

## Step 1: Load ONLY Needed Playbooks (`skills/plinta/references/`)

| If the prompt involves... | Read ONLY this playbook |
| :--- | :--- |
| Art direction, historical style DNA (Bauhaus, Swiss, Brutalist, Wabi-Sabi), composition, imagery | `references/01-art-direction-and-history.md` |
| UI layout, color tokens (OKLCH/60-30-10), typography, concentric radii, zero-FOUC theme, WCAG 2.2 AA, 390px mobile | `references/02-design-systems-and-ui.md` |
| Animation, GSAP, Lenis, CSS scroll-driven motion, Three.js / WebGL / R3F / shaders | `references/03-motion-and-3d.md` |
| Next.js App Router, React, Astro Islands, Tailwind v4, shadcn/Radix | `references/04-frontend-frameworks.md` |
| Backend APIs, REST/GraphQL, Zod validation, Postgres indexing, Redis cache, queues, Stripe webhooks | `references/05-backend-and-databases.md` |
| Auth, sessions, OAuth/OIDC, Supabase RLS, OWASP Top 10, CSP/HSTS headers, secret hygiene | `references/06-security-and-auth.md` |
| SEO, AIO, GEO, Answer-First copy, JSON-LD `@graph`, `robots.txt`, `sitemap.xml`, `/llms.txt` | `references/07-seo-aio-geo.md` |
| Bugs, errors, stack traces, theme flash, hydration mismatch, LCP/INP/CLS speed | `references/08-debugging-and-perf.md` |
| Playwright E2E, unit tests, GitHub Actions CI/CD, Docker, Vercel/Cloudflare zero-downtime deploy | `references/09-testing-and-launch.md` |
| Client-side local-first browser tools (Canvas, Web Crypto, Web Audio, IndexedDB, PWA offline) | `references/10-local-first-web-tools.md` |
| UX copywriting, eliminating AI writing tells, multi-language i18n parity | `references/11-copywriting-and-i18n.md` |
| Explicit steering modes (`build`, `audit`, `polish`, `bolder`, `quieter`, `harden`, `optimize`, `teach`, `ship`) | `references/12-routing-and-modes.md` |

**Hard Token Cap:** Load at most **3** playbooks per turn. For multi-phase builds, finish Phase 1 cleanly before loading Phase 2 playbooks.

## Step 2: Universal Non-Negotiable Guardrails (Always Active)

1. **Zero AI Slop:** No centered hero over a purple gradient blob, no generic 3-equal icon cards, no cards inside cards, no `transition: all`, no em/en dashes (`—`/`–`) in UI copy, no unrequested faces/people in abstract visual art.
2. **Real Truth Only:** Never fabricate metrics, client contacts, prices, or awards. Never commit `.env` or secrets.
3. **Verify Before Done:** Run syntax checks (`node --check` / `tsc --noEmit`) AND run Plinta's zero-dependency static production gate:
```bash
node skills/plinta/scripts/gate.mjs <target-dir>
```
Fix every `FAIL` finding before reporting completion.
