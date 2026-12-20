/* ==========================================================================
   CRAFT ATLAS — 24 PRODUCTION-READY STEP-BY-STEP AI WEBSITE PROMPTS
   Focused strictly on building mesmerizing websites, full optimization,
   accessibility, SEO/AIO/GEO, and production-ready shipping.
   Supports live variable interpolation: [PROJECT], [NICHE], [AUDIENCE], [MOOD]
   ========================================================================== */

window.CRAFT_PROMPTS = [
  /* ===================== 01. MESMERIZING ARCHITECTURE & VISUALS ===================== */
  {
    id: "p01",
    cat: "build",
    catLabelBg: "01. Архитектура и визия",
    catLabelEn: "01. Mesmerizing Build",
    titleBg: "Цялостен уебсайт от нулата (ниво световно студио)",
    titleEn: "Step-by-Step Flagship Website Build (Award-Caliber)",
    whyBg: "Ясна 5-стъпкова спецификация, която кара AI да изгради цялостен, уникален и завършен сайт без шаблонни клишета.",
    whyEn: "A clear 5-step blueprint that guides any AI coding agent from blank folder to a cohesive, gallery-grade website with zero generic template clutter.",
    prompt: "Build a complete, production-ready website for [PROJECT] in the [NICHE] space targeting [AUDIENCE], with a [MOOD] visual direction.\n\nFollow these exact steps in order:\nStep 1 (Design System Tokens): Create tokens.css first with a disciplined 60-30-10 color system (warm or deep refined canvas, elevated cards, 1 crisp accent), concentric border radii (inner = outer - padding), fluid clamp() type scale, and matching Light + Dark theme variables.\nStep 2 (Hero Above the Fold): Craft an unforgettable opening screen with 1 balanced display headline (-0.035em tracking, line-height 1.04), a crisp 2-line value statement, maximum 2 actions (1 primary CTA + 1 quiet secondary), and 1 dominant framed visual preview.\nStep 3 (Visual Rhythm & Proof): Build 3 alternating content bands using card-in-card framing, 1px hairline grids, real scannable metrics (tabular-nums), and 1 interactive live demo block visitors can click immediately.\nStep 4 (Responsive 390px + Motion): Make every grid collapse cleanly at 1024px, 768px, and 390px with zero horizontal overflow, 44x44px touch targets, and GPU-only ease-out micro-interactions (<= 240ms).\nStep 5 (Production Polish): Ban all generic AI cliches (no purple blobs, no 3-equal icon cards, no em-dashes in UI labels, no placeholder lorem ipsum). Verify clean semantic HTML5 and zero console errors."
  },
  {
    id: "p02",
    cat: "build",
    catLabelBg: "01. Архитектура и визия",
    catLabelEn: "01. Mesmerizing Build",
    titleBg: "Атмосферен Hero с дълбочина, светлина и жив преглед",
    titleEn: "Atmospheric Hero Section with Framed Live Preview",
    whyBg: "Първите 3 секунди решават дали посетителят остава. Изгражда хипнотизиращ Hero с фина текстура, чист фокус и интерактивен преглед.",
    whyEn: "Engineers an unforgettable first screen combining a subtle textured horizon gradient, monumental balanced typography, floating glass nav, and an interactive preview frame.",
    prompt: "Redesign the Hero section of [PROJECT] ([NICHE]) to feel unmistakable and magnetic within 3 seconds:\n\nStep 1 (Floating Capsule Navigation): Build a centered 54px floating header (max-width 960px, border-radius 16px, backdrop-filter blur) that adapts cleanly from dark hero contrast to frosted surface contrast on scroll.\nStep 2 (Atmospheric Backdrop): Layer a rich multi-stop directional gradient matching a [MOOD] palette with an ultra-light inline SVG feTurbulence grain overlay (opacity 0.16, pointer-events: none) so there is zero color banding.\nStep 3 (Typographic Authority): Set one H1 at clamp(2.5rem, 5.8vw, 4.75rem), weight 600, tracking -0.04em, text-wrap: balance, followed by a concise 2-line lede tailored to [AUDIENCE].\nStep 4 (Interactive Hero Showcase): Place a 26px frosted preview frame overlapping the bottom horizon of the hero with 3-4 clickable tabs so visitors immediately interact with the product/work before scrolling.\nStep 5 (Performance Lock): Preload critical hero fonts/image with fetchpriority=\"high\" and explicit width/height so LCP stays under 1.8s and CLS equals 0.00."
  },
  {
    id: "p03",
    cat: "build",
    catLabelBg: "01. Архитектура и визия",
    catLabelEn: "01. Mesmerizing Build",
    titleBg: "Премиум Light & Dark тема без грам примигване (Zero-FOUC)",
    titleEn: "Zero-Bug Light & Dark Theme Architecture (No Flash on Page Switch)",
    whyBg: "Елиминира завинаги бялото/черното примигване при смяна на страници, Back бутон и тъмни SVG графики.",
    whyEn: "Eliminates theme flickering across multi-page navigation, browser Back/Forward cache (bfcache), and mismatched SVG diagrams permanently.",
    prompt: "Implement a rock-solid, zero-flicker Light & Dark theme system across every page of [PROJECT]:\n\nStep 1 (Synchronous Head Boot Script): Place a tiny inline <script> as the FIRST element in <head> BEFORE any stylesheet on EVERY HTML page. Read localStorage theme (fallback prefers-color-scheme), set data-theme and color-scheme on <html>, and add class 'no-theme-anim' to disable transitions during initial paint.\nStep 2 (Smooth Release & bfcache Sync): Remove 'no-theme-anim' after two requestAnimationFrame ticks. Bind both window 'pageshow' and 'storage' listeners so Back/Forward navigation and multiple tabs stay 100% synced.\nStep 3 (True Dark Surface Elevation): Never use pure #000000 or harsh #FFFFFF. Define 3 distinct elevated dark surfaces (canvas, card, recessed) separated by subtle 1px translucent hairline rings.\nStep 4 (SVG & Control Parity): Replace every hardcoded hex fill/stroke inside inline SVGs with CSS variables (var(--ink), var(--surface), var(--accent)) so diagrams look sharp in both modes.\nStep 5 (Contrast Verification): Guarantee every text/surface pair clears WCAG 2.2 AA (>= 4.5:1) in BOTH light and dark themes."
  },
  {
    id: "p04",
    cat: "build",
    catLabelBg: "01. Архитектура и визия",
    catLabelEn: "01. Mesmerizing Build",
    titleBg: "Монументален тъмен Footer със светлинен акцент",
    titleEn: "Signature Monumental Footer with Atmospheric Glow",
    whyBg: "Превръща долната част на сайта от скучен списък линкове в запомнящ се бранд финал, който вдига доверието.",
    whyEn: "Turns the bottom of your site into an iconic editorial closing band with clear navigation, conversion prompt, and a full-width brand wordmark.",
    prompt: "Design a memorable closing footer for [PROJECT] ([NICHE]):\n\nStep 1 (High-Contrast Dark Anchor): Anchor the footer on a deep refined dark canvas (#140A05 or #0C0E12) with generous top padding (72px) and crisp 1px horizontal dividers.\nStep 2 (Action + Clean Columns): Left side features a clear final headline, 1-sentence invitation for [AUDIENCE], and a clean primary action or copyable quick-start block. Right side organizes links into 2-3 balanced columns (max 5 links each).\nStep 3 (Legal & Trust Row): Include clean copyright, license/privacy links, real contact details, and zero fake social links.\nStep 4 (Monumental Wordmark Finale): Place a full-width, tightly tracked display wordmark of [PROJECT] along the bottom edge, gently backlit by a subtle radial ambient glow (pure CSS, zero heavy video).\nStep 5 (Accessibility): Ensure footer link contrast exceeds 7:1, tap targets are >= 44px on mobile, and reduced-motion disables ambient pulse."
  },

  /* ===================== 02. INTERACTIVE CRAFT & MOTION POLISH ===================== */
  {
    id: "p05",
    cat: "craft",
    catLabelBg: "02. Интерактивност и Motion",
    catLabelEn: "02. Interactive & Motion",
    titleBg: "Карти-в-карта с интерактивни визуализации (без скучен текст)",
    titleEn: "Alternating Card-in-Card Story Sections with Interactive Visuals",
    whyBg: "Заменя дългите стени от текст с визуални истории, в които посетителят кликва и вижда стойността за 3 секунди.",
    whyEn: "Replaces boring text blocks with alternating 50/50 split cards housing interactive mini-UIs, live toggles, and concentric hardware-grade framing.",
    prompt: "Create 3 alternating 50/50 feature story cards for [PROJECT] targeting [AUDIENCE]:\n\nStep 1 (Concentric Card-in-Card Framing): Outer card uses border-radius: 24px with 6px padding and subtle 1px hairline ring + warm soft drop shadow; inner visual stage uses border-radius: 18px (strict concentric math: outer - padding).\nStep 2 (Precision Artwork Backdrop): Frame each interactive mini-UI over a rich atmospheric backdrop with subtle radial rings and tiny 1px corner crosshairs.\nStep 3 (Real Interactive Visuals, Zero Static Filler): Card 1 includes an interactive Before/After toggle; Card 2 displays live scannable metrics + crisp bar chart (tabular-nums); Card 3 shows a clean 390px mobile frame preview.\nStep 4 (Crisp Copy): Maximum 1 short H3 heading (4-6 words) + 2 clear sentences per card explaining the concrete benefit for [NICHE].\nStep 5 (Mobile Stack): Collapse cleanly to 1 column under 860px with visual first and text cleanly spaced below."
  },
  {
    id: "p06",
    cat: "craft",
    catLabelBg: "02. Интерактивност и Motion",
    catLabelEn: "02. Interactive & Motion",
    titleBg: "Прецизна 60fps микро-анимация и скрол хореография",
    titleEn: "Tactile 60fps Micro-Interactions & GPU Scroll Choreography",
    whyBg: "Придава физическо усещане на всеки бутон, таб и секция без да забавя телефона или да дразни потребителя.",
    whyEn: "Adds hardware-like responsiveness to buttons, tabs, popovers, and scroll reveals strictly on GPU layers with full reduced-motion safety.",
    prompt: "Upgrade the motion and tactile feel across [PROJECT] without adding heavy animation libraries:\n\nStep 1 (Unified Easing Tokens): Define --ease-out: cubic-bezier(0.23, 1, 0.32, 1) and keep all UI state transitions between 120ms and 240ms. Never use linear or sluggish ease-in on user clicks.\nStep 2 (Tactile Press & Hover): Add :active { transform: scale(0.97) } on every interactive button/chip, smooth +3px icon arrow slide on CTA hover, and subtle border elevation on cards.\nStep 3 (GPU-Only Enforcement): Audit all CSS transitions and delete every 'transition: all' or animated width/height/top/left. Animate strictly transform, opacity, clip-path, or color.\nStep 4 (Restrained Scroll Reveals): Use IntersectionObserver (or CSS animation-timeline: view() behind @supports) for subtle 12px upward settle on key bands only—never hide the hero above the fold.\nStep 5 (Reduced Motion Guarantee): Inside @media (prefers-reduced-motion: reduce), make every element immediately visible with 0.01ms transitions."
  },
  {
    id: "p07",
    cat: "craft",
    catLabelBg: "02. Интерактивност и Motion",
    catLabelEn: "02. Interactive & Motion",
    titleBg: "Сравнение Преди / След с визуален разклонител",
    titleEn: "Interactive Before vs. After Proof Comparison Module",
    whyBg: "Най-бързият начин да убедиш клиента в стойността: покажи разликата директно очи в очи.",
    whyEn: "Builds a crystal-clear visual comparison block (branching from 1 prompt or problem into Amateur vs. Polished output) that convinces buyers instantly.",
    prompt: "Build an interactive Before vs. After comparison showcase for [PROJECT] ([NICHE]):\n\nStep 1 (Shared Context Card): Start with a clean centered context card (max-width 720px) stating the exact starting challenge faced by [AUDIENCE].\nStep 2 (Visual Branch Connector): Draw a crisp 1px CSS connector tree branching down into two side-by-side framed previews: muted 'Before / Standard' on the left vs. high-contrast elevated 'After / Optimized' on the right.\nStep 3 (Concrete Visual Proof): Inside each frame render real comparative UI/data or interactive toggleable previews with exact measured deltas (e.g. load time, contrast, conversion clarity).\nStep 4 (Interactive Inspection): Allow users on mobile or desktop to toggle or scrub between both states smoothly without page jump.\nStep 5 (Zero Fake Claims): Use realistic benchmarks and verifiable facts—never fabricate fake client logos or testimonials."
  },
  {
    id: "p08",
    cat: "craft",
    catLabelBg: "02. Интерактивност и Motion",
    catLabelEn: "02. Interactive & Motion",
    titleBg: "Интерактивен калкулатор / инструмент (магнит за потребители)",
    titleEn: "Interactive Live Playground / Micro-Tool Component",
    whyBg: "Интерактивните инструменти удвояват престоя на сайта, носят естествени споделяния и превръщат посетителите в клиенти.",
    whyEn: "Builds a zero-signup, instant-feedback interactive widget (calculator, configurator, or live visualizer) that dramatically increases engagement and backlinks.",
    prompt: "Build a zero-signup interactive tool embedded directly inside [PROJECT] to solve a real problem for [AUDIENCE] in [NICHE]:\n\nStep 1 (Instant Value on Load): Pre-populate realistic defaults so the live calculation/preview is already working on frame 1—zero login wall, zero Submit button delay.\nStep 2 (Synchronized Controls): Wire range sliders, number inputs, and 3 one-click preset buttons that update visuals immediately on 'input' events.\nStep 3 (Clear Visual Output): Display live results with font-variant-numeric: tabular-nums, pass/fail semantic signal badges, and a visual chart or live preview box.\nStep 4 (1-Click Copy / Export): Add a tactile 'Copy Result' button that copies a clean summary/CSS/code block with instant 'Copied!' confirmation.\nStep 5 (Zero Bloat): Write clean vanilla JS with zero external npm dependencies and full keyboard/label accessibility."
  },

  /* ===================== 03. SPEED, ASSETS & CORE WEB VITALS ===================== */
  {
    id: "p09",
    cat: "speed",
    catLabelBg: "03. Скорост и Core Web Vitals",
    catLabelEn: "03. Speed & Vitals",
    titleBg: "Оптимизация на LCP под 1.8s и CLS точно 0.00",
    titleEn: "Core Web Vitals Overhaul: LCP < 1.8s, INP < 100ms, CLS 0.00",
    whyBg: "Скоростта директно вдига Google класирането и продажбите. Списък с точни технически стъпки без догадки.",
    whyEn: "Systematically optimizes loading speed, interactivity, and layout stability to hit 95-100 Lighthouse Mobile scores.",
    prompt: "Audit and optimize [PROJECT] to achieve green Core Web Vitals (LCP <= 1.8s, INP <= 100ms, CLS = 0.00) on throttled 4G mobile:\n\nStep 1 (LCP Hero Priority): Remove loading=\"lazy\" from the above-the-fold hero visual, add fetchpriority=\"high\", convert images to compressed WebP/AVIF (< 140KB), and preload only the 2 critical WOFF2 font subsets.\nStep 2 (Zero Layout Shift / CLS 0): Add explicit width and height attributes (or CSS aspect-ratio) to EVERY <img>, <video>, SVG, and async container. Match fallback font metrics via size-adjust so webfont swap never shifts lines.\nStep 3 (Snappy INP <= 100ms): Defer all non-critical <script> tags, use passive scroll/touch listeners, debounce heavy search filtering, and break up long synchronous DOM loops.\nStep 4 (Off-Screen Efficiency): Apply loading=\"lazy\" decoding=\"async\" to below-the-fold media and content-visibility: auto with contain-intrinsic-size on long lower sections.\nStep 5 (Asset Diet): Inline tiny SVG icons (< 2KB), delete unused CSS/JS, and output a clear summary of every kilobyte saved."
  },
  {
    id: "p10",
    cat: "speed",
    catLabelBg: "03. Скорост и Core Web Vitals",
    catLabelEn: "03. Speed & Vitals",
    titleBg: "Перфектна типография и локални WOFF2 шрифтове",
    titleEn: "Self-Hosted Subsetted Typography & Fluid Scale Pipeline",
    whyBg: "Премахва забавянето от външни сървъри, GDPR рисковете и подскачането на текста при зареждане.",
    whyEn: "Configures crisp fluid typography with self-hosted subsetted WOFF2 fonts, metric-matched fallbacks, and effortless reading rhythm.",
    prompt: "Upgrade typography and font loading across [PROJECT] for razor-sharp visual craft and zero FOUT jump:\n\nStep 1 (Self-Hosted WOFF2 Subsets): Replace slow third-party font links with self-hosted unicode-range subsetted .woff2 files (latin + required scripts like cyrillic) using font-display: swap.\nStep 2 (Metric-Matched Fallbacks): Define @font-face fallback overrides (ascent-override, descent-override, size-adjust) so system fonts occupy the exact same height before WOFF2 paints.\nStep 3 (Fluid Modular Scale): Map headings and body via CSS clamp() tokens so typography scales effortlessly from 320px phones to 1440px monitors without awkward jumps.\nStep 4 (Optical Polish): Apply text-wrap: balance on H1-H3, text-wrap: pretty on paragraphs, max-width: 65ch on long reading blocks, line-height 1.55-1.65 on body text, and font-variant-numeric: tabular-nums on all stats and prices.\nStep 5 (Preload Restraint): Preload only the 2 primary font files used above the fold with crossorigin attribute."
  },
  {
    id: "p11",
    cat: "speed",
    catLabelBg: "03. Скорост и Core Web Vitals",
    catLabelEn: "03. Speed & Vitals",
    titleBg: "Оптимизация на изображения, видео и адаптивен srcset",
    titleEn: "Responsive Media Pipeline (AVIF/WebP, srcset, Video Posters)",
    whyBg: "Тежките снимки са причина №1 за бавни сайтове. Настройва перфектни формати и размери за всяко устройство.",
    whyEn: "Eliminates oversized multi-megabyte media payloads with modern AVIF/WebP delivery, responsive srcset widths, and lightweight video posters.",
    prompt: "Optimize every image and video asset on [PROJECT] for instant loading and retina crispness:\n\nStep 1 (Responsive <picture> & srcset): Serve AVIF -> WebP -> JPEG fallback with srcset widths (480w, 960w, 1440w) and accurate sizes attributes so phones never download 4K desktop files.\nStep 2 (Hero vs. Below-Fold Split): Mark the single LCP hero image with fetchpriority=\"high\" (no lazy load); mark every image below the fold with loading=\"lazy\" decoding=\"async\".\nStep 3 (Zero Aspect Distortion): Lock explicit width, height, and object-fit: cover on every frame so cards never stretch or jump while loading.\nStep 4 (Ambient Video Discipline): If using background motion video, cap duration under 10s, strip audio track, compress to MP4/WebM < 1.5MB, include a crisp poster image, and pause when out of viewport or under prefers-reduced-motion.\nStep 5 (Accessible Alt Text): Write concise, descriptive alt text for informational media and alt=\"\" for purely decorative graphics."
  },
  {
    id: "p12",
    cat: "speed",
    catLabelBg: "03. Скорост и Core Web Vitals",
    catLabelEn: "03. Speed & Vitals",
    titleBg: "Безмилостно премахване на bloat и мъртъв код",
    titleEn: "Production Code Diet & Dependency Purge",
    whyBg: "Премахва ненужни библиотеки, дублиран CSS и бавни скриптове, за да стане продуктът лек, чист и лесен за поддръжка.",
    whyEn: "Strips unused CSS, bloated third-party packages, and redundant DOM wrappers to make your frontend lean, fast, and maintainable.",
    prompt: "Run a strict Production Code Diet on [PROJECT] without breaking any visual design or feature:\n\nStep 1 (Dependency Audit): Identify heavy UI/animation/icon libraries that can be replaced with native CSS (Grid, Subgrid, Popover, clamp(), inline SVGs) and remove unused packages.\nStep 2 (CSS Consolidation): Merge duplicate selectors, replace magic hardcoded values with :root tokens, remove !important hacks, and verify total CSS stays lean.\nStep 3 (DOM Simplification): Flatten unnecessary nested <div> wrappers into semantic landmarks (<header>, <nav>, <main>, <section>, <article>, <footer>).\nStep 4 (Script Hygiene): Eliminate memory leaks, duplicate event listeners, and console.log statements; delegate repeated card click handlers to parent containers.\nStep 5 (Verification Report): List exact files cleaned, total KB reduced, and verify every interactive feature still functions cleanly."
  },

  /* ===================== 04. MOBILE 390px, UX & WCAG 2.2 AA ===================== */
  {
    id: "p13",
    cat: "ux",
    catLabelBg: "04. Мобилни 390px и WCAG",
    catLabelEn: "04. Mobile & WCAG AA",
    titleBg: "Безупречен мобилен дизайн (390px и 320px без хоризонтален скрол)",
    titleEn: "Mobile 390px & 320px Precision Layout Overhaul",
    whyBg: "Над 70% от трафика е от телефон. Гарантира перфектни отстояния, удобни бутони с палец и нулево преливане.",
    whyEn: "Guarantees every section, table, header, and modal feels native on 390px and 320px smartphones with zero horizontal clipping.",
    prompt: "Audit and perfect the mobile experience of [PROJECT] at 390px and 320px viewports:\n\nStep 1 (Zero Horizontal Overflow): Apply overflow-x: clip on html/body (never 100vw which triggers scrollbar overflow), add min-width: 0 on flex/grid children, and wrap wide tables in scrollable containers.\nStep 2 (Safe Viewport Units): Replace 100vh hero heights with 100dvh (or min-height: 100svh) so mobile address bars never cut off CTAs.\nStep 3 (Fitts's Law Touch Targets): Enforce minimum 44x44px clickable area and >= 8px gap on every mobile nav link, filter chip, close button, and input.\nStep 4 (Clean Mobile Navigation): Build an accessible mobile drawer with Escape close, backdrop dismiss, clear active state, and zero overlap with theme/language controls.\nStep 5 (Thumb-Zone Hierarchy): Stack primary CTA full-width on narrow screens, prevent iOS zoom on inputs (font-size >= 16px), and verify equal left/right margins on every section."
  },
  {
    id: "p14",
    cat: "ux",
    catLabelBg: "04. Мобилни 390px и WCAG",
    catLabelEn: "04. Mobile & WCAG AA",
    titleBg: "Пълен WCAG 2.2 AA одит на достъпност и клавиатурна навигация",
    titleEn: "Complete WCAG 2.2 AA Accessibility & Keyboard Polish",
    whyBg: "Прави сайта удобен за всички хора, подобрява SEO структурата и покрива европейските и световни стандарти за достъпност.",
    whyEn: "Hardens contrast, keyboard navigation, ARIA states, focus management, and semantic landmarks to pass WCAG 2.2 AA cleanly.",
    prompt: "Perform a complete WCAG 2.2 AA accessibility hardening pass on [PROJECT]:\n\nStep 1 (Contrast Verification): Check every text, muted label, placeholder, badge, and button state in BOTH Light and Dark themes (>= 4.5:1 normal text, >= 3:1 large text and UI borders).\nStep 2 (Keyboard-First Navigation): Add a visible Skip-to-Content link, verify logical Tab order across the entire page, and style a crisp 2px :focus-visible outline with 3px offset on every interactive control.\nStep 3 (Heading & Landmark Discipline): Ensure strictly ONE <h1> per page, sequential heading hierarchy (H1 -> H2 -> H3 without skipping), and clear <nav aria-label>, <main>, and <footer> landmarks.\nStep 4 (Interactive ARIA States): Wire aria-expanded, aria-controls, aria-selected, aria-pressed, and aria-live=\"polite\" cleanly on tabs, accordions, dropdowns, modals, and live search counts.\nStep 5 (Icon & Form Clarity): Give every icon-only button a descriptive aria-label, pair every <input> with a real <label>, and mark decorative SVGs aria-hidden=\"true\"."
  },
  {
    id: "p15",
    cat: "ux",
    catLabelBg: "04. Мобилни 390px и WCAG",
    catLabelEn: "04. Mobile & WCAG AA",
    titleBg: "Конверсионно пренаписване (CRO + Ясни текстове без клишета)",
    titleEn: "High-Converting Copy & Frictionless Funnel Upgrade (CRO)",
    whyBg: "Премахва AI клишетата и превръща обърканите секции в ясна пътека, която води посетителя към действие.",
    whyEn: "Eliminates vague AI buzzwords, sharpens value clarity, optimizes CTA hierarchy, and removes friction from lead/signup forms.",
    prompt: "Rewrite the copy and conversion flow of [PROJECT] ([NICHE]) for [AUDIENCE] to maximize clarity and real inquiries:\n\nStep 1 (Zero AI Buzzword Purge): Delete every hollow phrase ('unleash', 'elevate', 'revolutionary', 'cutting-edge', 'seamless solution') and replace with plain, specific language showing exact deliverables and outcomes.\nStep 2 (3-Second Hero Clarity): Make the H1 + subhead answer three questions instantly: What is this? Who is it for? What happens when I click the button?\nStep 3 (Hick's Law & Focal Hierarchy): Limit each pricing/service block to max 3 clear tiers, highlight ONE recommended option (Von Restorff effect), and use action-specific button verbs ('Get Free Audit' instead of 'Submit').\nStep 4 (Frictionless Form): Trim the contact/signup form to 3-4 essential fields with top-aligned labels, native autocomplete, realistic placeholders, and instant confirmation feedback.\nStep 5 (Objection-Handling FAQ): Add a crisp 2-column hairline grid answering the 6 real questions [AUDIENCE] asks before buying."
  },
  {
    id: "p16",
    cat: "ux",
    catLabelBg: "04. Мобилни 390px и WCAG",
    catLabelEn: "04. Mobile & WCAG AA",
    titleBg: "Интелигентни празни, зареждащи и грешни състояния + 404",
    titleEn: "Complete Edge States: Loading Skeletons, Empty, Error & 404",
    whyBg: "Разликата между демо и истински продукт личи при грешки, празно търсене и липсващи адреси.",
    whyEn: "Polishes every real-world edge state—loading skeletons, empty search states, form errors, and a branded 404 route—so the product never feels unfinished.",
    prompt: "Harden every edge state across [PROJECT] so the site feels like a finished, dependable product:\n\nStep 1 (Zero-CLS Loading Skeletons): Build subtle matching skeleton placeholders for any dynamic or async grid matching exact card height.\nStep 2 (Helpful Empty States): When search or filters return zero matches, show a friendly message + a 1-click 'Reset Filters' button instead of a blank box.\nStep 3 (Clear Form Error & Success States): Validate inputs on blur/submit with accessible inline error text (aria-invalid + aria-describedby), disabled double-submit protection, and a clear next-step confirmation banner.\nStep 4 (Branded 404 Page): Build a clean 404.html that respects the exact Light/Dark theme boot script, includes an original minimal graphic, and offers clear links back to Home and core pages.\nStep 5 (Copy & Clipboard Fallbacks): Ensure every Copy button works smoothly even on non-HTTPS local preview via a safe textarea fallback."
  },

  /* ===================== 05. SEO, AIO & GEO DOMINATION ===================== */
  {
    id: "p17",
    cat: "seo",
    catLabelBg: "05. SEO, AIO и GEO",
    catLabelEn: "05. SEO / AIO / GEO",
    titleBg: "Техническо SEO, Open Graph и мета архитектура",
    titleEn: "Complete Technical SEO, Meta Tags, Open Graph & Sitemap Setup",
    whyBg: "Осигурява правилно индексиране в Google и перфектни преглед-карти при споделяне във Facebook, LinkedIn, X и Viber.",
    whyEn: "Sets up clean technical crawlability, unique titles/descriptions, canonicals, 1200x630 social cards, robots.txt, and XML sitemaps.",
    prompt: "Implement complete Technical & On-Page SEO across all pages of [PROJECT] targeting [NICHE]:\n\nStep 1 (Unique Page Metadata): Write a unique <title> (50-60 chars) and compelling <meta name=\"description\"> (145-158 chars) on every HTML page tailored to search intent.\nStep 2 (Canonical & Language Signals): Add self-referencing <link rel=\"canonical\"> URLs, accurate <html lang=\"...\"> attributes, and clean lowercase hyphenated URL paths.\nStep 3 (Social Sharing Perfection): Add complete Open Graph (og:title, og:description, og:type, og:url, og:image 1200x630) and Twitter Card (summary_large_image) meta tags plus SVG/PNG favicons.\nStep 4 (Crawl Infrastructure): Generate clean robots.txt referencing sitemap.xml, and build a valid sitemap.xml listing every canonical indexable URL with <lastmod> dates.\nStep 5 (Internal Link Graph): Verify zero broken links, descriptive anchor text (never 'click here'), and clear breadcrumb/footer navigation reaching every key page within 2 clicks."
  },
  {
    id: "p18",
    cat: "seo",
    catLabelBg: "05. SEO, AIO и GEO",
    catLabelEn: "05. SEO / AIO / GEO",
    titleBg: "Свързана JSON-LD Schema (@graph) за Google и AI търсачки",
    titleEn: "Connected Entity JSON-LD Schema (@graph) Architecture",
    whyBg: "Помага на Google и AI моделите да разберат точно кой е брандът, какво предлага и как са свързани страниците.",
    whyEn: "Builds one clean, interconnected Schema.org JSON-LD @graph linking your brand entity, website, services/products, and FAQs with zero validation errors.",
    prompt: "Generate a valid, connected Schema.org JSON-LD @graph script for [PROJECT] ([NICHE]):\n\nStep 1 (Unified @id Entity Graph): Combine Organization (or LocalBusiness), WebSite, WebPage, and Service/Product/SoftwareApplication inside a single @graph array linked via clean @id URIs.\nStep 2 (Verifiable Brand Facts Only): Populate only real brand details (name, URL, logo, description, real social sameAs URLs, real contact/hours)—never invent fake ratings or awards.\nStep 3 (FAQPage & BreadcrumbList): Attach structured FAQPage markup matching the visible Q&A section word-for-word, plus BreadcrumbList for inner pages.\nStep 4 (Entity Disambiguation): Include explicit knowsAbout topics and clear plain-language definitions so search engines and LLMs classify [PROJECT] accurately.\nStep 5 (Syntax Guarantee): Validate JSON syntax (no trailing commas, properly escaped quotes) and verify every marked-up claim is visibly present on the page."
  },
  {
    id: "p19",
    cat: "seo",
    catLabelBg: "05. SEO, AIO и GEO",
    catLabelEn: "05. SEO / AIO / GEO",
    titleBg: "GEO и AIO оптимизация за цитати в ChatGPT, Perplexity и Gemini",
    titleEn: "GEO & AIO Architecture for AI Search Citations",
    whyBg: "Структурира съдържанието така, че Google AI Overviews, ChatGPT и Perplexity да цитират директно твоя сайт като източник.",
    whyEn: "Structures headings, Answer-First summaries, semantic comparison tables, crawler permissions, and /llms.txt so AI search engines cite your brand accurately.",
    prompt: "Optimize [PROJECT] for Generative Engine Optimization (GEO) and Google AI Overviews (AIO) around [NICHE]:\n\nStep 1 (Query Fan-Out H2 Structure): Map the 6 core questions [AUDIENCE] asks when researching [NICHE] and turn them into clear, descriptive H2 headings.\nStep 2 (Answer-First 40-60 Word Blocks): Immediately below each H2, write one self-contained, factual 40-to-60-word direct answer that AI engines can extract verbatim without losing context.\nStep 3 (Machine-Readable Proof): Add at least one semantic HTML <table> (<thead>/<tbody>/<th>) comparing concrete specs, timelines, or methodologies with verifiable numbers.\nStep 4 (AI Retrieval Crawler Access): Update robots.txt to explicitly permit desired live search bots (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot) while keeping private admin paths disallowed.\nStep 5 (/llms.txt Concise Index): Create a clean Markdown /llms.txt at site root summarizing what [PROJECT] offers, core pages, and exact canonical links."
  },
  {
    id: "p20",
    cat: "seo",
    catLabelBg: "05. SEO, AIO и GEO",
    catLabelEn: "05. SEO / AIO / GEO",
    titleBg: "Многоезична i18n архитектура без непреведени остатъци",
    titleEn: "Clean Multi-Language (i18n) System with Instant Switching",
    whyBg: "Гарантира, че всяка навигация, бутон, placeholder и динамична карта се превеждат синхронно без да чупят промптове или SEO.",
    whyEn: "Wires a clean multi-language UI dictionary with flag selector, persisted locale preference, instant DOM updates, and zero half-translated leftovers.",
    prompt: "Build or audit a clean multi-language (i18n) system for [PROJECT]:\n\nStep 1 (Single Dictionary Source): Centralize every visible UI label, heading, button, and input placeholder inside a structured i18n dictionary keyed by semantic names (data-i18n and data-i18n-placeholder).\nStep 2 (Zero Half-Translated Leftovers): Scan all HTML pages and JS templates to confirm zero hardcoded strings bypass the i18n engine; dynamically re-render generated lists whenever language changes.\nStep 3 (Accessible Custom Flag Menu): Build a keyboard-accessible language dropdown with crisp inline SVG flags (never Windows-broken emoji flags inside native <select>), Escape close, and aria-selected states.\nStep 4 (Instant Persistence + Zero Flash): Persist language in localStorage, apply lang/data-lang attributes synchronously in <head>, and sync on 'pageshow' across pages.\nStep 5 (SEO & Fallbacks): Gracefully fall back to default English for any missing key and update <html lang> accurately."
  },

  /* ===================== 06. PRODUCTION HARDENING, SECURITY & LAUNCH ===================== */
  {
    id: "p21",
    cat: "launch",
    catLabelBg: "06. Продукция и пускане",
    catLabelEn: "06. Production & Launch",
    titleBg: "HTTP Security Headers (CSP, HSTS, X-Frame) за Vercel / Cloudflare",
    titleEn: "Production Security Headers & Caching Config (Vercel / Cloudflare)",
    whyBg: "Защитава сайта от XSS, Clickjacking и MIME атаки и вдига оценката за сигурност на A+ с един конфигурационен файл.",
    whyEn: "Generates drop-in production HTTP security headers and immutable edge caching rules for Vercel, Cloudflare Pages, or Netlify.",
    prompt: "Create production-ready HTTP security headers and edge caching configuration for [PROJECT] (output both vercel.json and Cloudflare _headers formats):\n\nStep 1 (Strict Security Headers): Configure Content-Security-Policy (tailored strictly to self + required external origins only), Strict-Transport-Security (max-age=63072000; includeSubDomains; preload), X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, and Permissions-Policy disabling unused camera/mic/geolocation.\nStep 2 (Smart Cache-Control): Set Cache-Control: public, max-age=31536000, immutable on hashed fonts, images, and static assets, and short revalidation caching on HTML pages.\nStep 3 (Clean URLs & Redirects): Configure trailing-slash normalization, clean 404 routing, and 301 redirects for any renamed legacy paths.\nStep 4 (Secret Hygiene Check): Scan the entire repo to verify zero API keys, .env files, or private tokens exist anywhere in client-side code or git history.\nStep 5 (Verification Steps): Provide exact curl/DevTools checks to confirm every header is active after deployment."
  },
  {
    id: "p22",
    cat: "launch",
    catLabelBg: "06. Продукция и пускане",
    catLabelEn: "06. Production & Launch",
    titleBg: "Реална форма за запитване (анти-спам, валидация, имейл доставка)",
    titleEn: "Production Contact & Lead Form (Validation, Spam Protection, Delivery)",
    whyBg: "Превръща статичната HTML форма в надежден бизнес канал, който наистина доставя клиентски запитвания без спам.",
    whyEn: "Wires a static or full-stack contact form with accessible validation, honeypot spam defense, serverless email delivery, and clear user feedback.",
    prompt: "Build a reliable, production-ready contact/inquiry form for [PROJECT] ([NICHE]):\n\nStep 1 (Minimal High-Conversion Fields): Include only essential fields (Name, Email, Project Goal/Message) with clear <label>, autocomplete attributes, and 16px+ input text.\nStep 2 (Accessible Validation): Validate required fields and email format cleanly on submit/blur, showing polite inline guidance tied via aria-describedby.\nStep 3 (Frictionless Anti-Spam): Add an invisible honeypot field (aria-hidden, tabindex=\"-1\", offscreen) + rate-limit guidance on the backend endpoint—avoid annoying CAPTCHAs unless spam requires it.\nStep 4 (Working Delivery Endpoint): Wire submission via fetch() to a clean serverless handler (Vercel Function / Cloudflare Worker / Resend / Formspree) with loading spinner state, error recovery, and instant thank-you view.\nStep 5 (GDPR Transparency): Add a concise 1-line privacy note explaining how submitted contact details are used and never sold."
  },
  {
    id: "p23",
    cat: "launch",
    catLabelBg: "06. Продукция и пускане",
    catLabelEn: "06. Production & Launch",
    titleBg: "Безпощаден Pre-Launch одит и автоматично отстраняване на бъгове",
    titleEn: "Ruthless Pre-Launch Production Audit & Instant Bug Fix Pass",
    whyBg: "Хваща и оправя визуални, мобилни, SEO, контрастни и кодови проблеми минути преди официалния деплой.",
    whyEn: "Forces AI to drop polite flattery, inspect every file for real production defects, rank the top bugs, and fix all of them in one clean pass.",
    prompt: "Act as a strict Principal Frontend Engineer and Creative Director performing a final Pre-Launch Gate Audit on [PROJECT]. Do NOT flatter me.\n\nStep 1 (Visual & Layout Check): Inspect spacing consistency, alignment, card contrast, hierarchy, and Dark/Light theme parity across every page and SVG.\nStep 2 (Responsive & Interaction Check): Hunt down any 390px horizontal overflow, clipped text, sub-44px tap targets, broken links, theme flashes, or missing Escape/keyboard support.\nStep 3 (Performance & SEO Check): Verify hero LCP priority, explicit image dimensions, unique titles/descriptions, Open Graph tags, JSON-LD syntax, and zero console errors.\nStep 4 (Prioritized Fix List): List every real issue found ranked by severity (Critical -> Polish).\nStep 5 (Decisive Fix Pass): Immediately apply clean, minimal edits fixing ALL critical and medium defects, then run syntax verification to confirm zero regressions."
  },
  {
    id: "p24",
    cat: "launch",
    catLabelBg: "06. Продукция и пускане",
    catLabelEn: "06. Production & Launch",
    titleBg: "Деплой на живо, DNS, SSL, GDPR аналитика и предаване на клиент",
    titleEn: "Live Deployment, Custom Domain DNS, Analytics & Client Handover",
    whyBg: "Пълен чеклист за пускане в продукция без прекъсване, чиста аналитика и професионална документация за клиента.",
    whyEn: "Creates a bulletproof go-live runbook covering Git -> Vercel/Cloudflare deployment, DNS/SSL setup, privacy-first analytics, and client handover documentation.",
    prompt: "Prepare the complete Go-Live Deployment & Client Handover Package for [PROJECT]:\n\nStep 1 (Git & CI Deployment): Confirm .gitignore excludes .env/build caches, verify clean production build with zero warnings, and configure automatic production deploys on main + preview URLs on branches.\nStep 2 (DNS & SSL Checklist): Output exact DNS records needed (A / ALIAS / CNAME for apex and www, CAA/HTTPS redirect check) and verify automatic TLS certificate provisioning.\nStep 3 (Privacy-First Analytics & Search Console): Provide setup steps for cookieless GDPR-friendly analytics (Plausible / Umami / Cloudflare Web Analytics) plus Google Search Console & Bing Webmaster sitemap submission.\nStep 4 (Post-Launch Smoke Test): Walk through a 10-point live URL check (HTTPS lock, 404 route, live form email receipt, mobile phone test, social preview debugger, Lighthouse Mobile).\nStep 5 (Client Handover Guide): Generate a clean 1-page README/Handover doc showing how to edit copy, swap images, update optional links, and request updates."
  }
];
