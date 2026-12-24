# Plinta

Universal progressive-disclosure design and full-stack engineering skill for AI coding agents. Plinta detects your workspace stack and prompt intent, loads ONLY the 1-3 playbooks needed (saving 75-92% context tokens), enforces a strict craft/security floor, and verifies output with zero-dependency Node scripts.

## 1-Command Install

```bash
# Universal agent skill CLI (recommended)
npx skills add tanev-design/plinta

# macOS / Linux local installer
./install.sh
```

```powershell
# Windows PowerShell local installer
.\install.ps1
```

## 13 Auto-Routed Playbooks (`references/`)

1. `01-art-direction-and-history.md` : Grounded historical aesthetics (Bauhaus, Swiss, Ma/Wabi-Sabi, Brutalism, Art Deco, Rams, Editorial), composition, imagery guardrails.
2. `02-design-systems-and-ui.md` : OKLCH 60-30-10 tokens, concentric radii, fluid `clamp()` type, zero-FOUC `<head>` theme boot + bfcache/tab sync, WCAG 2.2 AA, `390px`/`320px` mobile.
3. `03-motion-and-3d.md` : Single-clock GPU animations (`transform`/`opacity`/`clip-path`), `< 240ms` ease-out, GSAP + Lenis teardown, Three.js/R3F Draco+KTX2 + disposal, reduced motion.
4. `04-frontend-frameworks.md` : Next.js App Router (RSC, `'use cache'`, PPR, `next/image`, `next/font`), Tailwind CSS v4 `@theme`, Astro Islands, Radix/shadcn, hydration safety.
5. `05-backend-and-databases.md` : REST/GraphQL contracts, Zod validation, Postgres 3NF + FK B-tree indexes, zero N+1, cursor pagination, Redis cache, queues, idempotent Stripe webhooks.
6. `06-security-and-auth.md` : AuthN vs AuthZ, hardened cookies, OAuth 2.0 PKCE/OIDC, Postgres RLS `(select auth.uid())`, OWASP Top 10, CSP/HSTS headers, rate limits, secret hygiene.
7. `07-seo-aio-geo.md` : Unique metadata, `1200x630` OG cards, single Schema.org JSON-LD `@graph`, 40-60 word Answer-First H2 summaries, semantic tables, `robots.txt`, `sitemap.xml`, `/llms.txt`.
8. `08-debugging-and-perf.md` : 5-step binary-search debugging loop plus Core Web Vitals (`LCP <= 1.8s`, `INP <= 200ms`, `CLS = 0.00`).
9. `09-testing-and-launch.md` : Test pyramid, Playwright E2E (`1440px`/`390px`) + axe a11y, GitHub Actions CI, Preview URLs, atomic Edge deploy, `/api/health`, JSON logs, 1-click rollback.
10. `10-local-first-web-tools.md` : 100%-browser-local studios (Canvas, Web Crypto AES-256-GCM, Web Audio, IndexedDB/localStorage, URL-hash presets, cross-tool piping, offline PWA).
11. `11-copywriting-and-i18n.md` : Plain human prose (zero AI tells or em/en dashes), verb+object microcopy, 3-part errors, i18n key parity, RTL logical CSS, `35%` expansion headroom.
12. `12-routing-and-modes.md` : Steering mode contracts and 3-playbook token-cap rules.
13. `13-motion-editorial-anti-slop.md` : Motion-first editorial craft, single-clock GPU motion, kinetic hero typography, scroll choreography, anti-slop guardrails, `prefers-reduced-motion`, and live browser verification via `plinta-mcp`.

## Ground-Truth Verification Loop (`plinta-mcp`)

Pair the Plinta skill with `plinta-mcp` (`verify`, `llm`, `craft`, optional `bg` modules) so agents never guess from source code:
- **Route:** `plinta_route` (or `node scripts/route.mjs`) loads 1-3 playbooks.
- **Static Gate:** `plinta_gate` (or `node scripts/gate.mjs`) catches syntax, FOUC order, CSS bugs, and secrets in `< 200ms`.
- **Live Browser Proof:** `plinta_verify_page` runs Playwright at `1440x900` & `390x844` with `axe-core` contrast/a11y and anti-slop checks.

## 9 Steering Modes

Invoke any mode explicitly in your prompt (e.g. `audit`, `polish`, `ship`):
`build` | `audit` | `polish` | `bolder` | `quieter` | `harden` | `optimize` | `teach` | `ship`

## Zero-Dependency Verification Scripts (`scripts/`)

```bash
# 1. Deterministic router: detect workspace stack and pick 1-3 playbooks
node scripts/route.mjs "build a kinetic editorial hero with anti-slop guardrails" .

# 2. Static production gate (< 200ms): FOUC order, CSS braces, JS syntax, secrets, a11y
node scripts/gate.mjs ./src

# 3. Skill health doctor: verify all 18 files and SKILL.md frontmatter
node scripts/doctor.mjs
```
