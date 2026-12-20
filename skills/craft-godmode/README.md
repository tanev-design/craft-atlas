# `craft-godmode` — Universal Auto-Routing Full-Stack & Design Skill

One open-source, context-aware skill built on the **Three-Tier Progressive Disclosure** standard (`agentskills.io`).

Instead of dumping thousands of unrelated rules into your AI agent's context window (causing context rot), `craft-godmode` starts with an ultra-lean 39-line router (`SKILL.md`), detects your workspace stack once, and **loads ONLY the 1 to 3 exact engineering playbooks needed for your simple prompt**.

## Install (Antigravity, Claude Code, Cursor, Codex, Windsurf)

Copy the `skills/craft-godmode/` folder into your runtime's skills directory:
- **Antigravity:** `~/.gemini/config/skills/craft-godmode/`
- **Claude Code:** `~/.claude/skills/craft-godmode/`
- **Cross-Runtime Standard (Codex / Gemini CLI / Copilot CLI):** `~/.agents/skills/craft-godmode/`
- **Skills CLI (once repo is public):** `npx skills add tanev-design/craft-atlas --skill craft-godmode`

## On-Demand Modular Playbooks (`references/`)
1. `01-design-and-ui.md` — 60-30-10 tokens, concentric radii, fluid `clamp()`, Zero-FOUC Dark/Light theme, 390px mobile, WCAG 2.2 AA
2. `02-motion-and-3d.md` — GPU 60fps micro-interactions, Free GSAP Suite (`ScrollTrigger`/`SplitText`/`Flip`/`context`/`matchMedia`), Lenis, Three.js/R3F (Draco, KTX2, `dispose()`)
3. `03-frontend-frameworks.md` — Next.js App Router (RSC, Server Actions, `"use cache"`, PPR, `next/image`, `next/font`, `next/og`), Tailwind v4 `@theme`, Astro Islands, Radix/shadcn
4. `04-backend-and-data.md` — Modular Monolith, Zod boundary validation, Postgres indexing & ACID, N+1 prevention, Redis/Edge caching, queues, idempotent Stripe webhooks, Resend email
5. `05-security-and-auth.md` — AuthN/AuthZ, Argon2/bcrypt, HttpOnly cookies, Supabase RLS `(select auth.uid())`, `getUser()`, OWASP Top 10, CSP/HSTS/X-Frame headers, rate limits
6. `06-seo-aio-geo.md` — Technical SEO, unique metadata, 1200x630 OG, connected JSON-LD `@graph`, Answer-First 40–60w GEO blocks, AI retrieval `robots.txt`, `/llms.txt`
7. `07-debugging-and-perf.md` — 5-step binary-search root-cause debugging, Core Web Vitals (`LCP <= 1.8s`, `INP <= 100ms`, `CLS 0.00`), memory leak & `bfcache` defense
8. `08-testing-and-launch.md` — Playwright E2E/visual checks, GitHub Actions CI/CD, atomic Vercel/Cloudflare deploys, DNS/SSL/SPF/DKIM, `/api/health`, rollback runbook

## Usage
Just prompt naturally — zero slash commands required:
- *"Build a fast architecture studio website with dark mode and SEO"* -> loads `01` + `06`
- *"Add user auth with Supabase RLS and Stripe subscriptions"* -> loads `04` + `05`
- *"Fix my slow LCP and white dark-mode flash"* -> loads `07` + `01`
