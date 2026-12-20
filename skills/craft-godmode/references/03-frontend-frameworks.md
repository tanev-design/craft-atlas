# 03 — Modern Frontend Frameworks (Next.js App Router, Tailwind v4, Astro, Radix/shadcn)

## 1. Next.js 15/16 App Router Architecture
- **Server-First Default:** Keep `layout.tsx`, `page.tsx`, and data-fetching views as **React Server Components (RSC)** shipping 0 KB client JS. Push `"use client"` down to the smallest interactive leaf components; pass Server Components as `children` into client wrappers.
- **Data Mutations:** Validate every Server Action input with Zod and verify authentication via `getUser()` inside the action—never trust client-submitted IDs or roles.
- **Explicit Caching & Streaming:** Use explicit `"use cache"` directives + `revalidateTag()` for CMS/content queries. Wrap dynamic user/cart panels in `<Suspense fallback={<HeightMatchedSkeleton />}>` for instant static shell streaming (PPR).
- **Assets & SEO Built-Ins:** Use `next/image` with exact `sizes` and `priority` on the single LCP hero image; use `next/font` for zero-CLS local font self-hosting; set `metadataBase` in root layout, implement `generateMetadata()` on dynamic `[slug]` routes, and use `next/og` (Flexbox-only Satori) for dynamic `1200x630` social cards.
- **Resilience:** Always ship styled `not-found.tsx` and `error.tsx` boundaries. Prevent hydration mismatches by putting `suppressHydrationWarning` on `<html>` for theme attributes and keeping browser-only reads (`window`, `Date.now()`) inside `useEffect`.

## 2. Tailwind CSS v4 (CSS-First Configuration)
- Configure themes inside CSS (`@import "tailwindcss";` + `@theme { --color-primary: ...; }`) instead of legacy `tailwind.config.js`.
- Map semantic light/dark CSS variables (OKLCH with HEX fallback if needed) into `@theme` so utilities and custom CSS share one single source of truth.
- Use `@layer` cleanly if mixing third-party CSS with utility layers.

## 3. Astro Islands & Headless UI Primitives
- For content-heavy marketing, editorial, or documentation sites, prefer **Astro** (0 KB JS by default) with `client:visible` or `client:idle` hydration strictly on interactive calculators, search, or 3D widgets.
- In React apps, build complex interactive controls (Dialogs, Dropdowns, Popovers, Comboboxes, Tabs) on accessible headless primitives (**Radix UI** / **Base UI** / **shadcn/ui**), and immediately retokenize them to the project's bespoke design tokens.
- Prefer native modern HTML/CSS (`popover`, `<dialog>`, CSS `:has()`, `@container`, Subgrid, `interpolate-size: allow-keywords`) before adding npm packages.
