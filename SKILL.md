---
name: plinta
description: Use when building, redesigning, styling, animating, debugging, securing, optimizing, testing, or deploying any website, web app, local browser tool, API, database, 3D scene, art/design system, or SEO/AIO/GEO setup from a simple prompt across any stack or experience level.
license: MIT
metadata:
  author: tanev-design
  version: "1.2.0"
  repository: "https://github.com/tanev-design/plinta"
  modes: "build, audit, polish, bolder, quieter, harden, optimize, teach, ship"
---

# Plinta: Auto-Routing Craft Skill & MCP Ground-Truth Loop

Plinta is a progressive-disclosure, anti-slop, motion-first engineering skill. Never dump all rules into context. Follow the loop: **Route -> Build -> Verify via `plinta-mcp`**.

## Step 1: Route (Load Only 1-3 Playbooks)

Call `plinta_route` (via `plinta-mcp`) or run `node skills/plinta/scripts/route.mjs "<user prompt>"`. Inspect workspace root (`package.json`, `index.html`, `Dockerfile`). Never introduce frameworks the user did not request.

| If the prompt involves... | Read ONLY this playbook (`skills/plinta/`) |
| :--- | :--- |
| Art direction, design history (Bauhaus, Swiss, Brutalist, Wabi-Sabi), composition | `references/01-art-direction-and-history.md` |
| UI layout, OKLCH 60-30-10 tokens, concentric radii, zero-FOUC theme, WCAG AA, 390px | `references/02-design-systems-and-ui.md` |
| 60fps animation, GSAP, Lenis, CSS scroll motion, Three.js / WebGL / R3F / shaders | `references/03-motion-and-3d.md` |
| Next.js App Router, React, Astro Islands, Tailwind v4, shadcn/Radix | `references/04-frontend-frameworks.md` |
| Backend APIs, REST/GraphQL, Zod, Postgres indexing, Redis, queues, Stripe webhooks | `references/05-backend-and-databases.md` |
| Auth, OAuth/OIDC, Supabase RLS, OWASP Top 10, CSP/HSTS headers, secret hygiene | `references/06-security-and-auth.md` |
| SEO, AIO, GEO, Answer-First copy, JSON-LD `@graph`, `robots.txt`, `sitemap.xml`, `/llms.txt` | `references/07-seo-aio-geo.md` |
| Bugs, stack traces, FOUC flash, hydration mismatch, LCP/INP/CLS performance | `references/08-debugging-and-perf.md` |
| Playwright E2E, unit tests, GitHub Actions CI/CD, Docker, zero-downtime deploy | `references/09-testing-and-launch.md` |
| Browser-local tools (Canvas, Web Crypto, Web Audio, IndexedDB, offline PWA) | `references/10-local-first-web-tools.md` |
| UX copywriting, eliminating AI writing tells, multi-language i18n parity | `references/11-copywriting-and-i18n.md` |
| Explicit steering modes (`build`, `audit`, `polish`, `bolder`, `quieter`, `harden`, `optimize`, `teach`, `ship`) | `references/12-routing-and-modes.md` |
| Motion-first editorial craft, kinetic hero type, scroll choreography, anti-slop guardrails | `references/13-motion-editorial-anti-slop.md` |

**Hard Token Cap:** Load at most **3** playbooks per turn. Finish Phase 1 before loading Phase 2 playbooks.

## Step 2: Build With Anti-Slop & Motion-First Guardrails

1. **Zero AI Slop:** No centered purple-blob heroes, no 3-equal icon boxes, no cards inside cards, no `transition: all`, no `100vw`, no em/en dashes in UI copy, no unrequested faces.
2. **Single-Clock GPU Motion:** Animate only `transform`, `opacity`, and `clip-path` under `240ms` ease-out for UI interactions; honor `prefers-reduced-motion` in CSS and JS.
3. **Real Truth Only:** Never fabricate metrics, client contacts, prices, or awards. Never commit `.env` or secrets.

## Step 3: Verify Ground Truth Before Done

Never report "looks great" from code inspection alone. Run both checks and fix every `FAIL`:
1. **Static Gate:** Call `plinta_gate` (via `plinta-mcp`) or run `node skills/plinta/scripts/gate.mjs <target-dir>`.
2. **Live Browser Proof:** Call `plinta_verify_page` (Playwright `1440px` + `390px` + `axe-core` + anti-slop checks) on every modified URL and inspect the screenshots.
