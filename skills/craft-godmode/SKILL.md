---
name: craft-godmode
description: Use when building, redesigning, optimizing, debugging, securing, or deploying any website, full-stack web app, API, database, animation, 3D scene, or SEO/AIO/GEO setup from a simple prompt across any skill level
---

# Craft God-Mode Auto-Routing Skill

## Core Architecture (Three-Tier Progressive Disclosure)

Never load unrelated rules into context. On every user request, classify **intent + workspace stack** once and read **only the 1 to 3 matching playbooks** from `references/` before acting.

### Step 1: Silent Context & Stack Detection (First Turn Only)
Check the workspace root once (`package.json`, `next.config.*`, `astro.config.*`, `index.html`, `supabase/`, `Dockerfile`, `vercel.json`) to know the real stack. Never force a framework onto a plain static site, and never rewrite working architecture unasked.

### Step 2: Automatic One-Level Intent Router
Match the user's plain-language prompt to the **minimum required module(s)** below and load ONLY those files:

| User Prompt Signals / Task Context | Read ONLY These Playbooks |
| :--- | :--- |
| New website, landing page, redesign, colors, typography, layout, dark/light theme, mobile 390px, accessibility, UX/CRO | [01-design-and-ui.md](references/01-design-and-ui.md) |
| Animations, scroll effects, GSAP, Lenis, Framer Motion, Three.js, WebGL, shaders, GLB/3D hero, micro-interactions | [02-motion-and-3d.md](references/02-motion-and-3d.md) |
| Next.js App Router, React, Tailwind CSS v4, Astro, shadcn/ui, Radix, hydration errors, SSR/RSC/PPR | [03-frontend-frameworks.md](references/03-frontend-frameworks.md) |
| Backend API, database schema, Postgres/SQL, Redis caching, queues, Stripe billing/webhooks, contact form/email, scaling | [04-backend-and-data.md](references/04-backend-and-data.md) |
| Login/auth, Supabase RLS, permissions, CORS, CSP/HSTS headers, OWASP vulnerabilities, API keys, rate limiting | [05-security-and-auth.md](references/05-security-and-auth.md) |
| Google rankings, SEO, AI Overviews (AIO), ChatGPT/Perplexity citations (GEO), JSON-LD Schema, Open Graph, sitemap, `llms.txt` | [06-seo-aio-geo.md](references/06-seo-aio-geo.md) |
| Bug fixing, crashes, slow page, Core Web Vitals (`LCP`/`INP`/`CLS`), theme flicker, font jump, memory leak, profiling | [07-debugging-and-perf.md](references/07-debugging-and-perf.md) |
| Playwright tests, GitHub Actions CI/CD, Vercel/Cloudflare deploy, DNS/SSL, backups, monitoring, pre-launch checklist | [08-testing-and-launch.md](references/08-testing-and-launch.md) |

**Multi-domain prompts (e.g., "Build a full SaaS with login, Stripe, and great design"):** Load max 3 playbooks for the active phase (Phase 1: `01` + `03`; Phase 2: `04` + `05`; Phase 3: `06` + `08`). Never load all 8 files simultaneously.

### Step 3: Universal Non-Negotiables (Always Active, Zero Extra Reads)
1. **Adapt to User Level Automatically:** If the user is a beginner, explain actions in plain everyday language without jargon walls; if senior, stay terse and technical.
2. **Evidence Before Claims:** Never say "fixed", "verified", or "production-ready" without running real syntax/type/build checks and citing observed output.
3. **Authentic Truth Only:** Never fabricate metrics, testimonials, fake brand contacts, or placeholder lorem ipsum. Never expose `.env` secrets or put private keys in `NEXT_PUBLIC_` / client JS.
4. **Root Cause Over Band-Aids:** Fix the underlying bug cleanly; keep changes scoped, readable, and easy to delete or roll back via Git.
5. **Respect Existing Craft:** Preserve user brand choices, theme parity, and existing working behavior unless explicitly asked to replace them.
