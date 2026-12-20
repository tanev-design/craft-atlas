# 07 — Senior Root-Cause Debugging & Core Web Vitals Performance

## 1. The 5-Step Senior Debugging Protocol (Zero Guessing)
1. **Reproduce Reliably:** Trigger the exact bug on demand first (exact URL, viewport, dark/light state, input, or API payload).
2. **Read the Real Signal:** Inspect the full stack trace, DevTools Console, Network tab status/response body, or server logs from the *origin* line—never skim only the last line.
3. **Binary Search Isolation:** Cut the search space in half (comment/bypass a layer, inspect intermediate values, or run `git bisect`) until the exact faulty line is isolated.
4. **Fix the Root Cause:** Never slap `setTimeout`, `!important`, or silent `catch {}` over a symptom. Verify why the invariant broke.
5. **Prevent Regressions:** Re-run syntax/type/build checks and add a focused test or guard for the root cause.

## 2. Core Web Vitals Optimization Targets
- **LCP (`<= 1.8s` target, `<= 2.5s` Google Good):**
  - Never put `loading="lazy"` on the above-the-fold hero image; apply `fetchpriority="high"`, compress to WebP/AVIF (`< 140 KB`), and serve responsive `srcset` widths.
  - Preload ONLY the 2-3 critical WOFF2 font subsets used above the fold; use `font-display: block` (with preloaded small local fonts) or metric-matched fallback overrides so fonts never flash or jump.
  - Eliminate render-blocking scripts (`defer` / `type="module"`) and keep TTFB `< 200ms` via edge caching.
- **CLS (`0.00` target, `<= 0.10` Good):**
  - Set explicit `width` and `height` (or CSS `aspect-ratio`) on EVERY `<img>`, `<video>`, iframe, ad, and skeleton container.
  - Never inject dynamic banners above existing content after paint.
- **INP (`<= 100ms` target, `<= 200ms` Good):**
  - Use event delegation on large lists, `{ passive: true }` on scroll/touch listeners, debounce expensive search renders, and yield long main-thread tasks.
  - Apply `content-visibility: auto` with `contain-intrinsic-size` on heavy off-screen sections.

## 3. Common Sneaky Frontend Bugs Checklist
- **Theme Flash / Back-Button Bug:** Must have synchronous `<head>` theme script + `pageshow` (`bfcache`) listener + `storage` sync.
- **Double-Animating Panels:** Never combine `animation: none !important` in a temporary boot class with CSS `animation:` on default `.is-active` panels—only animate on explicit user tab switch.
- **Memory Leaks:** Always pair `addEventListener`, `setInterval`, `IntersectionObserver`, `gsap.context()`, and Three.js `.dispose()` with teardown cleanup.
