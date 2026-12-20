# DESIGN.md — Craft Atlas (BG / EN Visual Encyclopedia & Roadmap)

## Phase 0: Brief
- **Subject:** Bilingual (Bulgarian + English) interactive visual handbook, terminology encyclopedia, live visual laboratories, and step-by-step curriculum covering Graphic Design, Web Design, UI/UX, and SEO / AIO / GEO / CEO (SXO & CRO).
- **Audience:** Practicing or aspiring Bulgarian-speaking web & graphic designer leveling up to senior agency craft without paying thousands for gated courses.
- **Job of the site:** Teach 110+ essential industry terms visually and interactively, clarify modern search acronyms (SEO, AIO, GEO, CEO/SXO/CRO), provide hands-on visual labs, and guide study step by step with persisted progress.
- **Languages:** Bulgarian (primary) and English (parallel bilingual side-by-side by default, switchable to BG-only or EN-only).
- **Constraints:** Zero external build dependencies required to open/run; static production-ready HTML/CSS/JS; crisp Cyrillic + Latin typography; WCAG AA+ contrast; full reduced-motion support; mobile-first 390px composition.

## Phase 1: Concept Exploration (3 Territories)
1. **Living Swiss Specimen & Inspector** *(Material + Tool territory)* — Archival drafting-paper ground with live X-Ray Grid toggle exposing the real 12-column grid, fluid spacing, and 5 hands-on interactive laboratories. Anchor: the site itself demonstrates every rule it teaches. Scores: Originality 4, Fit 5, Feasibility 5, Portability 2 (lowest = best).
2. **Darkroom Optical Loupe** *(Tool territory)* — Obsidian inspection table with glass lens magnification. Scores: Originality 4, Fit 3, Feasibility 4, Portability 3 (too dark for long bilingual study reading).
3. **Interactive Studio Wall** *(Space territory)* — Horizontal pinned canvas of posters. Scores: Originality 3, Fit 2, Feasibility 3, Portability 4 (hurts fast search and phone study).

### Selected Concept Card
```
Idea:        A bilingual Swiss visual manual that doubles as a live design inspector, teaching graphic, web, UI/UX, and SEO/AIO/GEO/CEO craft through interactive laboratories.
Metaphor:    A Swiss typographic specimen manual fused with a live browser inspector.
Signature:   Live X-Ray Grid overlay across the real page + 5 interactive visual laboratories (Typography Anatomy, CSS Box Model & Grid, Color & WCAG Contrast, Gestalt & UX Laws, Search SEO->AIO->GEO->CEO Pipeline & CWV).
Emotion:     Opening a reference monograph built by a master studio that responds immediately under your hand.
Motion verb: Snap like a drafting caliper (cubic-bezier(0.16, 1, 0.3, 1), crisp deceleration, zero bounce).
Screenshot:  The hero specimen frame showing oversized Cyrillic/Latin display typography alongside an interactive optical caliper & live discipline telemetry grid.
```

## Phase 2: Art Direction System
### Palette (Strict 6-role system — cool archival paper, NOT warm cream)
- `--ground`: `#F4F5F7` (cool archival drafting sheet)
- `--surface`: `#FFFFFF` (specimen card & lab canvas)
- `--surface-alt`: `#EAECEF` (subtle technical inset well)
- `--ink`: `#0E1116` (carbon printing ink — 17.5:1 on ground)
- `--muted`: `#475060` (drafting slate — 7.2:1 AA+ on ground & surface)
- `--line`: `#CFD5E0` (architectural hairline)
- `--accent`: `#1443D8` (International Cobalt — 7.3:1 contrast with white ink)
- `--accent-hover`: `#0E33AC` (deepened cobalt press state)
- `--accent-soft`: `#E7EDFD` (tinted highlight surface for active controls)
- `--signal-ok`: `#0F7A47` (WCAG pass / CWV Good — 5.3:1 with white)
- `--signal-warn`: `#A65C00` (CWV Needs Improvement — 5.1:1 with white)
- `--signal-bad`: `#C82829` (WCAG fail / CWV Poor — 5.6:1 with white)
- `--curtain`: `#0E1116` (page navigation transition veil)

### Typography (Full Bulgarian Cyrillic + Latin)
- **Display:** `Unbounded` (500, 700) via Google Fonts — architectural geometric voice for `h1` and hero specimen; tight tracking `-0.03em`, leading `1.0` to `1.08`, max `clamp(2.25rem, 5.2vw, 4.75rem)`.
- **Body & Headings:** `Golos Text` (400, 500, 600, 700) via Google Fonts — Paratype neo-grotesk engineered for native Cyrillic + Latin balance; body `16px–17px`, line-height `1.58`, measure `65–72ch`.
- **Technical / Data / Code:** `JetBrains Mono` (400, 500) — reserved strictly for numeric readouts, CSS values, hex codes, ratios, coordinates, and JSON-LD snippets (`font-variant-numeric: tabular-nums`).

### Grid, Rhythm & Shape
- **Grid:** 12 columns on desktop (`>= 1024px`), 8 columns on tablet (`768px–1023px`), 4 columns on mobile (`< 768px`); max-width `1320px`; gutter `24px` desktop / `16px` mobile; side padding `clamp(16px, 4vw, 48px)`.
- **Radius family:** Sharp architectural `4px` (`--radius-sm: 2px`, `--radius-md: 4px`, `--radius-pill: 999px` strictly for compact segmented toggles). Zero generic 16–24px SaaS blob cards.
- **Section rhythm (varied layout families):**
  1. **Hero:** Asymmetric 8/4 split — oversized bilingual display specimen left + interactive live Optical Specimen Dial & quick chapter jump right.
  2. **Discipline Overview Strip:** Architectural 4-column index ledger with hairline dividers (not identical icon cards) summarizing Graphic, Web, UI/UX, and Search/AI.
  3. **Interactive Visual Laboratories:** Full-bleed sticky-tab workbench stage with live split controls + SVG/DOM diagrams (5 switchable interactive labs).
  4. **Acronym Matrix (SEO vs AIO vs GEO vs CEO/SXO/CRO):** Comparative architectural data table + side-by-side workflow diagram.
  5. **Bilingual Encyclopedia (110+ Terms):** Filterable sticky toolbar (discipline pills, search input, mastery progress bar) + structured two-column dictionary ledger (never nested cards).
  6. **Roadmap Handoff Band & Colophon Footer:** High-contrast inverted carbon band leading to `roadmap.html` + clean typographic footer.

### Motion Language & Idle State
- Single clock via `requestAnimationFrame` gated to IntersectionObserver + `prefers-reduced-motion: reduce`.
- Hero optical caliper crosshair & coordinate readout gently breathe at rest (`idleMotion: true`, pauses off-screen and stops completely under reduced motion).
- Primary interactive buttons use **caliper fill flood + inner label shift** (`transform` / `clip-path`, never color-only swap).
- Primary navigation links use **drawn architectural baseline rule (`scaleX`) + subtle vertical text slip**.
- Page transitions between `index.html` and `roadmap.html` use a crisp `320ms` carbon curtain wipe (`transform: scaleY`).

### Genericness Test Adjustments
- **Caught & Removed:** Warm cream background -> replaced with cool drafting sheet `#F4F5F7`. Eyebrows above headings -> banned completely; headings carry their own authority. Generic 3-column feature cards -> replaced with an architectural hairline ledger and an interactive multi-lab workbench. Em/en dashes -> banned in all visible copy.
