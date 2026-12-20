# 08 — Testing, CI/CD, Deployment, DNS & Production Launch Gate

## 1. Lean High-ROI Testing Strategy
- **Unit Tests:** Pure business logic, pricing/tax math, validators, parsers, and edge cases (empty, huge, malformed inputs).
- **Integration Tests:** API routes, Server Actions, database RLS policies, and idempotent webhook handlers against a real test DB.
- **Playwright E2E Smoke & Visual Checks:** Verify critical flows (signup/login, core interactive widgets, Dark/Light persistence across navigation + browser Back button, contact form) plus `1440 / 768 / 390` zero horizontal overflow (`scrollWidth <= innerWidth`), zero console errors, and `@axe-core/playwright` zero critical a11y violations.
- Run visual screenshot diffs strictly inside a deterministic Linux CI container so OS font anti-aliasing never creates false failures.

## 2. Git Hygiene & CI/CD Pipeline
- Make clean atomic commits with Conventional Commit messages (`feat:`, `fix:`, `chore:`). Create a Git checkpoint before major refactors or AI edits.
- Configure a lightweight GitHub Actions workflow on every PR to `main`: `install (frozen lockfile)` -> `lint / typecheck` -> `unit tests` -> `production build` -> `E2E smoke`.
- Use **atomic deployments** (Vercel / Cloudflare Pages / Netlify) with **Preview URLs** for every branch and 1-click instant **Rollback**. Never FTP raw files over live production.

## 3. Production Go-Live & Post-Launch Runbook
1. **DNS & SSL:** Point `A`/`ALIAS`/`CNAME` cleanly, enforce single canonical host (`apex -> www` or `www -> apex` 301), verify valid HTTPS certificate, and verify `SPF`/`DKIM`/`DMARC` TXT records for business/transactional email.
2. **Caching & Compression:** Confirm Brotli (`br`) compression, `Cache-Control: public, max-age=31536000, immutable` on hashed assets, and short revalidation on HTML.
3. **Observability:** Expose `/api/health`, attach free uptime/SSL-expiry alerts, connect error tracking with private source maps (e.g., Sentry), and configure cookieless GDPR-friendly analytics (Plausible / Umami / Cloudflare Web Analytics).
4. **Search Console & Real Phone Test:** Submit `sitemap.xml` to Google Search Console & Bing Webmaster Tools, test social preview cards (`1200x630` OG), and test the live contact/checkout form end-to-end on a real smartphone.
5. **Handover:** Document exact run commands, env var names (never values), deployment triggers, and rollback instructions in `README.md`.
