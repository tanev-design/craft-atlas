# 04 — Backend Architecture, Databases, Caching, Queues & Payments

## 1. Architecture & API Design
- Start with a **Modular Monolith** with clear domain boundaries (clean separation of routes, business logic, and data access) before ever considering microservices.
- Validate 100% of external inputs (body, query, headers, env vars) at the system boundary using **Zod** or strict schema validation; return structured HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `429`, `500`) and clear actionable error messages without leaking stack traces.
- Use **Cursor-based pagination** (not slow `OFFSET`) for growing feeds/tables, and enforce sane maximum page limits.

## 2. Relational Databases & Query Performance
- Default to **PostgreSQL** with explicit foreign keys, `NOT NULL` constraints, `UNIQUE` invariants, and B-tree indexes on every foreign key (`user_id`), `slug`, and frequent `WHERE`/`ORDER BY` column.
- Prevent **N+1 queries** using JOINs, batch `IN (...)` fetches, or DataLoader. Run `EXPLAIN ANALYZE` on slow queries.
- Wrap multi-step financial or state mutations inside **ACID transactions**; use optimistic locking (version column) or `SELECT ... FOR UPDATE` where concurrent updates can collide.
- Use **Expand/Contract zero-downtime migrations** (add nullable column -> backfill -> switch reads/writes -> drop old column) and **connection pooling** (PgBouncer / pooled URLs) in serverless runtimes.

## 3. Caching, Background Jobs & Resilience
- Layer caching intentionally: `Browser/CDN` (immutable static assets + short HTML revalidation) -> `Redis / Edge Cache` (hot read-heavy queries with explicit TTL + invalidation on write) -> `Postgres`. Guard hot keys against Cache Stampede.
- Offload slow tasks (emails, AI generation, PDF/video processing, webhooks) to **background queues** (Inngest / BullMQ / SQS / Cloudflare Queues) so HTTP endpoints return fast (`< 200ms`).
- For outbound third-party calls, always set strict **timeouts**, **retries with exponential backoff + jitter** (only on transient 429/5xx errors), and **Circuit Breakers**.

## 4. Stripe Payments, Idempotency & Email Delivery
- Use **Stripe Checkout & Billing Portal** (zero raw card handling). Never unlock paid features from a client success URL; unlock strictly from a server-side webhook handler reading raw `request.text()` and verifying `stripe.webhooks.constructEvent()`.
- Guarantee **Webhook Idempotency**: store every processed `event.id` in a `UNIQUE` `webhook_events` table; return `200 OK` safely on duplicates.
- Send transactional emails via **Resend** (with verified DNS SPF/DKIM/DMARC records) and upload user files directly to **S3 / Cloudflare R2** using short-lived **presigned URLs**.
