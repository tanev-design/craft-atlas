# 02 — 60fps Motion Choreography, Free GSAP Suite, Lenis & 3D WebGL

## 1. Tactile UI Motion Rules
- Animate **strictly GPU compositor properties** (`transform`, `opacity`, `clip-path`). Ban `transition: all` and animating `width`, `height`, `top`, `left`, or heavy Safari `blur`.
- Use strong ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`) under `240ms` for interactive UI transitions; never use `linear` or sluggish `ease-in` on clicks. Add tactile `:active { transform: scale(0.97) }`.
- Never replay entrance animations on initial load after removing `.no-theme-anim`; trigger tab/panel slide-ins only on user clicks.
- Never hoard `will-change: transform` globally; reserve strictly for 1-2 actively scrubbed layers.
- Always honor `@media (prefers-reduced-motion: reduce)` with all content immediately visible.

## 2. Free GSAP Suite & Lenis Best Practices
- Import and `gsap.registerPlugin(...)` only needed plugins (`ScrollTrigger`, `SplitText`, `Flip`, `ScrollSmoother`, `DrawSVG`, `MorphSVG`).
- **Mandatory Scoping & Cleanup:** Wrap all GSAP setup inside `gsap.context()` (or `@gsap/react` `useGSAP()`) returning `ctx.revert()` so route transitions leave zero orphaned listeners.
- **Responsive Motion:** Gate desktop pinned/scrubbed ScrollTriggers inside `gsap.matchMedia()` for `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`. Never force heavy pinned scroll hijacking on 390px phones.
- **SplitText:** Wait for `document.fonts.ready` before splitting headlines so line breaks match the real webfont. Never nest a `ScrollTrigger` inside a timeline controlled by another scrubbed `ScrollTrigger`. Keep `markers: false` in production.
- **Lenis:** Sync cleanly via `gsap.ticker` when paired with ScrollTrigger; disable under `prefers-reduced-motion`.

## 3. Three.js / React Three Fiber (R3F) & GLSL Mobile Survival
- **Instant LCP Fallback:** Always render a crisp static WebP poster beneath the 3D canvas (`fetchpriority="high"`) for instant LCP and graceful fallback when WebGL is unavailable or reduced-motion is set.
- **Compression:** Ship `.glb` assets under 3 MB using **Draco** geometry compression + **KTX2 / Basis Universal** GPU textures (`gltf-transform`) with locally hosted decoders.
- **GPU & Memory Guardrails:** Cap `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`, use `<Canvas frameloop="demand" />` (or pause RAF via `IntersectionObserver` off-screen), enforce `precision mediump float` + branchless `mix()`/`step()` in GLSL, pre-allocate vectors outside RAF loops (zero GC stutter), and manually `.dispose()` every geometry, material, texture, uniform, and loader worker on unmount.
