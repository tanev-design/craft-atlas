# 05 — Security, Authentication, Supabase RLS & Production Headers

## 1. Authentication & Session Hygiene
- Separate **Authentication** (who are you?) from **Authorization** (are you allowed to touch this exact resource?). Check authorization on EVERY mutation and private read (prevents **IDOR**).
- Hash passwords strictly with **Argon2id** or **bcrypt** with per-user salts (never MD5/SHA1/plaintext). Use `HttpOnly`, `Secure`, `SameSite=Lax` cookies for web sessions; use OAuth 2.0 / OIDC with **PKCE** for social login.
- **Supabase Rule:** Enable **Row Level Security (RLS)** on EVERY public table immediately, revoke broad default grants, index `user_id`, and wrap auth checks as `using ((select auth.uid()) = user_id)`. On the server, always call `supabase.auth.getUser()`—never trust unverified `getSession()`.

## 2. Secrets & OWASP Top 10 Defense
- **Secrets Isolation:** Private keys (`SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, DB URLs, LLM API keys) MUST stay server-only, NEVER prefixed `NEXT_PUBLIC_` / `VITE_`, and NEVER committed to Git (`.env*` in `.gitignore`).
- **SQL Injection:** Always use parameterized queries / typed ORM bindings; never concatenate user input into SQL strings.
- **XSS:** Escape dynamic HTML output cleanly; avoid `innerHTML` / `dangerouslySetInnerHTML` with untrusted strings (sanitize strictly with DOMPurify if rich HTML is unavoidable).
- **SSRF & Uploads:** Validate outbound webhook/image URLs against private IP ranges (`127.0.0.1`, `169.254.169.254`), enforce file size/MIME limits, and store uploads in isolated object storage.
- **Rate Limiting:** Protect login, signup, contact forms, and AI endpoints with IP/user rate limits + invisible honeypot anti-spam on public lead forms.

## 3. Production HTTP Security Headers (Vercel / Cloudflare)
Ship these headers on every live route (`vercel.json` or Cloudflare `_headers`):
- `Content-Security-Policy`: strict allowlist (`default-src 'self'`, explicit trusted origins only, `frame-ancestors 'none'`).
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload` (after verifying HTTPS across apex + www).
- `X-Frame-Options`: `DENY` (or `SAMEORIGIN`).
- `X-Content-Type-Options`: `nosniff`.
- `Referrer-Policy`: `strict-origin-when-cross-origin`.
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=()` (disable unused device APIs).
- Configure CORS strictly to explicit trusted origins—never combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true`.
