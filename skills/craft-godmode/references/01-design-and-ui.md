# 01 — Design Systems, Visual Craft, Responsive UX & Zero-FOUC Themes

## 1. Visual Architecture (Zero Generic AI Slop)
- Ban generic defaults: no purple/indigo blobs, no centered hero over blurry glows, no 3-equal icon boxes, no nested cards inside cards, no hollow buzzwords ("unleash", "elevate", "revolutionary").
- Enforce a disciplined **60-30-10 color hierarchy** via `:root` semantic tokens (`--ground`, `--surface`, `--surface-alt`, `--ink`, `--muted`, `--accent`). Never use pure `#000000` or muddy neutral black drop shadows; tint ambient shadows subtly toward the dark surface hue.
- Lock **strict 4px / 8px spacing scale** (`4, 8, 12, 16, 24, 32, 48, 64px`) and **concentric border radii** (`R_inner = R_outer - padding`, e.g., `24px` outer / `6px` pad / `18px` inner).
- Apply **C.R.A.P.** (strong size Contrast, consistent Repetition, shared Alignment axes, tight Proximity for related items) and `gap: 1px` hairline cell grids for tables, KPIs, and FAQs.

## 2. Typography & Readability
- Max 2 font families. Self-host subsetted `.woff2` fonts, preload critical above-the-fold faces (including monospace if used in hero), and include metric-matched fallbacks (`size-adjust`, `ascent-override`).
- Fluid `clamp(min, rem + vw, max)` type scale (always include a `rem` term so 200% browser zoom works). Apply `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `max-width: 65ch`, `line-height: 1.55-1.65` on body, and `font-variant-numeric: tabular-nums` on every metric/price.

## 3. Zero-FOUC Light & Dark Mode
- Place a tiny **synchronous inline boot `<script>` at the top of `<head>` BEFORE stylesheets** on EVERY HTML page reading `localStorage` (fallback `prefers-color-scheme`), setting `data-theme`, `colorScheme`, and a transition-only lock (`html.no-theme-anim * { transition: none !important; }` — never block keyframe animations!).
- Release `.no-theme-anim` after two `requestAnimationFrame` ticks. Sync state on `pageshow` (`bfcache` Back/Forward restore) and `storage` (cross-tab).
- Replace hardcoded SVG hex fills/strokes with `currentColor` or CSS tokens (`var(--ink)`, `var(--surface)`, `var(--accent)`). Adapt headers AND footers cleanly in both themes.

## 4. Mobile 390px, Edge Cases & WCAG 2.2 AA
- Use `overflow-x: clip` (never `100vw`), `100dvh`, `min-width: 0` on flex/grid children, and `repeat(N, minmax(0, 1fr))`.
- Enforce **Fitts's Law**: `>= 44x44px` touch targets, `>= 16px` input font size (stops iOS zoom), `overscroll-behavior: contain` on scrollable drawers.
- Verify **WCAG 2.2 AA** (`>= 4.5:1` normal text, `>= 3:1` large/UI in BOTH Light and Dark mode), one `<h1>`, skip-to-content link, `2px :focus-visible` outlines, never color-only status badges, and explicit Empty/Loading/Error/404 states.
