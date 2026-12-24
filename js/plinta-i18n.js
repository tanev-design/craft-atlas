/* Plinta Combined 14-Language Bundle (Auto-built) */
;
/* --- js/i18n-ui.js --- */
/* ==========================================================================
   CRAFT ATLAS — MASTER 14-LANGUAGE I18N ENGINE
   Full UI, Showcase, Stories, Cheat Sheet, Prompt Fork, 9 Labs, 16 Launch Gates,
   6 FAQs, Search Matrix, 30 Prompt Metadata (Titles/Why/Cats — exact English
   prompts preserved untranslated), and 7 Roadmap Phase Metadata.
   Additional locales load from i18n-locales-a.js / b.js / c.js.
   ========================================================================== */

window.CRAFT_LANGUAGES = [
  { code: "en", name: "English", short: "EN" },
  { code: "bg", name: "Български", short: "BG" },
  { code: "de", name: "Deutsch", short: "DE" },
  { code: "es", name: "Español", short: "ES" },
  { code: "fr", name: "Français", short: "FR" },
  { code: "it", name: "Italiano", short: "IT" },
  { code: "pt", name: "Português", short: "PT" },
  { code: "nl", name: "Nederlands", short: "NL" },
  { code: "pl", name: "Polski", short: "PL" },
  { code: "tr", name: "Türkçe", short: "TR" },
  { code: "el", name: "Ελληνικά", short: "EL" },
  { code: "ro", name: "Română", short: "RO" },
  { code: "uk", name: "Українська", short: "UK" },
  { code: "ja", name: "日本語", short: "JA" }
];

window.CRAFT_I18N = {
  en: {
    /* Navigation & Common */
    skipLink: "Skip to content",
    navAtlas: "Plinta",
      navGodMode: "God-Mode",
      navTools: "Tools (47)",
      navArticles: "Articles",
      navHistory: "History",
      catArtSketch: "Art & Sketching",
      catArch: "Architecture & History",
      catBackend: "Backend & Systems",
      catDevops: "Security, Git & DevOps",
      catAiEng: "AI Eng & Senior",
      eli5Tag: "THINK OF IT LIKE:",
      lvlLabel: "LEVEL:",
      lvlAll: "All Levels",
      lvlNewbie: "Newbie",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
    navLabs: "Visual Labs",
    navAiPrompts: "Prompts",
    navLaunchGate: "Launch Gate",
    navSearch: "SEO / AIO / GEO",
    navGlossary: "Glossary",
    navRoadmap: "Roadmap",
    themeTitle: "Switch Dark / Light Theme",
    chooseLangLabel: "Choose Language",
    menuLabel: "Menu",

    /* Hero */
    heroBadgeNew: "NEW",
    heroPill: "30 Step-by-Step Production Website Prompts ->",
    heroTitle: "Design, tools & code. Minus the noise.",
    heroLead: "47 browser-local tools (incl. Local AI/LLM), bilingual engineering articles, 13 eras of design history, 660 terms with 3-second analogies, 9 visual labs, and one auto-routing AI skill.",
    heroCopyPill: "$ npx skills add tanev-design/plinta",
    ctaLabs: "Open 9 Visual Labs",
    ctaPrompts: "30 Production Prompts",
    ctaRoadmap: "Step-by-Step Plan",
    ctaGlossary: "Back to Glossary (660)",
    copiedShort: "Copied!",

    /* Hero Showcase */
    scTabTokens: "60-30-10 Tokens",
    scTabChecks: "Browser Self-Check",
    scTabVitals: "Core Web Vitals",
    scTabGeo: "SEO / AIO / GEO",
    scStatusReady: "PRODUCTION READY",
    scTokTitle: "Mineral Paper + Concentric Depth",
    scTokDesc: "Disciplined 60% calm canvas, 30% elevated card surfaces, and 10% luminous cobalt accent give websites calm authority in both Light and Dark themes.",
    sw60: "60% Ground",
    sw30: "30% Surface",
    sw10: "10%",
    scKpiContrast: "Contrast",
    scKpiRadii: "Radii",
    scKpiConcentric: "Concentric",
    scKpiTheme: "Theme",
    scKpiZeroFouc: "Zero FOUC",
    scChkTitle: "Verify Every Viewport Before Shipping",
    scChkDesc: "Great AI direction does not stop at desktop 1440px. Inspect tablet 768px, mobile 390px, touch target size, focus rings, and theme persistence on Back/Forward navigation.",
    scChk1Desc: "0px horizontal scroll across all sections",
    scChk2Desc: "All buttons & links >= 44x44px",
    scChk3Desc: "Zero flash on reload or Back button",
    scVitTitle: "Sub-2-Second Speed & Zero Layout Jump",
    scVitDesc: "Preload critical WOFF2 subsets, set fetchpriority=\"high\" on the LCP hero media, lock explicit width/height on images, and animate strictly on GPU compositor properties.",
    scVitClsNote: "Zero Shift",
    scGeoTitle: "Rank in Google & Earn AI Search Citations",
    scGeoDesc: "Pair Answer-First 40-60 word summaries under descriptive H2s with semantic comparison tables, connected JSON-LD @graph entities, AI crawler rules, and /llms.txt.",
    scGeoSchema: "Schema",
    scGeoConnected: "Connected",
    scGeoBots: "GEO Bots",
    scGeoOpen: "Open",
    scGeoIndex: "Index",
    scGeoAiReady: "AI-Ready",

    /* 5-Number Cheat Sheet */
    cheat1Label: "Readable Body Rule",
    cheat1Rule: "Minimum 16px text, 1.55-1.65 line-height, max 65 characters per line.",
    cheat2Label: "WCAG Contrast Floor",
    cheat2Rule: "Normal text clears 4.5:1 contrast; large headings and icons clear 3:1.",
    cheat3Label: "Fitts Mobile Target",
    cheat3Rule: "Every touch button, chip, and nav link clears 44px height on mobile.",
    cheat4Label: "GPU Ease-Out Motion",
    cheat4Rule: "Animate transform & opacity only with ease-out; ban layout shifts.",
    cheat5Label: "Production Speed Bar",
    cheat5Rule: "Hero loads fast (LCP), zero shift (CLS 0), instant click (INP <= 200ms).",

    /* Craft Stories */
    storiesTitle: "See the gap between generic AI output and production craft",
    storiesSub: "Click the interactive switches inside each card to inspect how disciplined engineering transforms visuals, speed, and conversion.",
    story1Title: "Catch hidden visual & theme bugs before users do",
    story1Desc: "Raw AI generations often leave white theme flashes on page navigation, subtle 390px overflows, lazy hero images, and weak muted contrast. Click below to toggle between Round 1 defects and the Production Fix Pass.",
    storyAuditHead: "Browser & Theme Checks",
    storyAuditBtnFix: "Run Production Fix Pass ->",
    storyAuditBtnRaw: "Show Round 1 Issues",
    storyAuditR1: "Round 1 (Raw AI Output)",
    storyAuditR2: "Round 2 (Fixed)",
    storyAuditSum1: "3 FAIL, 2 WARN",
    storyAuditSum2: "0 FAIL, 0 WARN",
    story2Title: "Speed and visual hierarchy multiply real conversions",
    story2Desc: "Every second shaved off Largest Contentful Paint and every eliminated layout jump lifts mobile retention. Compare a heavy generic template against a lean production build.",
    storyPerfBtnUnopt: "Compare Unoptimized Template",
    storyPerfBtnOpt: "Apply Production Optimization ->",
    storyPerfHead: "Production Telemetry",
    storyPerfSub: "7-Day Mobile Field Data",
    kpiLcpSpeed: "LCP Speed",
    kpiClsShift: "CLS Shift",
    kpiConversion: "Conversion",
    dayMon: "Mon", dayTue: "Tue", dayWed: "Wed", dayThu: "Thu", dayFri: "Fri", daySat: "Sat", daySun: "Sun",

    /* Prompt Fork Comparison */
    promptsTitle: "Same AI model. Completely different product.",
    promptsSub: "Precision craft vocabulary and clear step-by-step instructions eliminate amateur templates on the very first generation.",
    forkSharedLabel: "SHARED GOAL",
    forkSharedGoal: "Build a fast, high-converting SaaS or studio website that looks unmistakable on desktop and 390px mobile, supports flawless dark mode, and ranks in both Google and AI search.",
    forkBadPill: "Vague 1-Line Prompt",
    forkBadQuote: "\"Make me a cool modern website with animations, dark mode, and SEO.\"",
    forkBad1: "Default purple-indigo gradient over centered generic text",
    forkBad2: "3 equal icon boxes with hollow buzzword copy",
    forkBad3: "White screen flash when navigating in dark mode",
    forkBad4: "390px mobile overflow + unoptimized 4MB images",
    forkBad5: "Missing JSON-LD Schema, OG cards, and CSP headers",
    forkWinPill: "Step-by-Step Production Prompt",
    forkWinQuote: "\"Step 1: 60-30-10 tokens + zero-FOUC head boot. Step 2: Atmospheric hero + clamp() type. Step 3: 390px & 44px touch targets. Step 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP headers.\"",
    forkWin1: "Gallery-grade mineral or obsidian surface hierarchy",
    forkWin2: "Concentric framing, subtle film grain, tactile 60fps feedback",
    forkWin3: "Zero-FOUC theme + Back/Forward cache persistence",
    forkWin4: "1.1s LCP, 0.00 CLS, WCAG 2.2 AA contrast verified",
    forkWin5: "Complete SEO/AIO/GEO + Vercel/Cloudflare security headers",

    /* Disciplines */
    catAll: "All (660)",
    catFrameworks: "Next.js / GSAP / 3D",
    catGraphic: "Graphic Design",
    catWeb: "Web & Motion",
    catUiux: "UI / UX & CRO",
    catSeo: "Technical SEO",
    catAiSearch: "AIO / GEO / CEO",
    catAiWork: "Production & Security",
    catIcm: "Workspace / ICM",
    descGraphic: "Typography, kerning, CMYK/RGB/Pantone, print bleed, vector vs. raster, film grain, and optical framing.",
    descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions, and Zero-FOUC.",
    descUiux: "Gestalt psychology, Fitts & Hick laws, WCAG 2.2 AA, Optimistic UI, Skeleton loaders, and high-converting forms.",
    descSeo: "Crawl/Index hygiene, Search Intent, Topic Clusters, connected Schema JSON-LD @graph, and Core Web Vitals.",
    descAiSearch: "AI Overviews, ChatGPT & Perplexity citations, OAI-SearchBot access, Entity consistency, llms.txt, and SXO.",
    descAiWork: "CSP & HSTS security headers, Brotli/Edge CDN caching, Vercel/Cloudflare DNS, GDPR analytics, and handover.",

    /* 9 Visual Labs */
    labsTitle: "9 Interactive Visual Laboratories",
    labsSub: "Every diagram is mathematically true to web and print specifications. Drag sliders and switch presets to feel how craft works live.",
    tab1: "Type & Print",
    tab2: "Box Model & Grid",
    tab3: "60-30-10 & WCAG",
    tab4: "Gestalt & Tokens",
    tab5: "Search & CWV",
    tab6: "Flexbox vs Grid",
    tab7: "Motion Curves",
    tab8: "Hierarchy & CRO",
    tab9: "OKLCH Generator",
    lab1SampleHead: "Type Craft & Rhythm",
    lab1SampleBody: "Optimal body line length (Measure) stays between 55 and 75 characters (ch) with 1.55 to 1.65 line-height. Large display headlines tighten cleanly with -0.02em to -0.04em letter-spacing.",
    lab1Size: "Display Size",
    lab1Tracking: "Tracking (letter-spacing)",
    lab1Leading: "Leading (line-height)",
    lab1Measure: "Measure (Line Width)",
    lab1Print1: "Keep logos & text inside the green safe zone.",
    lab1Print2: "Extend backgrounds all the way to 3mm bleed.",
    lab2Sizing: "box-sizing (compare exact geometry)",
    lab2Width: "Declared width",
    lab2Padding: "Padding",
    lab2Border: "Border",
    lab2Margin: "Margin",
    lab3PreviewTitle: "60-30-10 Balance & Live WCAG Contrast",
    lab3PreviewDesc: "Body text (16px) requires >= 4.5:1 contrast (WCAG AA). Reserve accent strictly for primary CTAs.",
    lab3Cta: "10% Accent CTA",
    lab3Ratio: "CONTRAST RATIO",
    lab3Presets: "60-30-10 Palette Presets",
    lab3Preset1: "Mineral Cobalt",
    lab3Preset2: "Obsidian Dark",
    lab3Preset3: "Botanical",
    lab3Preset4: "Signal Coral",
    lab3Ink: "Text / Ink HEX",
    lab3Bg: "Background HEX",
    lab4Prox: "Proximity",
    lab4ProxD: "Spacing alone groups items cleanly without wrapping everything in heavy boxes.",
    lab4Sim: "Similarity",
    lab4SimD: "Matching color and shape instantly signal shared function or status.",
    lab4Clos: "Closure (Kanizsa)",
    lab4ClosD: "The brain perceives a complete shape even when no border outline is drawn.",
    lab4Cont: "Continuity",
    lab4ContD: "Eyes naturally follow smooth visual flow lines across layouts and charts.",
    lab4Fig: "Figure / Ground",
    lab4FigD: "Strong tonal separation pulls dialogs and primary cards forward cleanly.",
    lab4Com: "Common Region",
    lab4ComD: "A subtle background tint groups elements faster than heavy borders.",
    lab4Tokens: "3-Tier Design Token Cascade",
    lab4Fitts: "Fitts's Law (Touch Target)",
    lab5Info: "Informational Query",
    lab5Comm: "Commercial Compare",
    lab5Trans: "Local / Buy Now",
    lab5SeoH: "Rank Organically",
    lab5AioH: "AI Overviews",
    lab5GeoH: "LLM Citations",
    lab5CeoH: "UX & Convert",
    lab5CwvTitle: "Core Web Vitals (Exact Thresholds)",
    lab5Lcp: "LCP (Loading)",
    lab5Inp: "INP (Responsiveness)",
    lab5Cls: "CLS (Visual Stability)",
    lab6Title: "1D Flexbox vs. 2D CSS Grid",
    lab6Desc: "Use Flexbox for 1-axis bars and button rows; use CSS Grid for 2D Bento layouts and page architecture.",
    lab6Between: "Flex: Between",
    lab6Wrap: "Flex: Wrap",
    lab6Bento: "Grid: 7/5 Bento",
    lab6Col3: "Grid: 3 Cols",
    lab6Gap: "Container Gap",
    lab7Linear: "Linear (Robotic: avoid for UI)",
    lab7EaseIn: "Ease-In (Feels sluggish on click)",
    lab7EaseOut: "Ease-Out (Crisp UI standard)",
    lab7Spring: "Tactile Spring Overshoot",
    lab7Title: "Feel Why Ease-Out Wins Every UI",
    lab7Desc: "All 4 pucks finish at the exact same millisecond, yet Ease-Out feels instantaneous because it reacts immediately on frame 1.",
    lab7Dur: "Transition Duration",
    lab7Btn: "Trigger Race (Compare Curves)",
    lab8BeforeBtn: "Before: Equal Weight Clutter",
    lab8AfterBtn: "After: Von Restorff Hierarchy",
    lab8Sub: "Identical text & pricing: only visual hierarchy changes.",
    lab8Rec: "Recommended",
    lab8NoteBefore: "BEFORE: Equal weights, competing borders, zero focal point: visitors freeze (Hick's Law) and leave.",
    lab8NoteAfter: "AFTER: Clear scale contrast, Von Restorff focal tier, 60-30-10 accent restraint, and scannable outcomes.",
    lab9Title: "OKLCH Light & Dark Token Generator",
    lab9Desc: "Slide one Hue angle to generate perceptually balanced Light paper, Dark obsidian, and vibrant accent CSS tokens instantly.",
    lab9Hue: "Brand Hue Angle (0-360°)",
    lab9Chroma: "Accent Chroma (Vividness)",
    lab9Copy: "Copy Light & Dark CSS Tokens",
    lab9Copied: "Copied CSS Tokens!",

    /* Launch Gate */
    gateTitle: "Interactive Production Launch Gate",
    gateSub: "Check off every engineering gate your site already passes. Then copy an auto-generated step-by-step AI prompt that fixes ONLY your remaining gaps.",
    gateScoreLabel: "LAUNCH SCORE",
    gateCopyFix: "Copy AI Fix Prompt for Unchecked Gates",
    gateReset: "Reset Checklist",
    gateReadyAll: "16/16 Ready to Ship!",
    gateCopiedPrefix: "Copied Fix Prompt!",
    gateRemainingTpl: "{done}/{total} Passed — {left} left",
    gateTrackVisual: "Visual & Theme",
    gateTrackSpeed: "Speed & Vitals",
    gateTrackGeo: "SEO / AIO / GEO",
    gateTrackSec: "Security & Launch",

    /* Prompts Studio */
    bpTitle: "30 Production-Ready Website Prompts",
    bpSub: "Clear, numbered 5-step prompts engineered for mesmerizing websites, Next.js + Tailwind v4, free GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO, and security headers.",
    bpViewAll: "Open Prompt Studio (All 30 + Live Customizer)",
    promptsPageTitle: "30 Production Website AI Prompts",
    promptsPageLead: "Fill your project details once below and every step-by-step blueprint updates live. Covers mesmerizing builds, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO, and Playwright CI.",
    promptsSearchPh: "Search steps: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
    varProjectLabel: "[PROJECT] Name",
    varNicheLabel: "[NICHE] Industry",
    varAudienceLabel: "[AUDIENCE] Buyers",
    varMoodLabel: "[MOOD] Visual Tone",
    varProjectPh: "e.g. Atelier Solis",
    varNichePh: "e.g. boutique architecture studio",
    varAudiencePh: "e.g. homeowners & founders",
    varMoodPh: "e.g. architectural mineral paper + cobalt",
    pCatAll: "All (30)",
    pCatBuild: "01. Mesmerizing Build",
    pCatCraft: "02. Interactive & Motion",
    pCatStack: "03. Next.js / GSAP / 3D",
    pCatSpeed: "04. Speed & Vitals",
    pCatUx: "05. Mobile & WCAG AA",
    pCatSeo: "06. SEO / AIO / GEO",
    pCatLaunch: "07. Production & Launch",
    promptLangNote: "English Prompt (AI-Optimized)",
    copyBtn: "Copy Prompt",
    copiedBtn: "Copied!",
    emptyPrompts: "No prompt blueprints matched",

    /* Gallery */
    gal1Title: "Graphic Craft & Color Systems",
    gal1Sub: "CMYK, Pantone, Bleed, Optical Hierarchy",
    gal2Title: "UI Systems & Interactive Craft",
    gal2Sub: "Design Tokens, OKLCH, WCAG AA",
    gal3Title: "Space, Grids & Speed",
    gal3Sub: "Subgrid, 60fps Motion, Core Web Vitals",

    /* Search Matrix */
    matrixTitle: "Modern Search Matrix: SEO, AIO, GEO, CEO & SXO",
    matrixSub: "Exact differences between search and conversion disciplines and what you optimize on production sites.",
    thAcronym: "Acronym",
    thFullName: "Full Name",
    thSurface: "Surface",
    thOptimize: "What You Optimize",
    thKpi: "Core KPI",
    mxSeoOpt: "Crawl/Index hygiene, Core Web Vitals, On-Page hierarchy, Schema JSON-LD, Topic Clusters, and backlinks.",
    mxSeoKpi: "Rankings, Clicks, CTR",
    mxAioOpt: "Answer-First 40 to 60 word summaries directly under H2 headings, clean HTML lists, and E-E-A-T proof.",
    mxAioKpi: "AI Overview Citations",
    mxGeoOpt: "Verifiable metrics, HTML comparison tables, Entity Schema (sameAs), AI retrieval bots, and /llms.txt.",
    mxGeoKpi: "LLM Share of Voice",
    mxCeoOpt: "Systematic expert publishing (Pillar + Cluster + interactive tools) feeding both SEO and GEO.",
    mxCeoKpi: "Topical Authority",
    mxSxoOpt: "Sub-1.8s load speed, crisp mobile UI, frictionless forms, and clear visual hierarchy.",
    mxSxoKpi: "Conversion Rate (%)",

    /* Encyclopedia */
    glossaryTitle: "Complete Encyclopedia: 660 Craft & Stack Terms",
    glossarySub: "Search 660 real concepts across graphic design, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech design systems, Supabase RLS, Stripe, and SEO/AIO/GEO.",
    searchPlaceholder: "Search 660 terms: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
    masteredLabel: "MASTERED",
    loadMore: "Load More Terms",
    showAll: "Show All 660",
    practiceTag: "IN PRACTICE / AI:",
    emptyTerms: "No matching terms found for",

    /* FAQs */
    faqTitle: "Common questions",
    faq1Q: "Do I need to write code to use Plinta?",
    faq1A: "No. Every term, visual lab, and 5-step prompt is written for modern designers directing AI tools (Antigravity, Claude, Cursor, Lovable, Bolt) to ship production websites without hand-coding.",
    faq2Q: "Is Plinta 100% free and open source?",
    faq2A: "Yes. Released under the MIT License with zero paywalls, zero logins, and zero API keys required. Everything taught in expensive design courses is openly documented here.",
    faq3Q: "Why do the AI prompts stay in English?",
    faq3A: "Even when browsing the interface in any of the 14 languages, keeping prompt templates in precise English ensures AI coding models follow CSS, WCAG, SEO, and security specs with peak accuracy.",
    faq4Q: "How do I use the Prompt Studio customizer?",
    faq4A: "Open the AI Prompts page, type your Project Name, Niche, Target Audience, and Visual Mood once, and all 30 production blueprints update live for 1-click copy and paste.",
    faq5Q: "Does the Launch Gate save my progress?",
    faq5A: "Yes. Your checklist, mastered terms, roadmap tasks, theme choice, and language stay saved locally in your browser via localStorage with zero account tracking.",
    faq6Q: "Can I use these prompts with React, Next.js, or plain HTML?",
    faq6A: "Yes. Every step focuses on universal web engineering craft: tokens, concentric layout, Core Web Vitals, accessibility, connected Schema, and HTTP security headers across any stack.",

    /* Resources & Footer */
    resourcesTitle: "36 Official Docs, Design Systems & Open Standards",
    resourcesSub: "Primary documentation from Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare, and W3C.",
    supportTitle: "Build & ship better sites for free",
    supportDesc: "Open-source visual craft education for modern AI web designers. Explore all 30 production prompts, track your 7-phase roadmap, or star on GitHub.",
    btnGithubRepo: "GitHub Repository",
    footerResources: "Resources",
    footerProject: "Project",
    footerFaq: "Common Questions",
    footerTag: "Open 14-Language Visual Reference for Modern AI Web Designers",
    footerLegal: "MIT License · Zero Tracking · Zero Paywalls",

    /* Roadmap & 404 */
    roadmapTitle: "Step-by-Step 7-Phase Mastery Curriculum",
    roadmapLead: "Follow the exact learning sequence designed for modern AI-powered designers shipping complete production projects without manual coding.",
    progressPlan: "CURRICULUM PROGRESS",
    errTitle: "HTTP 404: Page Outside the Grid",
    errDesc: "This URL does not exist. Clean production architecture returns a true 404 status with instant theme parity and clear paths back into the site.",
    errBack: "Back to Plinta",

    nonBgNotice: "",

    /* Dynamic Audit Rows (Story 1) */
    auditBefore: [
      { k: "theme-fouc", d: "White flash when switching pages in dark mode", s: "FAIL", c: "chip-fail" },
      { k: "mobile-390-overflow", d: "Horizontal scrollbar (+28px) at 390px width", s: "FAIL", c: "chip-fail" },
      { k: "lcp-hero-lazy", d: "Hero image uses loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
      { k: "contrast-muted", d: "Muted caption contrast is 3.2:1 (needs 4.5:1)", s: "WARN", c: "chip-warn" },
      { k: "missing-headers", d: "No CSP or HSTS security header config", s: "WARN", c: "chip-warn" }
    ],
    auditAfter: [
      { k: "theme-fouc", d: "Head boot script + bfcache sync active", s: "PASS", c: "chip-pass" },
      { k: "mobile-390-overflow", d: "Zero overflow across 1440 / 768 / 390 / 320", s: "PASS", c: "chip-pass" },
      { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
      { k: "contrast-muted", d: "All text & dark surfaces >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
      { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff ready", s: "PASS", c: "chip-pass" }
    ],

    /* 16 Launch Gates */
    gates: {
      g1: "Zero-FOUC Dark/Light boot script in <head> + bfcache pageshow sync",
      g2: "Disciplined 60-30-10 color tokens & concentric border radii",
      g3: "Zero horizontal overflow at 390px and 320px + 44px tap targets",
      g4: "WCAG 2.2 AA contrast (>= 4.5:1) & visible :focus-visible rings",
      g5: "Hero LCP image has fetchpriority='high' (never lazy-loaded)",
      g6: "Explicit width/height on all images & metric-matched font fallbacks (CLS 0)",
      g7: "GPU-only transitions (transform/opacity) + prefers-reduced-motion",
      g8: "Self-hosted subsetted WOFF2 fonts + deferred JS scripts",
      g9: "Unique <title>, <meta description>, canonical & 1200x630 Open Graph",
      g10: "Connected JSON-LD @graph Schema (Organization + WebSite + FAQ)",
      g11: "Answer-First 40-60w H2 summaries + semantic HTML comparison tables",
      g12: "robots.txt (AI search bots configured), sitemap.xml & /llms.txt",
      g13: "HTTP Security Headers (CSP, HSTS, X-Frame-Options, nosniff)",
      g14: "Branded 404 page + tested contact form with honeypot anti-spam",
      g15: "Zero exposed API keys/.env files & clean .gitignore",
      g16: "HTTPS SSL verified, privacy-first analytics & Search Console submitted"
    }
  },

  bg: {
    skipLink: "Към съдържанието",
    navAtlas: "Plinta",
      navGodMode: "God-Mode",
      navTools: "Инструменти (47)",
      navArticles: "Статии",
      navHistory: "История",
      catArtSketch: "Рисуване и Изкуство",
      catArch: "Архитектура и История",
      catBackend: "Бекенд и Системи",
      catDevops: "Сигурност, Git и DevOps",
      catAiEng: "AI Инженерство и Senior",
      eli5Tag: "ПРЕДСТАВИ СИ ГО КАТО:",
      lvlLabel: "НИВО:",
      lvlAll: "Всички нива",
      lvlNewbie: "Начинаещ",
      lvlJunior: "Джуниър",
      lvlSenior: "Синиър",
    navLabs: "Лаборатории",
    navAiPrompts: "Промптове",
    navLaunchGate: "Launch Gate",
    navSearch: "SEO / AIO / GEO",
    navGlossary: "Речник",
    navRoadmap: "План",
    themeTitle: "Смени тъмна / светла тема",
    chooseLangLabel: "Избери език",
    menuLabel: "Меню",

    heroBadgeNew: "НОВО",
    heroPill: "30 стъпкови промпта за продукционни сайтове ->",
    heroTitle: "Дизайн, инструменти и код. Без визуален шум.",
    heroLead: "47 локални инструмента в браузъра (вкл. локален AI/LLM), двуезични инженерни статии, 13 епохи дизайн, 660 термина с 3-секундни аналогии, 9 визуални лаборатории и авто-рутиращ AI скил.",
    heroCopyPill: "$ npx skills add tanev-design/plinta",
    ctaLabs: "Отвори 9-те лаборатории",
    ctaPrompts: "30 продукционни промпта",
    ctaRoadmap: "План стъпка по стъпка",
    ctaGlossary: "Към речника (660)",
    copiedShort: "Копирано!",

    scTabTokens: "60-30-10 Токени",
    scTabChecks: "Самопроверка",
    scTabVitals: "Core Web Vitals",
    scTabGeo: "SEO / AIO / GEO",
    scStatusReady: "ГОТОВО ЗА ПРОДУКЦИЯ",
    scTokTitle: "Минерална хартия + концентрична дълбочина",
    scTokDesc: "Дисциплинирани 60% спокоен фон, 30% повдигнати повърхности и 10% ясен кобалтов акцент придават спокойна тежест и в светла, и в тъмна тема.",
    sw60: "60% Фон",
    sw30: "30% Карти",
    sw10: "10%",
    scKpiContrast: "Контраст",
    scKpiRadii: "Радиуси",
    scKpiConcentric: "Концентрични",
    scKpiTheme: "Тема",
    scKpiZeroFouc: "Нула FOUC",
    scChkTitle: "Провери всеки екран преди пускане",
    scChkDesc: "Доброто AI насочване не спира на десктоп 1440px. Провери таблет 768px, телефон 390px, размер на бутоните, фокус рамки и запазване на темата при Назад/Напред.",
    scChk1Desc: "0px хоризонтален скрол на всички секции",
    scChk2Desc: "Всички бутони и линкове >= 44x44px",
    scChk3Desc: "Нула примигване при презареждане и Назад",
    scVitTitle: "Скорост под 2 секунди и нулево подскачане",
    scVitDesc: "Зареди критичните WOFF2 шрифтове предварително, сложи fetchpriority=\"high\" на Hero кадъра, заключи width/height на снимките и анимирай само GPU свойства.",
    scVitClsNote: "Нула изместване",
    scGeoTitle: "Класиране в Google и цитати в AI търсачки",
    scGeoDesc: "Комбинирай Answer-First обобщения (40-60 думи) под H2 заглавия със семантични таблици, свързан JSON-LD @graph, отворени AI ботове и /llms.txt.",
    scGeoSchema: "Схема",
    scGeoConnected: "Свързана",
    scGeoBots: "GEO ботове",
    scGeoOpen: "Отворени",
    scGeoIndex: "Индекс",
    scGeoAiReady: "AI-готов",

    cheat1Label: "Правило за четим текст",
    cheat1Rule: "Минимум 16px текст, 1.55-1.65 междуредие, макс. 65 знака на ред.",
    cheat2Label: "WCAG праг за контраст",
    cheat2Rule: "Нормалният текст покрива 4.5:1; едрите заглавия и икони покриват 3:1.",
    cheat3Label: "Мобилен бутон (Фитс)",
    cheat3Rule: "Всеки бутон, чип и линк има минимум 44px височина на телефон.",
    cheat4Label: "GPU Ease-Out анимация",
    cheat4Rule: "Анимирай само transform и opacity с ease-out; без layout скокове.",
    cheat5Label: "Продукционна скорост",
    cheat5Rule: "Бърз Hero (LCP), нула скок (CLS 0), мигновен клик (INP <= 200ms).",

    storiesTitle: "Виж разликата между шаблонен AI и продукционен занаят",
    storiesSub: "Кликни интерактивните бутони във всяка карта, за да видиш как инженерната дисциплина променя визията, скоростта и конверсията.",
    story1Title: "Хващай скритите визуални и темни бъгове преди потребителите",
    story1Desc: "Суровият AI код често оставя бяло примигване при смяна на страници, 390px преливане, бавни Hero снимки и слаб контраст. Превключи между Round 1 и продукционния фикс.",
    storyAuditHead: "Проверки в браузър и тема",
    storyAuditBtnFix: "Пусни продукционен фикс ->",
    storyAuditBtnRaw: "Покажи проблемите от Round 1",
    storyAuditR1: "Round 1 (Суров AI резултат)",
    storyAuditR2: "Round 2 (Оправено)",
    storyAuditSum1: "3 FAIL, 2 WARN",
    storyAuditSum2: "0 FAIL, 0 WARN",
    story2Title: "Скоростта и визуалната йерархия умножават реалните запитвания",
    story2Desc: "Всяка спестена секунда при LCP и нулевото подскачане на елементи (CLS 0) вдигат задържането на телефон. Сравни тежък шаблон с оптимизиран продукт.",
    storyPerfBtnUnopt: "Сравни неоптимизиран шаблон",
    storyPerfBtnOpt: "Приложи продукционна оптимизация ->",
    storyPerfHead: "Продукционна телеметрия",
    storyPerfSub: "7-дневни мобилни данни",
    kpiLcpSpeed: "LCP Скорост",
    kpiClsShift: "CLS Изместване",
    kpiConversion: "Конверсия",
    dayMon: "Пон", dayTue: "Вто", dayWed: "Сря", dayThu: "Чет", dayFri: "Пет", daySat: "Съб", daySun: "Нед",

    promptsTitle: "Един и същ AI модел. Коренно различен продукт.",
    promptsSub: "Точните термини и ясни стъпкови инструкции премахват аматьорските шаблони още от първия опит.",
    forkSharedLabel: "ОБЩА ЦЕЛ",
    forkSharedGoal: "Изгради бърз, конвертиращ SaaS или студиен сайт, който изглежда отличимо на десктоп и 390px мобилен екран, има безупречна тъмна тема и се класира в Google и AI търсене.",
    forkBadPill: "Неясен 1-редов промпт",
    forkBadQuote: "„Направи ми як модерен сайт с анимации, тъмен режим и SEO.“",
    forkBad1: "Стандартен лилав градиент под центриран шаблонен текст",
    forkBad2: "3 еднакви иконни кутии с празни клишета",
    forkBad3: "Бяло примигване при смяна на страници в тъмна тема",
    forkBad4: "390px хоризонтален скрол + неоптимизирани 4MB снимки",
    forkBad5: "Липсват JSON-LD Schema, OG карти и CSP хедъри",
    forkWinPill: "Стъпков продукционен промпт",
    forkWinQuote: "„Стъпка 1: 60-30-10 токени + zero-FOUC head boot. Стъпка 2: Атмосферен Hero + clamp(). Стъпка 3: 390px и 44px бутони. Стъпка 4: LCP < 1.8s, WCAG AA, JSON-LD @graph и CSP хедъри.“",
    forkWin1: "Минерална или дълбоко-синя повърхностна йерархия",
    forkWin2: "Концентрични рамки, фин grain и тактилен 60fps отговор",
    forkWin3: "Zero-FOUC тема + синхрон при Назад/Напред",
    forkWin4: "1.1s LCP, 0.00 CLS, проверен WCAG 2.2 AA контраст",
    forkWin5: "Пълно SEO/AIO/GEO + Vercel/Cloudflare security хедъри",

    catAll: "Всички (660)",
    catFrameworks: "Next.js / GSAP / 3D",
    catGraphic: "Графичен дизайн",
    catWeb: "Уеб и анимация",
    catUiux: "UI / UX и CRO",
    catSeo: "Техническо SEO",
    catAiSearch: "AIO / GEO / CEO",
    catAiWork: "Продукция и сигурност",
    catIcm: "One Folder / ICM",
    descGraphic: "Типография, кърнинг, CMYK/RGB/Pantone, Bleed, вектор срещу растер, film grain и оптично рамкиране.",
    descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions и Zero-FOUC.",
    descUiux: "Гещалт, закони на Фитс и Хик, WCAG 2.2 AA, Optimistic UI, Skeleton зареждане и конвертиращи форми.",
    descSeo: "Crawl/Index хигиена, Search Intent, тематични клъстери, свързана Schema JSON-LD @graph и Core Web Vitals.",
    descAiSearch: "AI Overviews, цитати в ChatGPT и Perplexity, достъп за OAI-SearchBot, Entity консистентност, llms.txt и SXO.",
    descAiWork: "CSP и HSTS хедъри, Brotli/Edge CDN кеширане, Vercel/Cloudflare DNS, GDPR аналитика и предаване.",

    labsTitle: "9 интерактивни визуални лаборатории",
    labsSub: "Всяка диаграма отговаря математически точно на реалните уеб и печатни стандарти. Движете плъзгачите, за да усетите занаята на живо.",
    tab1: "Типография и печат",
    tab2: "Box Model и мрежа",
    tab3: "60-30-10 и WCAG",
    tab4: "Гещалт и токени",
    tab5: "Търсене и CWV",
    tab6: "Flexbox срещу Grid",
    tab7: "Анимационни криви",
    tab8: "Йерархия и CRO",
    tab9: "OKLCH Генератор",
    lab1SampleHead: "Типография и ритъм",
    lab1SampleBody: "Оптималната ширина на ред (Measure) е между 55 и 75 знака (ch) с междуредие 1.55 до 1.65. Големите дисплейни заглавия изглеждат най-стегнато с тракинг от -0.02em до -0.04em.",
    lab1Size: "Размер на заглавие",
    lab1Tracking: "Тракинг (letter-spacing)",
    lab1Leading: "Междуредие (line-height)",
    lab1Measure: "Ширина на ред (Measure)",
    lab1Print1: "Дръж логата и текста вътре в зелената безопасна зона.",
    lab1Print2: "Разшири фона чак до външния 3mm bleed кант.",
    lab2Sizing: "box-sizing (сравни точната геометрия)",
    lab2Width: "Зададена ширина",
    lab2Padding: "Вътрешен отстъп (Padding)",
    lab2Border: "Рамка (Border)",
    lab2Margin: "Външно отстояние (Margin)",
    lab3PreviewTitle: "Баланс 60-30-10 и жив WCAG контраст",
    lab3PreviewDesc: "Основният текст (16px) изисква >= 4.5:1 контраст (WCAG AA). Пази акцента само за главните бутони.",
    lab3Cta: "10% Акцентен CTA",
    lab3Ratio: "КОНТРАСТ",
    lab3Presets: "60-30-10 готови палитри",
    lab3Preset1: "Минерален кобалт",
    lab3Preset2: "Тъмен шисти",
    lab3Preset3: "Ботанически",
    lab3Preset4: "Сигнален корал",
    lab3Ink: "Цвят на текст HEX",
    lab3Bg: "Цвят на фон HEX",
    lab4Prox: "Близост",
    lab4ProxD: "Само отстоянието групира елементите чисто без излишни тежки рамки.",
    lab4Sim: "Сходство",
    lab4SimD: "Еднаквият цвят и форма веднага показват обща функция или статус.",
    lab4Clos: "Затвореност (Каниза)",
    lab4ClosD: "Мозъкът сам вижда цяла форма, дори без начертана рамка.",
    lab4Cont: "Непрекъснатост",
    lab4ContD: "Погледът естествено следва плавната линия през оформлението и графиките.",
    lab4Fig: "Фигура / Фон",
    lab4FigD: "Силният тонален контраст изнася диалозите и картите ясно напред.",
    lab4Com: "Обща област",
    lab4ComD: "Лекият фонов тон групира елементите по-бързо от дебели бордери.",
    lab4Tokens: "3-слойна каскада от Design Tokens",
    lab4Fitts: "Закон на Фитс (размер за докосване)",
    lab5Info: "Информационна заявка",
    lab5Comm: "Търговско сравнение",
    lab5Trans: "Локално / Покупка",
    lab5SeoH: "Органично класиране",
    lab5AioH: "AI Overviews",
    lab5GeoH: "LLM цитати",
    lab5CeoH: "UX и конверсия",
    lab5CwvTitle: "Core Web Vitals (Точни прагове)",
    lab5Lcp: "LCP (Зареждане)",
    lab5Inp: "INP (Отзивчивост)",
    lab5Cls: "CLS (Стабилност)",
    lab6Title: "1D Flexbox срещу 2D CSS Grid",
    lab6Desc: "Използвай Flexbox за 1 ред (менюта, бутони); използвай CSS Grid за 2D Bento мрежи и архитектура на страницата.",
    lab6Between: "Flex: Разпределени",
    lab6Wrap: "Flex: Пренасяне",
    lab6Bento: "Grid: 7/5 Bento",
    lab6Col3: "Grid: 3 колони",
    lab6Gap: "Междинен отстъп (Gap)",
    lab7Linear: "Линейна (роботизирана: избягвай за UI)",
    lab7EaseIn: "Ease-In (усеща се мудно при клик)",
    lab7EaseOut: "Ease-Out (ясният UI стандарт)",
    lab7Spring: "Тактилна пружина",
    lab7Title: "Усети защо Ease-Out печели във всеки UI",
    lab7Desc: "И четирите точки стигат финала в една и съща милисекунда, но Ease-Out изглежда двойно по-бърз, защото реагира още на кадър 1.",
    lab7Dur: "Продължителност",
    lab7Btn: "Стартирай сравнението",
    lab8BeforeBtn: "Преди: Равнопоставен хаос",
    lab8AfterBtn: "След: Йерархия на Вон Ресторф",
    lab8Sub: "Един и същи текст и цени: сменя се само визуалната йерархия.",
    lab8Rec: "Препоръчан",
    lab8NoteBefore: "ПРЕДИ: Еднакви рамки, конкуриращи се елементи, нула фокус — посетителят се колебае и напуска.",
    lab8NoteAfter: "СЛЕД: Ясен контраст в мащаба, фокус върху основния план, сдържан 60-30-10 акцент.",
    lab9Title: "OKLCH генератор за светла и тъмна тема",
    lab9Desc: "Премести един ъгъл на цвета (Hue), за да получиш перцептивно балансирани светли, тъмни и акцентни CSS токени.",
    lab9Hue: "Основен ъгъл Hue (0-360°)",
    lab9Chroma: "Наситеност (Chroma)",
    lab9Copy: "Копирай CSS токените",
    lab9Copied: "CSS токените са копирани!",

    gateTitle: "Интерактивен Production Launch Gate",
    gateSub: "Отметни всички критерии, които сайтът ти вече покрива, и копирай автоматично генериран стъпков AI промпт само за липсващите звена.",
    gateScoreLabel: "ГОТОВНОСТ",
    gateCopyFix: "Копирай AI фикс промпт за неотметнатите",
    gateReset: "Изчисти списъка",
    gateReadyAll: "16/16 Готов за пускане!",
    gateCopiedPrefix: "Фикс промптът е копиран!",
    gateRemainingTpl: "{done}/{total} готови — остават {left}",
    gateTrackVisual: "Визия и тема",
    gateTrackSpeed: "Скорост и Vitals",
    gateTrackGeo: "SEO / AIO / GEO",
    gateTrackSec: "Сигурност и пускане",

    bpTitle: "30 продукционни AI промпта за сайтове",
    bpSub: "Ясни 5-стъпкови промптове за впечатляващи сайтове, Next.js + Tailwind v4, безплатния GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO и сигурност.",
    bpViewAll: "Отвори Prompt Studio (Всички 30 + Жива настройка)",
    promptsPageTitle: "30 продукционни AI промпта за сайтове",
    promptsPageLead: "Попълни детайлите на проекта си веднъж и всички 30 стъпкови промпта се обновяват на живо. Самите промптове остават на английски за максимална AI прецизност.",
    promptsSearchPh: "Търси стъпки: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
    varProjectLabel: "[PROJECT] Име",
    varNicheLabel: "[NICHE] Сфера",
    varAudienceLabel: "[AUDIENCE] Аудитория",
    varMoodLabel: "[MOOD] Визуален стил",
    varProjectPh: "напр. Atelier Solis",
    varNichePh: "напр. архитектурно студио",
    varAudiencePh: "напр. собственици на домове и фирми",
    varMoodPh: "напр. минерална хартия + кобалт",
    pCatAll: "Всички (30)",
    pCatBuild: "01. Архитектура и визия",
    pCatCraft: "02. Интерактивност и Motion",
    pCatStack: "03. Next.js / GSAP / 3D",
    pCatSpeed: "04. Скорост и Vitals",
    pCatUx: "05. Мобилни и WCAG AA",
    pCatSeo: "06. SEO / AIO / GEO",
    pCatLaunch: "07. Продукция и пускане",
    promptLangNote: "Английски промпт (оптимизиран за AI)",
    copyBtn: "Копирай промпта",
    copiedBtn: "Копирано!",
    emptyPrompts: "Няма намерени промптове за",

    gal1Title: "Графичен занаят и цветове",
    gal1Sub: "CMYK, Pantone, Bleed, оптична йерархия",
    gal2Title: "UI системи и интерактивност",
    gal2Sub: "Design Tokens, OKLCH, WCAG AA",
    gal3Title: "Пространство, мрежа и скорост",
    gal3Sub: "Subgrid, 60fps анимации, Core Web Vitals",

    matrixTitle: "Карта на търсенето: SEO, AIO, GEO, CEO и SXO",
    matrixSub: "Точните разлики между съвременните дисциплини и какво оптимизираш в реални сайтове.",
    thAcronym: "Абревиатура",
    thFullName: "Пълно име",
    thSurface: "Платформа",
    thOptimize: "Какво оптимизираш",
    thKpi: "Основен KPI",
    mxSeoOpt: "Crawl/Index хигиена, Core Web Vitals, On-Page структура, Schema JSON-LD, тематични клъстери и линкове.",
    mxSeoKpi: "Класиране, кликове, CTR",
    mxAioOpt: "Answer-First обобщения (40-60 думи) веднага под H2, чисти HTML списъци и E-E-A-T доказателства.",
    mxAioKpi: "AI Overview цитати",
    mxGeoOpt: "Проверими данни, HTML таблици за сравнение, Entity Schema (sameAs), AI ботове и /llms.txt.",
    mxGeoKpi: "Дял на LLM цитати",
    mxCeoOpt: "Системно експертно съдържание (Pillar + Cluster + интерактивни инструменти) за SEO и GEO.",
    mxCeoKpi: "Тематичен авторитет",
    mxSxoOpt: "Зареждане под 1.8s, ясен мобилен UI, леки форми и убедителна визуална йерархия.",
    mxSxoKpi: "Конверсия (%)",

    glossaryTitle: "Пълна енциклопедия: 660 термина и технологии",
    glossarySub: "Търси 660 реални понятия по графичен дизайн, Next.js App Router, GSAP, Tailwind v4, Three.js, дизайн системи, Supabase RLS, Stripe и SEO/AIO/GEO.",
    searchPlaceholder: "Търси 660 термина: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
    masteredLabel: "НАУЧЕНИ",
    loadMore: "Покажи още термини",
    showAll: "Покажи всички 660",
    practiceTag: "ПРАКТИКА / AI:",
    emptyTerms: "Няма намерени термини за",

    faqTitle: "Често задавани въпроси",
    faq1Q: "Трябва ли да пиша код, за да ползвам Plinta?",
    faq1A: "Не. Всеки термин, лаборатория и 5-стъпков промпт е написан за модерни дизайнери, които насочват AI инструменти (Antigravity, Claude, Cursor, Lovable, Bolt) без ръчно програмиране.",
    faq2Q: "Безплатен ли е и с отворен код ли е Plinta?",
    faq2A: "Да. Публикуван под MIT лиценз без платени стени, регистрации или API ключове. Всичко от скъпите курсове е събрано свободно тук.",
    faq3Q: "Защо самите AI промптове остават на английски?",
    faq3A: "Дори когато ползваш сайта на някой от 14-те езика, английските промптове гарантират най-точна работа на AI моделите с CSS, WCAG, SEO и security стандартите.",
    faq4Q: "Как работи живата настройка в Prompt Studio?",
    faq4A: "Отвори страницата AI Промптове, попълни Име, Сфера, Аудитория и Визуален стил веднъж и всички 30 промпта се обновяват на живо за копиране с 1 клик.",
    faq5Q: "Запазва ли Launch Gate моя прогрес?",
    faq5A: "Да. Отметките, научените термини, планът, темата и езикът се пазят локално в браузъра чрез localStorage без никакво следене.",
    faq6Q: "Работят ли промптовете с React, Next.js или чист HTML?",
    faq6A: "Да. Всяка стъпка обхваща универсални уеб стандарти: токени, концентрично рамкиране, Core Web Vitals, достъпност, Schema и HTTP сигурност за всеки стек.",

    resourcesTitle: "36 официални документации, дизайн системи и стандарти",
    resourcesSub: "Първична документация от Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare и W3C.",
    supportTitle: "Създавай и пускай по-добри сайтове безплатно",
    supportDesc: "Отворен визуален проект за модерни AI уеб дизайнери. Разгледай 30-те продукционни промпта, следвай 7-фазовия план или остави звезда в GitHub.",
    btnGithubRepo: "GitHub Хранилище",
    footerResources: "Ресурси",
    footerProject: "Проект",
    footerFaq: "Въпроси",
    footerTag: "Отворен 14-езичен визуален наръчник за модерни AI уеб дизайнери",
    footerLegal: "MIT лиценз · Нула следене · Нула платени стени",

    roadmapTitle: "Стъпка по стъпка 7-фазов учебен план",
    roadmapLead: "Ясна последователност, създадена за модерни AI дизайнери, които изграждат завършени продукционни проекти без ръчен код.",
    progressPlan: "ПРОГРЕС ПО ПЛАНА",
    errTitle: "HTTP 404: Страница извън мрежата",
    errDesc: "Този адрес не съществува. Чистата продукционна архитектура връща истински 404 статус със синхронизирана тема и ясен път обратно.",
    errBack: "Обратно към Plinta",

    nonBgNotice: "",

    auditBefore: [
      { k: "theme-fouc", d: "Бяло примигване при смяна на страници в тъмна тема", s: "FAIL", c: "chip-fail" },
      { k: "mobile-390-overflow", d: "Хоризонтален скролбар (+28px) на ширина 390px", s: "FAIL", c: "chip-fail" },
      { k: "lcp-hero-lazy", d: "Hero снимката ползва loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
      { k: "contrast-muted", d: "Контрастът на дребния текст е 3.2:1 (нужни са 4.5:1)", s: "WARN", c: "chip-warn" },
      { k: "missing-headers", d: "Липсва CSP или HSTS конфигурация за сигурност", s: "WARN", c: "chip-warn" }
    ],
    auditAfter: [
      { k: "theme-fouc", d: "Head boot скрипт + bfcache синхрон са активни", s: "PASS", c: "chip-pass" },
      { k: "mobile-390-overflow", d: "Нула преливане на 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
      { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
      { k: "contrast-muted", d: "Всички текстове и тъмни карти >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
      { k: "security-headers", d: "CSP, HSTS, X-Frame-Options и nosniff са готови", s: "PASS", c: "chip-pass" }
    ],

    gates: {
      g1: "Zero-FOUC скрипт за тема в <head> + bfcache pageshow синхрон",
      g2: "Дисциплинирани 60-30-10 токени и концентрични радиуси",
      g3: "Нула хоризонтален скрол на 390px/320px + 44px бутони",
      g4: "WCAG 2.2 AA контраст (>= 4.5:1) и видими :focus-visible рамки",
      g5: "Hero LCP снимката има fetchpriority='high' (без lazy-load)",
      g6: "Ясни width/height на снимките + метрично напаснати шрифтове (CLS 0)",
      g7: "Само GPU преходи (transform/opacity) + prefers-reduced-motion",
      g8: "Локални WOFF2 шрифтове + отложени (defer) JS скриптове",
      g9: "Уникални <title>, description, canonical и 1200x630 Open Graph",
      g10: "Свързана JSON-LD @graph схема (Organization + WebSite + FAQ)",
      g11: "Answer-First 40-60w H2 обобщения + HTML таблици за сравнение",
      g12: "robots.txt (конфигурирани AI ботове), sitemap.xml и /llms.txt",
      g13: "HTTP Security хедъри (CSP, HSTS, X-Frame-Options, nosniff)",
      g14: "Брандирана 404 страница + тествана форма с анти-спам honeypot",
      g15: "Нула изложени API ключове/.env файлове и чист .gitignore",
      g16: "Потвърден HTTPS SSL, GDPR аналитика и подаден Search Console"
    }
  }
};

;
/* --- js/i18n-locales-a.js --- */
/* ==========================================================================
   CRAFT ATLAS — LOCALE PACK A (DE / ES / FR / IT)
   Complete UI, Showcase, Cheat Sheet, Stories, Prompt Fork, 9 Labs,
   16 Launch Gates, 6 FAQs, Search Matrix, 30 Prompt Titles/Why, 7 Roadmap Phases.
   ========================================================================== */

(function () {
  window.CRAFT_I18N = window.CRAFT_I18N || {};

  Object.assign(window.CRAFT_I18N, {
    de: {
      /* Navigation & Common */
      skipLink: "Zum Inhalt springen",
      navAtlas: "Plinta",
      navGodMode: "God-Mode-Guide",
      navTools: "Tools (47)",
      navArticles: "Artikel",
      navHistory: "Geschichte",
      catArtSketch: "Kunst & Skizzen",
      catArch: "Architektur & Geschichte",
      catBackend: "Backend & Systeme",
      catDevops: "Sicherheit, Git & DevOps",
      catAiEng: "KI-Eng & Senior",
      eli5Tag: "STELL ES DIR VOR WIE:",
      lvlLabel: "LEVEL:",
      lvlAll: "Alle Level",
      lvlNewbie: "Einsteiger",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Visuelle Labore",
      navAiPrompts: "KI-Prompts",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glossar (660)",
      navRoadmap: "Lernplan",
      themeTitle: "Dunkles / Helles Design wechseln",
      chooseLangLabel: "Sprache wählen",
      menuLabel: "Menü",

      /* Hero */
      heroBadgeNew: "NEU",
      heroPill: "30 Schritt-für-Schritt-Prompts für produktionsreife Websites ->",
      heroTitle: "Der visuelle Handwerks-Atlas für KI-Webdesigner",
      heroLead: "Meistere 660 praxisnahe Begriffe aus Grafikdesign, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, Supabase/Stripe-Sicherheit und SEO/AIO/GEO – ganz ohne manuelles Coden.",
      heroCopyPill: "$ 1-Zeilen-Produktionsspezifikation kopieren",
      ctaLabs: "9 visuelle Labore öffnen",
      ctaPrompts: "30 Produktions-Prompts",
      ctaRoadmap: "Schritt-für-Schritt-Plan",
      ctaGlossary: "Zurück zum Glossar (660)",
      copiedShort: "Kopiert!",

      /* Hero Showcase */
      scTabTokens: "60-30-10-Tokens",
      scTabChecks: "Browser-Selbstcheck",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRODUKTIONSBEREIT",
      scTokTitle: "Mineralpapier + konzentrische Tiefe",
      scTokDesc: "Disziplinierte 60 % ruhige Grundfläche, 30 % erhöhte Kartenflächen und 10 % klarer Kobalt-Akzent verleihen Websites sowohl im hellen als auch im dunklen Design ruhige Autorität.",
      sw60: "60 % Basis",
      sw30: "30 % Fläche",
      sw10: "10 %",
      scKpiContrast: "Kontrast",
      scKpiRadii: "Radien",
      scKpiConcentric: "Konzentrisch",
      scKpiTheme: "Theme",
      scKpiZeroFouc: "Null FOUC",
      scChkTitle: "Jeden Viewport vor dem Launch prüfen",
      scChkDesc: "Gute KI-Regie endet nicht bei 1440px Desktop. Prüfe 768px Tablet, 390px Smartphone, Touch-Zielgrößen, Fokusringe und den Theme-Erhalt bei Zurück/Vorwärts-Navigation.",
      scChk1Desc: "0px horizontales Scrollen in allen Sektionen",
      scChk2Desc: "Alle Buttons & Links >= 44x44px",
      scChk3Desc: "Kein Aufblitzen beim Neuladen oder Zurück-Button",
      scVitTitle: "Ladezeit unter 2 Sekunden & null Layoutsprung",
      scVitDesc: "Kritische WOFF2-Subsets vorladen, fetchpriority=\"high\" für das LCP-Hero-Medium setzen, explizite width/height-Attribute vergeben und nur GPU-Compositor-Eigenschaften animieren.",
      scVitClsNote: "Null Versatz",
      scGeoTitle: "Bei Google ranken & in KI-Suchen zitiert werden",
      scGeoDesc: "Kombiniere Answer-First-Zusammenfassungen (40–60 Wörter) unter klaren H2-Überschriften mit semantischen Vergleichstabellen, verknüpften JSON-LD @graph-Entitäten, KI-Crawler-Regeln und /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Verknüpft",
      scGeoBots: "GEO-Bots",
      scGeoOpen: "Offen",
      scGeoIndex: "Index",
      scGeoAiReady: "KI-bereit",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Lesbare Text-Regel",
      cheat1Rule: "Mindestens 16px Schriftgröße, 1.55–1.65 Zeilenhöhe, maximal 65 Zeichen pro Zeile.",
      cheat2Label: "WCAG-Kontrastminimum",
      cheat2Rule: "Fließtext erreicht 4.5:1 Kontrast; große Überschriften und Icons erreichen 3:1.",
      cheat3Label: "Fitts-Touchziel mobil",
      cheat3Rule: "Jeder Button, Chip und Navigationslink ist mobil mindestens 44px hoch.",
      cheat4Label: "GPU-Ease-Out-Motion",
      cheat4Rule: "Nur transform und opacity mit ease-out animieren; Layout-Verschiebungen verbieten.",
      cheat5Label: "Produktions-Speed-Standard",
      cheat5Rule: "Hero lädt schnell (LCP), null Sprung (CLS 0), sofortiger Klick (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Der Unterschied zwischen generischer KI-Ausgabe und Produktions-Handwerk",
      storiesSub: "Klicke auf die interaktiven Schalter in jeder Karte, um zu sehen, wie diszipliniertes Engineering Optik, Geschwindigkeit und Conversion verändert.",
      story1Title: "Versteckte Optik- & Theme-Bugs vor den Nutzern abfangen",
      story1Desc: "Rohe KI-Entwürfe hinterlassen oft weißes Aufblitzen beim Seitenwechsel, 390px-Überläufe, träge Hero-Bilder und schwachen Kontrast. Schalte unten zwischen Runde 1 und dem Produktions-Fix um.",
      storyAuditHead: "Browser- & Theme-Checks",
      storyAuditBtnFix: "Produktions-Fix ausführen ->",
      storyAuditBtnRaw: "Runde-1-Mängel anzeigen",
      storyAuditR1: "Runde 1 (Rohe KI-Ausgabe)",
      storyAuditR2: "Runde 2 (Behoben)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Geschwindigkeit & visuelle Hierarchie vervielfachen Conversions",
      story2Desc: "Jede eingesparte Sekunde beim Largest Contentful Paint und jeder vermiedene Layoutsprung steigert die mobile Verweildauer. Vergleiche ein schweres Template mit einem schlanken Produktions-Build.",
      storyPerfBtnUnopt: "Unoptimiertes Template vergleichen",
      storyPerfBtnOpt: "Produktions-Optimierung anwenden ->",
      storyPerfHead: "Produktions-Telemetrie",
      storyPerfSub: "7-Tage-Felddaten Mobil",
      kpiLcpSpeed: "LCP-Tempo",
      kpiClsShift: "CLS-Versatz",
      kpiConversion: "Conversion",
      dayMon: "Mo", dayTue: "Di", dayWed: "Mi", dayThu: "Do", dayFri: "Fr", daySat: "Sa", daySun: "So",

      /* Prompt Fork Comparison */
      promptsTitle: "Gleiches KI-Modell. Völlig anderes Produkt.",
      promptsSub: "Präzises Fachvokabular und klare Schritt-für-Schritt-Anweisungen verhindern Amateur-Templates schon im allerersten Durchlauf.",
      forkSharedLabel: "GEMEINSAMES ZIEL",
      forkSharedGoal: "Eine schnelle, konversionsstarke SaaS- oder Studio-Website bauen, die auf Desktop und 390px Mobil unverwechselbar wirkt, makellosen Dark Mode beherrscht und bei Google sowie in KI-Suchen rankt.",
      forkBadPill: "Vager 1-Zeilen-Prompt",
      forkBadQuote: "„Bau mir eine coole moderne Website mit Animationen, Dark Mode und SEO.“",
      forkBad1: "Standard-Lila-Indigo-Verlauf hinter zentriertem Phrasen-Text",
      forkBad2: "3 identische Icon-Boxen mit austauschbaren Buzzwords",
      forkBad3: "Weißes Aufblitzen beim Seitenwechsel im Dark Mode",
      forkBad4: "390px-Überlauf auf Mobilgeräten + unoptimierte 4-MB-Bilder",
      forkBad5: "Fehlendes JSON-LD Schema, fehlende OG-Karten und keine CSP-Header",
      forkWinPill: "Schritt-für-Schritt-Produktions-Prompt",
      forkWinQuote: "„Schritt 1: 60-30-10-Tokens + Zero-FOUC Head-Boot. Schritt 2: Atmosphärischer Hero + clamp()-Typo. Schritt 3: 390px & 44px Touchziele. Schritt 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP-Header.“",
      forkWin1: "Kuratiertes Mineralpapier- oder Obsidian-Flächensystem",
      forkWin2: "Konzentrische Rahmen, dezentes Filmkorn, taktiles 60fps-Feedback",
      forkWin3: "Zero-FOUC-Theme + nahtlose Back/Forward-Cache-Synchronisation",
      forkWin4: "1.1s LCP, 0.00 CLS, geprüfter WCAG 2.2 AA-Kontrast",
      forkWin5: "Vollständiges SEO/AIO/GEO + Vercel/Cloudflare-Sicherheitsheader",

      /* Disciplines */
      catAll: "Alle (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Grafikdesign",
      catWeb: "Web & Motion",
      catUiux: "UI / UX & CRO",
      catSeo: "Technisches SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produktion & Sicherheit",
      catIcm: "Workspace / ICM",
      descGraphic: "Typografie, Kerning, CMYK/RGB/Pantone, Beschnittzugabe, Vektor vs. Raster, Filmkorn und optische Rahmung.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions und Zero-FOUC.",
      descUiux: "Gestaltpsychologie, Fitts- & Hick-Gesetz, WCAG 2.2 AA, Optimistic UI, Skeleton-Loader und konversionsstarke Formulare.",
      descSeo: "Crawl-/Index-Hygiene, Suchintention, Topic Cluster, verknüpftes Schema JSON-LD @graph und Core Web Vitals.",
      descAiSearch: "AI Overviews, Zitate in ChatGPT & Perplexity, OAI-SearchBot-Freigabe, Entity-Konsistenz, llms.txt und SXO.",
      descAiWork: "CSP- & HSTS-Sicherheitsheader, Brotli/Edge-CDN-Caching, Vercel/Cloudflare-DNS, DSGVO-Analyse und Übergabe.",

      /* 9 Visual Labs */
      labsTitle: "9 interaktive visuelle Labore",
      labsSub: "Jedes Diagramm folgt exakt den realen Web- und Druckspezifikationen. Bewege die Regler und wechsle Presets, um Handwerk live zu spüren.",
      tab1: "Typo & Druck",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Suche & CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Motion-Kurven",
      tab8: "Hierarchie & CRO",
      tab9: "OKLCH-Generator",
      lab1SampleHead: "Typografie & Rhythmus",
      lab1SampleBody: "Die optimale Zeilenlänge (Measure) liegt zwischen 55 und 75 Zeichen (ch) bei 1.55 bis 1.65 Zeilenhöhe. Große Display-Headlines wirken mit -0.02em bis -0.04em Laufweite sauber verdichtet.",
      lab1Size: "Display-Größe",
      lab1Tracking: "Laufweite (letter-spacing)",
      lab1Leading: "Zeilenabstand (line-height)",
      lab1Measure: "Zeilenbreite (Measure)",
      lab1Print1: "Logos und Text innerhalb der grünen Sicherheitszone halten.",
      lab1Print2: "Hintergründe bis in den äußeren 3-mm-Beschnitt ziehen.",
      lab2Sizing: "box-sizing (exakte Geometrie vergleichen)",
      lab2Width: "Definierte Breite",
      lab2Padding: "Innenabstand (Padding)",
      lab2Border: "Rahmen (Border)",
      lab2Margin: "Außenabstand (Margin)",
      lab3PreviewTitle: "60-30-10-Balance & Live-WCAG-Kontrast",
      lab3PreviewDesc: "Fließtext (16px) benötigt >= 4.5:1 Kontrast (WCAG AA). Reserviere die Akzentfarbe strikt für primäre CTAs.",
      lab3Cta: "10 % Akzent-CTA",
      lab3Ratio: "KONTRASTVERHÄLTNIS",
      lab3Presets: "60-30-10-Farbpresets",
      lab3Preset1: "Mineral-Kobalt",
      lab3Preset2: "Obsidian-Dunkel",
      lab3Preset3: "Botanisch",
      lab3Preset4: "Signal-Koralle",
      lab3Ink: "Textfarbe HEX",
      lab3Bg: "Hintergrund HEX",
      lab4Prox: "Nähe",
      lab4ProxD: "Abstand allein gruppiert Elemente sauber, ohne alles in schwere Rahmen zu zwängen.",
      lab4Sim: "Ähnlichkeit",
      lab4SimD: "Gleiche Farbe und Form signalisieren sofort eine gemeinsame Funktion oder einen Status.",
      lab4Clos: "Geschlossenheit (Kanizsa)",
      lab4ClosD: "Das Gehirn ergänzt eine vollständige Form, selbst wenn keine Umrandung gezeichnet ist.",
      lab4Cont: "Fortsetzung",
      lab4ContD: "Das Auge folgt automatisch glatten Blicklinien über Layouts und Diagramme hinweg.",
      lab4Fig: "Figur / Grund",
      lab4FigD: "Starke tonale Trennung hebt Dialoge und primäre Karten sauber nach vorn.",
      lab4Com: "Gemeinsamer Bereich",
      lab4ComD: "Eine dezente Hintergrundtönung gruppiert schneller als dicke Rahmenlinien.",
      lab4Tokens: "3-stufige Design-Token-Kaskade",
      lab4Fitts: "Fittssches Gesetz (Touchziel)",
      lab5Info: "Informationssuche",
      lab5Comm: "Kommerzieller Vergleich",
      lab5Trans: "Lokal / Sofortkauf",
      lab5SeoH: "Organisch ranken",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM-Zitate",
      lab5CeoH: "UX & Conversion",
      lab5CwvTitle: "Core Web Vitals (Exakte Schwellenwerte)",
      lab5Lcp: "LCP (Ladezeit)",
      lab5Inp: "INP (Reaktion)",
      lab5Cls: "CLS (Stabilität)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Nutze Flexbox für einachsige Leisten und Button-Reihen; nutze CSS Grid für 2D-Bento-Layouts und Seitenarchitektur.",
      lab6Between: "Flex: Verteilt",
      lab6Wrap: "Flex: Umbruch",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Spalten",
      lab6Gap: "Container-Abstand (Gap)",
      lab7Linear: "Linear (roboterhaft: im UI meiden)",
      lab7EaseIn: "Ease-In (wirkt beim Klick träge)",
      lab7EaseOut: "Ease-Out (klarer UI-Standard)",
      lab7Spring: "Taktiles Feder-Überschwingen",
      lab7Title: "Warum Ease-Out in jedem UI gewinnt",
      lab7Desc: "Alle 4 Punkte erreichen das Ziel in derselben Millisekunde, doch Ease-Out wirkt sofort reaktiv, weil es ab Frame 1 voll beschleunigt.",
      lab7Dur: "Übergangsdauer",
      lab7Btn: "Rennen starten (Kurven vergleichen)",
      lab8BeforeBtn: "Vorher: Gleichförmiges Chaos",
      lab8AfterBtn: "Nachher: Von-Restorff-Hierarchie",
      lab8Sub: "Identischer Text & Preise: Nur die visuelle Hierarchie ändert sich.",
      lab8Rec: "Empfohlen",
      lab8NoteBefore: "VORHER: Gleiche Gewichtung, konkurrierende Rahmen, kein Fokus – Besucher zögern (Hicksches Gesetz) und springen ab.",
      lab8NoteAfter: "NACHHER: Klare Größenkontraste, Von-Restorff-Fokusstufe, disziplinierter 60-30-10-Akzent und schnell erfassbare Ergebnisse.",
      lab9Title: "OKLCH Hell- & Dunkel-Token-Generator",
      lab9Desc: "Verschiebe einen Farbton-Winkel (Hue), um sofort wahrnehmungsbalancierte helle Papier-, dunkle Obsidian- und lebendige Akzent-CSS-Tokens zu erzeugen.",
      lab9Hue: "Marken-Farbton Hue (0–360°)",
      lab9Chroma: "Akzent-Chroma (Farbkraft)",
      lab9Copy: "Helle & dunkle CSS-Tokens kopieren",
      lab9Copied: "CSS-Tokens kopiert!",

      /* Launch Gate */
      gateTitle: "Interaktives Produktions-Launch-Gate",
      gateSub: "Hake jeden technischen Prüfpunkt ab, den deine Website bereits erfüllt. Kopiere danach einen automatisch erzeugten Schritt-für-Schritt-KI-Prompt für genau die offenen Lücken.",
      gateScoreLabel: "LAUNCH-SCORE",
      gateCopyFix: "KI-Fix-Prompt für offene Punkte kopieren",
      gateReset: "Checkliste zurücksetzen",
      gateReadyAll: "16/16 Bereit zum Launch!",
      gateCopiedPrefix: "Fix-Prompt kopiert!",
      gateRemainingTpl: "{done}/{total} bestanden — noch {left} offen",
      gateTrackVisual: "Optik & Theme",
      gateTrackSpeed: "Tempo & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Sicherheit & Launch",

      /* Prompts Studio */
      bpTitle: "30 produktionsreife Website-Prompts",
      bpSub: "Klare, nummerierte 5-Schritt-Prompts für beeindruckende Websites, Next.js + Tailwind v4, kostenloses GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO und Sicherheitsheader.",
      bpViewAll: "Prompt-Studio öffnen (Alle 30 + Live-Customizer)",
      promptsPageTitle: "30 Produktions-KI-Prompts für Websites",
      promptsPageLead: "Trage deine Projektdaten unten einmalig ein – alle 30 Schritt-für-Schritt-Blueprints aktualisieren sich live. Die Prompt-Texte bleiben für höchste KI-Präzision auf Englisch.",
      promptsSearchPh: "Schritte suchen: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Name",
      varNicheLabel: "[NICHE] Branche",
      varAudienceLabel: "[AUDIENCE] Zielgruppe",
      varMoodLabel: "[MOOD] Visueller Stil",
      varProjectPh: "z. B. Atelier Solis",
      varNichePh: "z. B. Boutique-Architekturbüro",
      varAudiencePh: "z. B. Bauherren & Gründer",
      varMoodPh: "z. B. architektonisches Mineralpapier + Kobalt",
      pCatAll: "Alle (30)",
      pCatBuild: "01. Beeindruckender Build",
      pCatCraft: "02. Interaktion & Motion",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Tempo & Vitals",
      pCatUx: "05. Mobil & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produktion & Launch",
      promptLangNote: "Englischer Prompt (KI-optimiert)",
      copyBtn: "Prompt kopieren",
      copiedBtn: "Kopiert!",
      emptyPrompts: "Keine Prompt-Blueprints gefunden für",

      /* Gallery */
      gal1Title: "Grafikhandwerk & Farbsysteme",
      gal1Sub: "CMYK, Pantone, Beschnitt, optische Hierarchie",
      gal2Title: "UI-Systeme & interaktives Handwerk",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Raum, Raster & Geschwindigkeit",
      gal3Sub: "Subgrid, 60fps Motion, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Moderne Such-Matrix: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Die genauen Unterschiede zwischen Such- und Conversion-Disziplinen und was du auf Produktions-Websites optimierst.",
      thAcronym: "Kürzel",
      thFullName: "Vollständiger Name",
      thSurface: "Plattform",
      thOptimize: "Was du optimierst",
      thKpi: "Kern-KPI",
      mxSeoOpt: "Crawl-/Index-Hygiene, Core Web Vitals, On-Page-Hierarchie, Schema JSON-LD, Topic Cluster und Backlinks.",
      mxSeoKpi: "Rankings, Klicks, CTR",
      mxAioOpt: "Answer-First-Zusammenfassungen (40–60 Wörter) direkt unter H2-Überschriften, saubere HTML-Listen und E-E-A-T-Belege.",
      mxAioKpi: "AI-Overview-Zitate",
      mxGeoOpt: "Prüfbare Kennzahlen, HTML-Vergleichstabellen, Entity Schema (sameAs), KI-Retrieval-Bots und /llms.txt.",
      mxGeoKpi: "LLM Share of Voice",
      mxCeoOpt: "Systematisches Experten-Publishing (Pillar + Cluster + interaktive Tools) für SEO und GEO zugleich.",
      mxCeoKpi: "Thematische Autorität",
      mxSxoOpt: "Ladezeit unter 1.8s, präzises mobiles UI, reibungsarme Formulare und klare visuelle Hierarchie.",
      mxSxoKpi: "Conversion-Rate (%)",

      /* Encyclopedia */
      glossaryTitle: "Vollständige Enzyklopädie: 660 Handwerks- & Stack-Begriffe",
      glossarySub: "Durchsuche 660 echte Konzepte aus Grafikdesign, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech-Designsystemen, Supabase RLS, Stripe und SEO/AIO/GEO.",
      searchPlaceholder: "660 Begriffe durchsuchen: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "GEMEISTERT",
      loadMore: "Weitere Begriffe laden",
      showAll: "Alle 660 anzeigen",
      practiceTag: "PRAXIS / KI:",
      emptyTerms: "Keine passenden Begriffe gefunden für",

      /* FAQs */
      faqTitle: "Häufige Fragen",
      faq1Q: "Muss ich Code schreiben können, um Plinta zu nutzen?",
      faq1A: "Nein. Jeder Begriff, jedes visuelle Labor und jeder 5-Schritt-Prompt richtet sich an moderne Designer, die KI-Tools (Antigravity, Claude, Cursor, Lovable, Bolt) ohne manuelles Programmieren anleiten.",
      faq2Q: "Ist Plinta 100 % kostenlos und Open Source?",
      faq2A: "Ja. Veröffentlicht unter der MIT-Lizenz ohne Paywalls, ohne Login und ohne API-Schlüssel. Alles aus teuren Designkursen ist hier offen dokumentiert.",
      faq3Q: "Warum bleiben die KI-Prompts selbst auf Englisch?",
      faq3A: "Auch wenn du die Oberfläche in einer der 14 Sprachen nutzt, sorgen präzise englische Prompt-Vorlagen dafür, dass KI-Coding-Modelle CSS-, WCAG-, SEO- und Sicherheitsvorgaben maximal genau umsetzen.",
      faq4Q: "Wie funktioniert der Customizer im Prompt-Studio?",
      faq4A: "Öffne die Seite KI-Prompts, trage einmalig Projektname, Branche, Zielgruppe und visuellen Stil ein – sofort aktualisieren sich alle 30 Produktions-Blueprints live zum 1-Klick-Kopieren.",
      faq5Q: "Speichert das Launch Gate meinen Fortschritt?",
      faq5A: "Ja. Deine Checkliste, gemeisterten Begriffe, Lernplan-Aufgaben, Theme-Wahl und Sprache bleiben lokal per localStorage im Browser gespeichert – ganz ohne Tracking.",
      faq6Q: "Funktionieren die Prompts mit React, Next.js oder reinem HTML?",
      faq6A: "Ja. Jeder Schritt vermittelt universelles Web-Handwerk: Tokens, konzentrisches Layout, Core Web Vitals, Barrierefreiheit, verknüpftes Schema und HTTP-Sicherheitsheader für jeden Stack.",

      /* Resources & Footer */
      resourcesTitle: "36 offizielle Dokumentationen, Designsysteme & offene Standards",
      resourcesSub: "Primärdokumentation von Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare und W3C.",
      supportTitle: "Bessere Websites kostenlos bauen & launchen",
      supportDesc: "Open-Source-Wissen zu visuellem Handwerk für moderne KI-Webdesigner. Entdecke alle 30 Produktions-Prompts, verfolge den 7-Phasen-Lernplan oder vergib einen Stern auf GitHub.",
      btnGithubRepo: "GitHub-Repository",
      footerResources: "Ressourcen",
      footerProject: "Projekt",
      footerFaq: "Häufige Fragen",
      footerTag: "Offenes 14-sprachiges visuelles Nachschlagewerk für moderne KI-Webdesigner",
      footerLegal: "MIT-Lizenz · Null Tracking · Keine Paywalls",

      /* Roadmap & 404 */
      roadmapTitle: "7-Phasen-Lernplan Schritt für Schritt",
      roadmapLead: "Folge der klaren Lernsequenz für moderne KI-gestützte Designer, die komplette Produktionsprojekte ohne manuelles Coden ausliefern.",
      progressPlan: "LERNFORTSCHRITT",
      errTitle: "HTTP 404: Seite außerhalb des Rasters",
      errDesc: "Diese URL existiert nicht. Saubere Produktions-Architektur liefert einen echten 404-Status mit sofortiger Theme-Parität und klaren Wegen zurück auf die Website.",
      errBack: "Zurück zu Plinta",

      nonBgNotice: "Hinweis: Die Benutzeroberfläche, die 9 Labore, das Launch Gate, die FAQs, Prompt-Titel/Erklärungen sowie die Phasenübersicht des Lernplans sind vollständig auf Deutsch. Die technischen Prompt-Templates und die 660 Fachdefinitionen im Glossar bleiben bewusst im präzisen internationalen Englisch.",

      /* Dynamic Audit Rows (Story 1) */
      auditBefore: [
        { k: "theme-fouc", d: "Weißes Aufblitzen beim Seitenwechsel im Dark Mode", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Horizontaler Scrollbalken (+28px) bei 390px Breite", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero-Bild nutzt loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Kontrast bei gedämpften Hinweistexten nur 3.2:1 (nötig: 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Keine CSP- oder HSTS-Sicherheitsheader konfiguriert", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Head-Boot-Script + bfcache-Synchronisation aktiv", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Null Überlauf bei 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2-Preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Alle Texte & dunklen Flächen >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff einsatzbereit", s: "PASS", c: "chip-pass" }
      ],

      /* 16 Launch Gates */
      gates: {
        g1: "Zero-FOUC Dark/Light-Boot-Script im <head> + bfcache pageshow-Sync",
        g2: "Disziplinierte 60-30-10-Farbtokens & konzentrische Eckenradien",
        g3: "Null horizontaler Überlauf bei 390px und 320px + 44px Touchziele",
        g4: "WCAG 2.2 AA-Kontrast (>= 4.5:1) & sichtbare :focus-visible-Ringe",
        g5: "Hero-LCP-Bild nutzt fetchpriority='high' (niemals lazy-loaded)",
        g6: "Explizite width/height auf allen Bildern & metrisch angepasste Font-Fallbacks (CLS 0)",
        g7: "Reine GPU-Übergänge (transform/opacity) + prefers-reduced-motion",
        g8: "Selbst gehostete WOFF2-Subsets + verzögerte (defer) JS-Scripts",
        g9: "Einzigartige <title>, <meta description>, Canonical & 1200x630 Open Graph",
        g10: "Verknüpftes JSON-LD @graph-Schema (Organization + WebSite + FAQ)",
        g11: "Answer-First H2-Zusammenfassungen (40–60 Wörter) + semantische HTML-Vergleichstabellen",
        g12: "robots.txt (KI-Suchbots konfiguriert), sitemap.xml & /llms.txt",
        g13: "HTTP-Sicherheitsheader (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Gebrandete 404-Seite + getestetes Kontaktformular mit Honeypot-Spamschutz",
        g15: "Keine offengelegten API-Keys/.env-Dateien & saubere .gitignore",
        g16: "HTTPS-SSL geprüft, datenschutzfreundliche Analyse & Search Console eingereicht"
      },

      prompts: {
        p01: {
          title: "Komplette Flaggschiff-Website Schritt für Schritt (Agentur-Niveau)",
          why: "Eine klare 5-Schritt-Blaupause, die jeden KI-Coding-Agenten vom leeren Ordner zu einer stimmigen Website in Galeriequalität führt – ohne generischen Template-Ballast."
        },
        p02: {
          title: "Atmosphärischer Hero-Bereich mit gerahmter Live-Vorschau",
          why: "Die ersten 3 Sekunden entscheiden. Kombiniert einen fein texturierten Horizontverlauf, präzise Typografie, schwebende Glass-Navigation und eine interaktive Vorschau."
        },
        p03: {
          title: "Fehlerfreie Light- & Dark-Theme-Architektur (Zero-FOUC)",
          why: "Beseitigt Theme-Flackern bei Seitenwechseln, Browser-Zurück-Cache (bfcache) und fehlerhaft eingefärbten SVG-Grafiken dauerhaft."
        },
        p04: {
          title: "Markanter monumentaler Footer mit atmosphärischem Lichtakzent",
          why: "Verwandelt das Seitenende in einen einprägsamen redaktionellen Abschluss mit klarer Navigation, Handlungsimpuls und breiter Marken-Wortmarke."
        },
        p05: {
          title: "Alternierende Card-in-Card-Story-Sektionen mit Live-Interaktion",
          why: "Ersetzt öde Textblöcke durch abwechselnde 50/50-Karten mit interaktiven Mini-UIs, Live-Schaltern und konzentrischer Hardware-Rahmung."
        },
        p06: {
          title: "Taktile 60fps Mikro-Interaktionen & GPU-Scroll-Choreografie",
          why: "Verleiht Buttons, Tabs, Popovers und Scroll-Einblendungen direkte Hardware-Reaktionsfähigkeit auf GPU-Layern inklusive Reduced-Motion-Schutz."
        },
        p07: {
          title: "Interaktives Vorher/Nachher-Vergleichsmodul mit Verzweigung",
          why: "Schafft einen glasklaren visuellen Beweis (von einem Ausgangspunkt in Amateur- vs. Produktionsqualität), der Kunden sofort überzeugt."
        },
        p08: {
          title: "Interaktiver Live-Rechner / Micro-Tool-Baustein",
          why: "Baut ein sofort nutzbares interaktives Widget ohne Anmeldung (Rechner, Konfigurator, Visualizer), das Verweildauer und Verlinkungen deutlich steigert."
        },
        p09: {
          title: "Core Web Vitals Optimierung: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimiert Ladetempo, Interaktivität und Layoutstabilität systematisch auf 95–100 Punkte im mobilen Lighthouse-Test."
        },
        p10: {
          title: "Selbst gehostete WOFF2-Typografie & fluide Größenskala",
          why: "Beseitigt Latenzen durch Drittanbieter-Server, DSGVO-Risiken und Textsprünge beim Laden durch metrisch abgestimmte Fallbacks."
        },
        p11: {
          title: "Responsive Medien-Pipeline (AVIF/WebP, srcset, Video-Poster)",
          why: "Verhindert übergroße Multi-Megabyte-Payloads durch moderne Bildformate, passende srcset-Breiten und leichtgewichtige Video-Vorschaubilder."
        },
        p12: {
          title: "Konsequente Code-Diät & Entfernung ungenutzter Abhängigkeiten",
          why: "Entfernt ungenutztes CSS, überladene Pakete und redundante DOM-Wrapper, damit das Frontend schlank, schnell und wartbar bleibt."
        },
        p13: {
          title: "Präzisions-Überholung für 390px & 320px Mobil-Viewports",
          why: "Stellt sicher, dass jede Sektion, Tabelle, Kopfzeile und jedes Modal auf 390px- und 320px-Smartphones ohne horizontales Abschneiden sitzt."
        },
        p14: {
          title: "Vollständiger WCAG 2.2 AA-Barrierefreiheits- & Tastatur-Feinschliff",
          why: "Härtet Kontraste, Tastaturführung, ARIA-Zustände, Fokus-Management und semantische Landmarks für ein sauberes WCAG 2.2 AA-Audit."
        },
        p15: {
          title: "Konversionsstarke Texte & reibungsfreie Funnel-Optimierung (CRO)",
          why: "Streicht hohle KI-Floskeln, schärft das Nutzenversprechen, ordnet CTA-Hierarchien und beseitigt Reibung in Lead- und Anmeldeformularen."
        },
        p16: {
          title: "Saubere Randzustände: Loading-Skeletons, Leer, Fehler & 404",
          why: "Poliert jeden realen Randzustand – Lade-Platzhalter, leere Suchergebnisse, Formularfehler und eine gebrandete 404-Seite – bis ins Detail."
        },
        p17: {
          title: "Technisches SEO, Meta-Tags, Open Graph & Sitemap-Setup",
          why: "Sorgt für saubere Indexierbarkeit, eindeutige Titles/Descriptions, Canonicals, 1200x630-Social-Cards, robots.txt und XML-Sitemaps."
        },
        p18: {
          title: "Verknüpfte Entity JSON-LD Schema (@graph)-Architektur",
          why: "Erstellt einen fehlerfreien, vernetzten Schema.org JSON-LD @graph aus Marke, Website, Angeboten und FAQs für Google und KI-Systeme."
        },
        p19: {
          title: "GEO- & AIO-Struktur für Zitate in ChatGPT, Perplexity & Gemini",
          why: "Strukturiert Überschriften, Answer-First-Absätze, Vergleichstabellen, Bot-Freigaben und /llms.txt für präzise KI-Zitierungen."
        },
        p20: {
          title: "Saubere Mehrsprachigkeit (i18n) ohne unübersetzte Reste",
          why: "Verbindet ein zentrales UI-Wörterbuch mit Sprachmenü, gespeicherter Präferenz, Live-DOM-Update und lückenloser Übersetzung."
        },
        p21: {
          title: "Produktions-Sicherheitsheader & Caching (Vercel / Cloudflare)",
          why: "Erstellt direkt einsetzbare HTTP-Sicherheitsheader (CSP, HSTS, X-Frame) und unveränderliche Edge-Caching-Regeln für A+-Bewertungen."
        },
        p22: {
          title: "Produktionsreifes Kontaktformular (Validierung, Spamschutz, Zustellung)",
          why: "Verwandelt statische Formulare in einen zuverlässigen Anfragekanal mit barrierefreier Prüfung, Honeypot-Schutz und Server-Zustellung."
        },
        p23: {
          title: "Schonungsloses Pre-Launch-Audit & direkter Bugfix-Durchlauf",
          why: "Zwingt die KI, ohne Schmeichelei jede Datei auf echte Mängel zu prüfen, Bugs nach Schweregrad zu ordnen und kritische Fehler sofort zu beheben."
        },
        p24: {
          title: "Live-Deployment, Domain-DNS, DSGVO-Analyse & Kundenübergabe",
          why: "Liefert einen kompletten Go-Live-Leitfaden für Git, Vercel/Cloudflare, DNS/SSL, cookiefreie Analyse und verständliche Kunden-Dokumentation."
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 Produktionsarchitektur",
          why: "Folgt der offiziellen Next.js 15/16- und Tailwind-v4-Architektur: Server Components als Standard, next/font, next/image, Metadata API und next/og."
        },
        p26: {
          title: "Kostenlose GSAP-Suite (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Choreografiert hochwertige ScrollTrigger-, SplitText- und Flip-Animationen im Takt mit Lenis – sauber gekapselt in gsap.context() und matchMedia()."
        },
        p27: {
          title: "Three.js / R3F interaktiver 3D-Hero (Draco, KTX2 & null VRAM-Leaks)",
          why: "Bringt flüssige interaktive 3D-Szenen mit Draco/KTX2-Kompression, begrenzter Pixel-Ratio, On-Demand-Rendering, dispose() und WebP-Fallback."
        },
        p28: {
          title: "Supabase Postgres RLS + idempotente Stripe-Webhooks & Resend",
          why: "Sichert SaaS-Authentifizierung, Row Level Security, signaturgeprüfte Stripe-Abrechnungswebhooks und authentifizierten Transaktionsversand ab."
        },
        p29: {
          title: "Big-Tech- & Senior-Craft-Feinschliff (C.R.A.P., 8px-Raster & Edge Cases)",
          why: "Wendet die Qualitätsmaßstäbe von Apple HIG, Stripe und Linear an: striktes 4/8px-Raster, mehrstufige Schatten, Tabellenziffern und Extremfälle."
        },
        p30: {
          title: "Playwright E2E, Visual Regression & GitHub Actions CI/CD-Pipeline",
          why: "Automatisiert End-to-End-Tests über 1440px, 768px und 390px, Screenshot-Vergleiche, axe-Barrierefreiheit und Quality Gates vor jedem Deploy."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Wochen 1 bis 2",
          title: "Grundlagen von visuellem Handwerk & Grafikdesign",
          summary: "Bevor du Software-Tricks oder Trends jagst, meistere die fünf zeitlosen Säulen: Typografie, Hierarchie, Rastersysteme, Farbe und Negativraum. Sie gelten für Plakate, Markenidentitäten, Mobile-Apps und Websites gleichermaßen."
        },
        "phase-2": {
          weeks: "Wochen 3 bis 4",
          title: "UI-Design, Auto Layout, Komponenten & Designsysteme",
          summary: "Wechsle von statischen Einzelbildern zur systematischen Interface-Entwicklung. Beherrsche das 8px-Raumraster, Design Tokens, interaktive Komponentenzustände und WCAG-Kontrastprüfungen."
        },
        "phase-3": {
          weeks: "Wochen 5 bis 6",
          title: "UX-Psychologie, Informationsarchitektur & Usability-Tests",
          summary: "Das unterscheidet reine Dekorateure von gefragten Produktdesignern. Verstehe menschliche Entscheidungspsychologie, reibungsfreie Nutzerflüsse, heuristische Audits und echte Usability-Tests."
        },
        "phase-4": {
          weeks: "Wochen 7 bis 8",
          title: "Web-Architektur, HTML/CSS-Verständnis, Motion & Performance",
          summary: "Auch als spezialisierter Designer vervielfacht sich dein Marktwert, wenn du semantisches HTML, das CSS Box Model, Grid/Flexbox, fluide clamp()-Typografie und Core Web Vitals beherrschst."
        },
        "phase-5": {
          weeks: "Wochen 9 bis 10",
          title: "Komplette SEO-Meisterschaft: Technisch, On-Page & Off-Page",
          summary: "Verstehe, wie Suchmaschinen Seiten crawlen, rendern, indexieren und ranken. Eine wunderschöne Website ohne organische Sichtbarkeit ist eine Werbetafel in der Wüste."
        },
        "phase-6": {
          weeks: "Wochen 11 bis 12",
          title: "AIO, GEO, CEO / SXO & Senior-Kundenprozess",
          summary: "Verbinde alle Disziplinen zur gefragtesten Kompetenz von heute: Websites und Content-Systeme bauen, die bei Google ranken, in ChatGPT/Perplexity/Gemini zitiert werden und Besucher in Umsatz verwandeln."
        },
        "phase-7": {
          weeks: "Wochen 13 bis 14",
          title: "Moderner KI-Webdesigner (Zero-Code): Vom Briefing bis zum Live-Launch",
          summary: "Alles, was du brauchst, um komplette Websites auf Agenturniveau allein mit KI-Agenten ohne manuelles Coden auszuliefern: DESIGN.md, MCP-Workflows, Git, Vercel/Cloudflare, DNS, Formulare und Kundenübergabe."
        }
      }
    },

    es: {
      /* Navigation & Common */
      skipLink: "Saltar al contenido",
      navAtlas: "Plinta",
      navGodMode: "Guía God-Mode",
      navTools: "Herramientas (47)",
      navArticles: "Artículos",
      navHistory: "Historia",
      catArtSketch: "Arte y Bocetos",
      catArch: "Arquitectura e Historia",
      catBackend: "Backend y Sistemas",
      catDevops: "Seguridad, Git y DevOps",
      catAiEng: "IA Eng y Senior",
      eli5Tag: "PIÉNSALO COMO:",
      lvlLabel: "NIVEL:",
      lvlAll: "Todos los niveles",
      lvlNewbie: "Principiante",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratorios",
      navAiPrompts: "Prompts IA",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glosario (660)",
      navRoadmap: "Hoja de ruta",
      themeTitle: "Cambiar tema oscuro / claro",
      chooseLangLabel: "Elegir idioma",
      menuLabel: "Menú",

      /* Hero */
      heroBadgeNew: "NUEVO",
      heroPill: "30 prompts paso a paso para sitios web de producción ->",
      heroTitle: "El atlas visual de oficio para diseñadores web con IA",
      heroLead: "Domina 660 términos reales de diseño gráfico, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, seguridad en Supabase/Stripe y SEO/AIO/GEO sin escribir código a mano.",
      heroCopyPill: "$ Copiar especificación maestra de producción en 1 línea",
      ctaLabs: "Abrir 9 laboratorios visuales",
      ctaPrompts: "30 prompts de producción",
      ctaRoadmap: "Plan paso a paso",
      ctaGlossary: "Volver al glosario (660)",
      copiedShort: "¡Copiado!",

      /* Hero Showcase */
      scTabTokens: "Tokens 60-30-10",
      scTabChecks: "Autoverificación",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "LISTO PARA PRODUCCIÓN",
      scTokTitle: "Papel mineral + profundidad concéntrica",
      scTokDesc: "Una proporción disciplinada del 60 % de lienzo sereno, 30 % de superficies elevadas y 10 % de acento cobalto luminoso aporta autoridad visual tanto en tema claro como oscuro.",
      sw60: "60 % Base",
      sw30: "30 % Superficie",
      sw10: "10 %",
      scKpiContrast: "Contraste",
      scKpiRadii: "Radios",
      scKpiConcentric: "Concéntricos",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Cero FOUC",
      scChkTitle: "Verifica cada pantalla antes de publicar",
      scChkDesc: "Una buena dirección con IA no termina en escritorio a 1440px. Revisa tableta a 768px, móvil a 390px, tamaño de áreas táctiles, anillos de foco y persistencia del tema al navegar atrás/adelante.",
      scChk1Desc: "0px de desplazamiento horizontal en todas las secciones",
      scChk2Desc: "Todos los botones y enlaces >= 44x44px",
      scChk3Desc: "Cero parpadeos al recargar o volver atrás",
      scVitTitle: "Carga en menos de 2 segundos y cero saltos visuales",
      scVitDesc: "Precarga los subconjuntos WOFF2 críticos, aplica fetchpriority=\"high\" al medio LCP principal, fija width/height explícitos en imágenes y anima solo propiedades de GPU.",
      scVitClsNote: "Cero desplazamiento",
      scGeoTitle: "Posiciona en Google y logra citas en buscadores de IA",
      scGeoDesc: "Combina resúmenes Answer-First de 40-60 palabras bajo H2 descriptivos con tablas comparativas semánticas, entidades JSON-LD @graph conectadas, permisos para bots de IA y /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Conectado",
      scGeoBots: "Bots GEO",
      scGeoOpen: "Abiertos",
      scGeoIndex: "Índice",
      scGeoAiReady: "Listo para IA",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regla de lectura corporal",
      cheat1Rule: "Texto mínimo de 16px, interlineado 1.55-1.65 y máximo 65 caracteres por línea.",
      cheat2Label: "Mínimo de contraste WCAG",
      cheat2Rule: "El texto normal supera 4.5:1 de contraste; los titulares grandes e iconos superan 3:1.",
      cheat3Label: "Objetivo táctil de Fitts",
      cheat3Rule: "Cada botón, chip y enlace móvil supera los 44px de altura en pantallas táctiles.",
      cheat4Label: "Movimiento GPU Ease-Out",
      cheat4Rule: "Anima solo transform y opacity con ease-out; prohíbe saltos de maquetación.",
      cheat5Label: "Estándar de velocidad real",
      cheat5Rule: "Carga rápida del héroe (LCP), cero saltos (CLS 0) y clic instantáneo (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "La brecha entre una salida genérica de IA y el oficio de producción",
      storiesSub: "Pulsa los interruptores interactivos dentro de cada tarjeta para comprobar cómo la ingeniería disciplinada transforma la estética, la velocidad y la conversión.",
      story1Title: "Detecta fallos visuales y de tema antes que tus usuarios",
      story1Desc: "Las generaciones de IA sin refinar suelen dejar destellos blancos al cambiar de página, desbordamientos en 390px, imágenes hero perezosas y bajo contraste. Alterna entre la Ronda 1 y la corrección final.",
      storyAuditHead: "Comprobaciones de navegador y tema",
      storyAuditBtnFix: "Ejecutar corrección de producción ->",
      storyAuditBtnRaw: "Ver fallos de Ronda 1",
      storyAuditR1: "Ronda 1 (Salida IA sin pulir)",
      storyAuditR2: "Ronda 2 (Corregido)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Velocidad y jerarquía visual multiplican las conversiones reales",
      story2Desc: "Cada segundo recortado en Largest Contentful Paint y cada salto de diseño eliminado mejora la retención móvil. Compara una plantilla pesada con una compilación optimizada.",
      storyPerfBtnUnopt: "Comparar plantilla sin optimizar",
      storyPerfBtnOpt: "Aplicar optimización de producción ->",
      storyPerfHead: "Telemetría de producción",
      storyPerfSub: "Datos móviles de campo (7 días)",
      kpiLcpSpeed: "Velocidad LCP",
      kpiClsShift: "Salto CLS",
      kpiConversion: "Conversión",
      dayMon: "Lun", dayTue: "Mar", dayWed: "Mié", dayThu: "Jue", dayFri: "Vie", daySat: "Sáb", daySun: "Dom",

      /* Prompt Fork Comparison */
      promptsTitle: "El mismo modelo de IA. Un producto completamente distinto.",
      promptsSub: "El vocabulario técnico preciso y las instrucciones paso a paso eliminan las plantillas mediocres desde la primera generación.",
      forkSharedLabel: "OBJETIVO COMÚN",
      forkSharedGoal: "Crear un sitio web SaaS o de estudio rápido y con alta conversión que destaque en escritorio y móvil 390px, soporte modo oscuro impecable y posicione en Google y buscadores de IA.",
      forkBadPill: "Prompt vago de 1 línea",
      forkBadQuote: "\"Hazme una web moderna y atractiva con animaciones, modo oscuro y SEO.\"",
      forkBad1: "Degradado morado-índigo genérico sobre texto centrado",
      forkBad2: "3 cajas iguales con iconos y frases vacías de relleno",
      forkBad3: "Pantallazo blanco al navegar entre páginas en modo oscuro",
      forkBad4: "Desbordamiento móvil en 390px + imágenes pesadas de 4 MB",
      forkBad5: "Sin Schema JSON-LD, sin tarjetas OG ni cabeceras CSP",
      forkWinPill: "Prompt de producción paso a paso",
      forkWinQuote: "\"Paso 1: tokens 60-30-10 + arranque zero-FOUC en head. Paso 2: héroe atmosférico + tipografía clamp(). Paso 3: áreas táctiles 390px y 44px. Paso 4: LCP < 1.8s, WCAG AA, JSON-LD @graph y cabeceras CSP.\"",
      forkWin1: "Jerarquía de superficies mineral u obsidiana de nivel editorial",
      forkWin2: "Marcos concéntricos, grano sutil y respuesta táctil a 60fps",
      forkWin3: "Tema Zero-FOUC + persistencia en caché Atrás/Adelante",
      forkWin4: "1.1s LCP, 0.00 CLS y contraste WCAG 2.2 AA verificado",
      forkWin5: "SEO/AIO/GEO completo + cabeceras de seguridad para Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Todos (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Diseño Gráfico",
      catWeb: "Web y Motion",
      catUiux: "UI / UX y CRO",
      catSeo: "SEO Técnico",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Producción y Seguridad",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografía, kerning, CMYK/RGB/Pantone, sangrado de impresión, vector frente a mapa de bits, grano fílmico y encuadre óptico.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions y Zero-FOUC.",
      descUiux: "Psicología de la Gestalt, leyes de Fitts y Hick, WCAG 2.2 AA, Optimistic UI, esqueletos de carga y formularios de alta conversión.",
      descSeo: "Higiene de rastreo e indexación, intención de búsqueda, clústeres temáticos, Schema JSON-LD @graph conectado y Core Web Vitals.",
      descAiSearch: "AI Overviews, citas en ChatGPT y Perplexity, acceso para OAI-SearchBot, consistencia de entidad, llms.txt y SXO.",
      descAiWork: "Cabeceras de seguridad CSP y HSTS, caché Edge/Brotli en CDN, DNS en Vercel/Cloudflare, analítica RGPD y entrega al cliente.",

      /* 9 Visual Labs */
      labsTitle: "9 laboratorios visuales interactivos",
      labsSub: "Cada diagrama es matemáticamente fiel a las especificaciones web y de imprenta. Mueve los controles y cambia los ajustes para sentir el oficio en vivo.",
      tab1: "Tipo e Imprenta",
      tab2: "Box Model y Grid",
      tab3: "60-30-10 y WCAG",
      tab4: "Gestalt y Tokens",
      tab5: "Búsqueda y CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Curvas de Motion",
      tab8: "Jerarquía y CRO",
      tab9: "Generador OKLCH",
      lab1SampleHead: "Oficio tipográfico y ritmo",
      lab1SampleBody: "La longitud óptima de línea (Measure) se mantiene entre 55 y 75 caracteres (ch) con un interlineado de 1.55 a 1.65. Los titulares de gran tamaño se ajustan con tracking de -0.02em a -0.04em.",
      lab1Size: "Tamaño de titular",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Interlineado (line-height)",
      lab1Measure: "Ancho de línea (Measure)",
      lab1Print1: "Mantén logotipos y textos dentro de la zona segura verde.",
      lab1Print2: "Extiende los fondos hasta el borde de sangrado de 3 mm.",
      lab2Sizing: "box-sizing (compara la geometría exacta)",
      lab2Width: "Ancho declarado",
      lab2Padding: "Relleno (Padding)",
      lab2Border: "Borde (Border)",
      lab2Margin: "Margen (Margin)",
      lab3PreviewTitle: "Equilibrio 60-30-10 y contraste WCAG en vivo",
      lab3PreviewDesc: "El texto base (16px) exige >= 4.5:1 de contraste (WCAG AA). Reserva el color de acento únicamente para los CTA principales.",
      lab3Cta: "CTA de acento 10 %",
      lab3Ratio: "RATIO DE CONTRASTE",
      lab3Presets: "Paletas predefinidas 60-30-10",
      lab3Preset1: "Cobalto Mineral",
      lab3Preset2: "Obsidiana Oscura",
      lab3Preset3: "Botánico",
      lab3Preset4: "Coral Señal",
      lab3Ink: "Color de texto HEX",
      lab3Bg: "Color de fondo HEX",
      lab4Prox: "Proximidad",
      lab4ProxD: "El espaciado por sí solo agrupa elementos con limpieza sin encerrar todo en cajas pesadas.",
      lab4Sim: "Similitud",
      lab4SimD: "Compartir color y forma comunica al instante una misma función o estado.",
      lab4Clos: "Cierre (Kanizsa)",
      lab4ClosD: "El cerebro percibe una figura completa incluso cuando no hay un borde dibujado.",
      lab4Cont: "Continuidad",
      lab4ContD: "La mirada sigue de forma natural líneas visuales fluidas en diseños y gráficos.",
      lab4Fig: "Figura / Fondo",
      lab4FigD: "Una separación tonal clara adelanta diálogos y tarjetas principales sin ruido.",
      lab4Com: "Región común",
      lab4ComD: "Un matiz sutil de fondo agrupa elementos más rápido que los bordes gruesos.",
      lab4Tokens: "Cascada de Design Tokens en 3 niveles",
      lab4Fitts: "Ley de Fitts (Área táctil)",
      lab5Info: "Consulta informativa",
      lab5Comm: "Comparativa comercial",
      lab5Trans: "Local / Comprar ahora",
      lab5SeoH: "Posicionar en orgánico",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citas en LLM",
      lab5CeoH: "UX y conversión",
      lab5CwvTitle: "Core Web Vitals (Umbrales exactos)",
      lab5Lcp: "LCP (Carga)",
      lab5Inp: "INP (Respuesta)",
      lab5Cls: "CLS (Estabilidad)",
      lab6Title: "Flexbox 1D frente a CSS Grid 2D",
      lab6Desc: "Usa Flexbox para barras de un solo eje y filas de botones; usa CSS Grid para retículas Bento 2D y arquitectura de página.",
      lab6Between: "Flex: Distribuido",
      lab6Wrap: "Flex: Ajuste",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 columnas",
      lab6Gap: "Separación (Gap)",
      lab7Linear: "Lineal (robótica: evitar en UI)",
      lab7EaseIn: "Ease-In (se siente lenta al pulsar)",
      lab7EaseOut: "Ease-Out (estándar ágil de UI)",
      lab7Spring: "Rebote táctil tipo resorte",
      lab7Title: "Comprueba por qué Ease-Out gana en cualquier interfaz",
      lab7Desc: "Los 4 discos llegan exactamente en el mismo milisegundo, pero Ease-Out se percibe instantáneo porque responde desde el primer fotograma.",
      lab7Dur: "Duración de transición",
      lab7Btn: "Iniciar carrera (Comparar curvas)",
      lab8BeforeBtn: "Antes: Ruido con peso uniforme",
      lab8AfterBtn: "Después: Jerarquía Von Restorff",
      lab8Sub: "Texto y precios idénticos: solo cambia la jerarquía visual.",
      lab8Rec: "Recomendado",
      lab8NoteBefore: "ANTES: Pesos idénticos, bordes compitiendo y cero punto focal: el usuario duda (Ley de Hick) y se marcha.",
      lab8NoteAfter: "DESPUÉS: Contraste claro de escala, nivel focal Von Restorff, acento 60-30-10 contenido y beneficios escaneables.",
      lab9Title: "Generador de tokens OKLCH claro y oscuro",
      lab9Desc: "Desliza un ángulo Hue para generar al instante tokens CSS perceptualmente equilibrados en papel claro, obsidiana oscura y acento vibrante.",
      lab9Hue: "Ángulo Hue de marca (0-360°)",
      lab9Chroma: "Croma de acento (Intensidad)",
      lab9Copy: "Copiar tokens CSS claro y oscuro",
      lab9Copied: "¡Tokens CSS copiados!",

      /* Launch Gate */
      gateTitle: "Launch Gate interactivo de producción",
      gateSub: "Marca cada requisito técnico que tu sitio ya cumple. Después copia un prompt de IA generado automáticamente paso a paso que corrige SOLO las brechas pendientes.",
      gateScoreLabel: "PUNTUACIÓN",
      gateCopyFix: "Copiar prompt IA para los puntos sin marcar",
      gateReset: "Reiniciar lista",
      gateReadyAll: "¡16/16 Listo para publicar!",
      gateCopiedPrefix: "¡Prompt de corrección copiado!",
      gateRemainingTpl: "{done}/{total} superados — quedan {left}",
      gateTrackVisual: "Visual y Tema",
      gateTrackSpeed: "Velocidad y Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Seguridad y Lanzamiento",

      /* Prompts Studio */
      bpTitle: "30 prompts listos para producción web",
      bpSub: "Prompts claros y numerados en 5 pasos pensados para sitios memorables, Next.js + Tailwind v4, GSAP + Lenis gratuitos, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO y cabeceras de seguridad.",
      bpViewAll: "Abrir Prompt Studio (Los 30 + Personalizador)",
      promptsPageTitle: "30 prompts de IA para sitios web en producción",
      promptsPageLead: "Rellena los datos de tu proyecto una sola vez abajo y los 30 planos paso a paso se actualizarán en vivo. El cuerpo técnico del prompt permanece en inglés para máxima precisión.",
      promptsSearchPh: "Buscar pasos: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nombre",
      varNicheLabel: "[NICHE] Sector",
      varAudienceLabel: "[AUDIENCE] Compradores",
      varMoodLabel: "[MOOD] Tono visual",
      varProjectPh: "ej. Atelier Solis",
      varNichePh: "ej. estudio boutique de arquitectura",
      varAudiencePh: "ej. propietarios y fundadores",
      varMoodPh: "ej. papel mineral arquitectónico + cobalto",
      pCatAll: "Todos (30)",
      pCatBuild: "01. Construcción memorable",
      pCatCraft: "02. Interacción y Motion",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Velocidad y Vitals",
      pCatUx: "05. Móvil y WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Producción y Lanzamiento",
      promptLangNote: "Prompt en inglés (optimizado para IA)",
      copyBtn: "Copiar prompt",
      copiedBtn: "¡Copiado!",
      emptyPrompts: "No se encontraron prompts para",

      /* Gallery */
      gal1Title: "Oficio gráfico y sistemas de color",
      gal1Sub: "CMYK, Pantone, sangrado, jerarquía óptica",
      gal2Title: "Sistemas UI e interacción cuidada",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Espacio, retículas y velocidad",
      gal3Sub: "Subgrid, movimiento a 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matriz de búsqueda moderna: SEO, AIO, GEO, CEO y SXO",
      matrixSub: "Diferencias exactas entre disciplinas de búsqueda y conversión, y qué debes optimizar en sitios reales.",
      thAcronym: "Sigla",
      thFullName: "Nombre completo",
      thSurface: "Entorno",
      thOptimize: "Qué optimizas",
      thKpi: "KPI principal",
      mxSeoOpt: "Higiene de rastreo/indexación, Core Web Vitals, jerarquía On-Page, Schema JSON-LD, clústeres temáticos y enlaces.",
      mxSeoKpi: "Posiciones, clics, CTR",
      mxAioOpt: "Resúmenes Answer-First de 40 a 60 palabras justo bajo los H2, listas HTML limpias y señales E-E-A-T.",
      mxAioKpi: "Citas en AI Overviews",
      mxGeoOpt: "Métricas verificables, tablas HTML comparativas, Entity Schema (sameAs), bots de recuperación IA y /llms.txt.",
      mxGeoKpi: "Cuota de voz en LLM",
      mxCeoOpt: "Publicación experta sistemática (Pilar + Clúster + herramientas interactivas) que alimenta SEO y GEO.",
      mxCeoKpi: "Autoridad temática",
      mxSxoOpt: "Carga inferior a 1.8s, interfaz móvil nítida, formularios sin fricción y jerarquía visual clara.",
      mxSxoKpi: "Tasa de conversión (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopedia completa: 660 términos de oficio y stack",
      glossarySub: "Explora 660 conceptos reales de diseño gráfico, Next.js App Router, GSAP, Tailwind v4, Three.js, sistemas de diseño Big Tech, Supabase RLS, Stripe y SEO/AIO/GEO.",
      searchPlaceholder: "Buscar entre 660 términos: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "DOMINADOS",
      loadMore: "Cargar más términos",
      showAll: "Mostrar los 660",
      practiceTag: "EN PRÁCTICA / IA:",
      emptyTerms: "No hay términos que coincidan con",

      /* FAQs */
      faqTitle: "Preguntas frecuentes",
      faq1Q: "¿Necesito saber programar para usar Plinta?",
      faq1A: "No. Cada término, laboratorio visual y prompt de 5 pasos está redactado para diseñadores modernos que dirigen herramientas de IA (Antigravity, Claude, Cursor, Lovable, Bolt) sin picar código a mano.",
      faq2Q: "¿Plinta es 100 % gratuito y de código abierto?",
      faq2A: "Sí. Publicado bajo licencia MIT, sin muros de pago, sin registros y sin claves API. Todo lo que enseñan los cursos caros de diseño está documentado aquí en abierto.",
      faq3Q: "¿Por qué los prompts de IA permanecen en inglés?",
      faq3A: "Aunque navegues por la interfaz en cualquiera de los 14 idiomas, mantener las plantillas de prompts en inglés técnico garantiza que los modelos de código sigan las normas de CSS, WCAG, SEO y seguridad con máxima precisión.",
      faq4Q: "¿Cómo uso el personalizador de Prompt Studio?",
      faq4A: "Abre la página Prompts IA, escribe una vez el Nombre del proyecto, Sector, Audiencia y Tono visual, y los 30 planos de producción se actualizarán al instante listos para copiar en un clic.",
      faq5Q: "¿El Launch Gate guarda mi progreso?",
      faq5A: "Sí. Tu lista de verificación, los términos dominados, las tareas del plan, el tema elegido y el idioma se guardan localmente en tu navegador con localStorage, sin rastreo de cuentas.",
      faq6Q: "¿Puedo usar estos prompts con React, Next.js o HTML puro?",
      faq6A: "Sí. Cada paso se centra en ingeniería web universal: tokens, diseño concéntrico, Core Web Vitals, accesibilidad, Schema conectado y cabeceras HTTP de seguridad válidas para cualquier stack.",

      /* Resources & Footer */
      resourcesTitle: "36 documentaciones oficiales, sistemas de diseño y estándares",
      resourcesSub: "Documentación primaria de Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare y W3C.",
      supportTitle: "Diseña y publica mejores sitios gratis",
      supportDesc: "Formación visual de código abierto para diseñadores web modernos con IA. Explora los 30 prompts de producción, sigue el plan de 7 fases o deja una estrella en GitHub.",
      btnGithubRepo: "Repositorio en GitHub",
      footerResources: "Recursos",
      footerProject: "Proyecto",
      footerFaq: "Preguntas frecuentes",
      footerTag: "Referencia visual abierta en 14 idiomas para diseñadores web modernos con IA",
      footerLegal: "Licencia MIT · Cero rastreo · Cero muros de pago",

      /* Roadmap & 404 */
      roadmapTitle: "Plan de dominio paso a paso en 7 fases",
      roadmapLead: "Sigue la secuencia exacta diseñada para diseñadores modernos apoyados en IA que lanzan proyectos completos de producción sin programar manualmente.",
      progressPlan: "PROGRESO DEL PLAN",
      errTitle: "HTTP 404: Página fuera de la retícula",
      errDesc: "Esta URL no existe. Una arquitectura limpia de producción devuelve un estado 404 real con paridad instantánea de tema y rutas claras de regreso.",
      errBack: "Volver a Plinta",

      nonBgNotice: "Nota: La interfaz, los 9 laboratorios, el Launch Gate, las preguntas frecuentes, los títulos/explicaciones de los prompts y el resumen de la hoja de ruta están traducidos al español. Las plantillas técnicas de prompts y las 660 definiciones detalladas del glosario permanecen en inglés técnico estándar.",

      /* Dynamic Audit Rows (Story 1) */
      auditBefore: [
        { k: "theme-fouc", d: "Destello blanco al cambiar de página en modo oscuro", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Barra de desplazamiento horizontal (+28px) en 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "La imagen hero usa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "El contraste del texto secundario es 3.2:1 (necesita 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Falta configuración de cabeceras CSP o HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script de arranque en <head> + sincronía bfcache activos", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Cero desbordamiento en 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + precarga WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Todos los textos y superficies oscuras >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options y nosniff listos", s: "PASS", c: "chip-pass" }
      ],

      /* 16 Launch Gates */
      gates: {
        g1: "Script de arranque claro/oscuro Zero-FOUC en <head> + sincronía bfcache pageshow",
        g2: "Tokens de color 60-30-10 disciplinados y radios de borde concéntricos",
        g3: "Cero desbordamiento horizontal en 390px y 320px + botones de 44px",
        g4: "Contraste WCAG 2.2 AA (>= 4.5:1) y anillos :focus-visible visibles",
        g5: "La imagen LCP del héroe tiene fetchpriority='high' (nunca lazy-load)",
        g6: "width/height explícitos en todas las imágenes y fuentes de respaldo ajustadas (CLS 0)",
        g7: "Transiciones solo en GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Fuentes WOFF2 autoalojadas por subconjuntos + scripts JS con defer",
        g9: "<title>, <meta description>, canonical únicos y Open Graph 1200x630",
        g10: "Schema JSON-LD @graph conectado (Organization + WebSite + FAQ)",
        g11: "Resúmenes Answer-First bajo H2 (40-60 palabras) + tablas comparativas HTML semánticas",
        g12: "robots.txt (bots de búsqueda IA configurados), sitemap.xml y /llms.txt",
        g13: "Cabeceras de seguridad HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Página 404 personalizada + formulario probado con honeypot antispam",
        g15: "Cero claves API o archivos .env expuestos y .gitignore limpio",
        g16: "SSL HTTPS verificado, analítica respetuosa con la privacidad y Search Console enviado"
      },

      prompts: {
        p01: {
          title: "Sitio web insignia completo paso a paso (nivel estudio internacional)",
          why: "Una guía clara de 5 pasos que lleva a cualquier agente de código con IA desde una carpeta vacía hasta una web coherente y cuidada sin plantillas genéricas."
        },
        p02: {
          title: "Sección Hero atmosférica con vista previa interactiva enmarcada",
          why: "Los primeros 3 segundos deciden si el visitante se queda. Combina un degradado con textura sutil, tipografía equilibrada, barra flotante y vista previa interactiva."
        },
        p03: {
          title: "Arquitectura de tema claro y oscuro sin parpadeos (Zero-FOUC)",
          why: "Elimina para siempre los destellos de color al cambiar de página, usar la caché Atrás/Adelante (bfcache) o mostrar diagramas SVG desajustados."
        },
        p04: {
          title: "Pie de página monumental distintivo con resplandor ambiental",
          why: "Convierte el cierre de la web en una banda editorial memorable con navegación clara, llamada a la acción y marca tipográfica a ancho completo."
        },
        p05: {
          title: "Tarjetas narrativas alternadas tipo tarjeta-en-tarjeta con visuales vivos",
          why: "Sustituye los muros de texto aburridos por tarjetas 50/50 alternadas con mini interfaces interactivas, selectores y marcos concéntricos."
        },
        p06: {
          title: "Microinteracciones táctiles a 60fps y coreografía de scroll por GPU",
          why: "Aporta respuesta física a botones, pestañas, popovers y apariciones al hacer scroll únicamente sobre capas GPU y respetando prefers-reduced-motion."
        },
        p07: {
          title: "Módulo interactivo de comparación Antes vs. Después con bifurcación",
          why: "Construye una prueba visual cristalina (de un mismo reto hacia un resultado amateur frente a uno optimizado) que convence al cliente al instante."
        },
        p08: {
          title: "Calculadora / microherramienta interactiva en vivo",
          why: "Crea un widget interactivo sin registro (calculadora, configurador o visualizador) que dispara la retención, los enlaces entrantes y los contactos."
        },
        p09: {
          title: "Reforma de Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimiza de forma sistemática la velocidad de carga, la capacidad de respuesta y la estabilidad visual hasta lograr 95-100 en Lighthouse móvil."
        },
        p10: {
          title: "Tipografía WOFF2 autoalojada por subconjuntos y escala fluida",
          why: "Elimina retrasos de servidores externos, riesgos de privacidad y saltos del texto al cargar mediante fuentes de respaldo ajustadas métricamente."
        },
        p11: {
          title: "Pipeline de medios adaptativos (AVIF/WebP, srcset y póster de vídeo)",
          why: "Acaba con las descargas pesadas de varios megabytes sirviendo formatos modernos, anchos srcset adecuados y vídeos ligeros con imagen póster."
        },
        p12: {
          title: "Dieta de código en producción y limpieza de dependencias",
          why: "Suprime CSS sin uso, paquetes pesados y envoltorios DOM redundantes para dejar un frontend ágil, limpio y fácil de mantener."
        },
        p13: {
          title: "Maquetación móvil de precisión para 390px y 320px sin scroll lateral",
          why: "Garantiza que cada sección, tabla, cabecera y modal se sienta nativo en pantallas de 390px y 320px con botones cómodos para el pulgar."
        },
        p14: {
          title: "Auditoría completa WCAG 2.2 AA de accesibilidad y teclado",
          why: "Refuerza contrastes, navegación por teclado, estados ARIA, gestión del foco y landmarks semánticos para superar WCAG 2.2 AA sin fricciones."
        },
        p15: {
          title: "Textos de alta conversión y optimización de embudos sin fricción (CRO)",
          why: "Elimina tópicos vacíos de IA, afila la propuesta de valor, ordena los CTA y simplifica los formularios para captar más solicitudes reales."
        },
        p16: {
          title: "Estados límite completos: esqueletos de carga, vacío, error y 404",
          why: "Cuida cada estado real del producto —esqueletos sin CLS, búsquedas vacías, errores en formularios y página 404 con marca— para que nada parezca inacabado."
        },
        p17: {
          title: "SEO técnico completo, metaetiquetas, Open Graph y Sitemap",
          why: "Configura rastreabilidad limpia, títulos y descripciones únicos, canónicas, tarjetas sociales de 1200x630, robots.txt y sitemaps XML."
        },
        p18: {
          title: "Arquitectura de entidades conectadas con Schema JSON-LD (@graph)",
          why: "Construye un único @graph JSON-LD válido que vincula marca, sitio web, servicios y preguntas frecuentes sin errores de validación."
        },
        p19: {
          title: "Arquitectura GEO y AIO para obtener citas en ChatGPT, Perplexity y Gemini",
          why: "Organiza encabezados, respuestas directas iniciales, tablas comparativas, permisos a crawlers y /llms.txt para que los motores de IA citen tu sitio."
        },
        p20: {
          title: "Sistema multiidioma (i18n) limpio y cambio instantáneo sin restos",
          why: "Conecta un diccionario único de interfaz con selector de banderas SVG, preferencia persistente, actualización del DOM y cero textos sin traducir."
        },
        p21: {
          title: "Cabeceras HTTP de seguridad y caché en producción (Vercel / Cloudflare)",
          why: "Genera reglas listas para producción con cabeceras CSP, HSTS, X-Frame y caché inmutable para alcanzar calificación A+ en seguridad."
        },
        p22: {
          title: "Formulario de contacto de producción (validación, antispam y entrega)",
          why: "Convierte un formulario estático en un canal fiable con validación accesible, protección honeypot sin fricción y envío serverless por correo."
        },
        p23: {
          title: "Auditoría implacable previa al lanzamiento y corrección inmediata de fallos",
          why: "Obliga a la IA a dejar los halagos, inspeccionar fallos reales de diseño, móvil, SEO y contraste, priorizarlos y corregirlos de una sola pasada."
        },
        p24: {
          title: "Despliegue en vivo, DNS de dominio, analítica RGPD y entrega al cliente",
          why: "Prepara la guía completa de publicación: Git a Vercel/Cloudflare, registros DNS/SSL, analítica sin cookies y manual de entrega al cliente."
        },
        p25: {
          title: "Arquitectura de producción Next.js App Router + Tailwind CSS v4",
          why: "Sigue la arquitectura oficial de Next.js 15/16 y Tailwind v4: Server Components por defecto, next/font, next/image, Metadata API y next/og."
        },
        p26: {
          title: "Suite gratuita de GSAP (ScrollTrigger + SplitText + Flip) y Lenis",
          why: "Coreografía animaciones editoriales fluidas con Lenis asegurando limpieza con gsap.context(), reglas adaptativas matchMedia() y modo reducido."
        },
        p27: {
          title: "Hero 3D interactivo con Three.js / R3F (Draco, KTX2 y cero fugas VRAM)",
          why: "Integra escenas 3D ligeras y seguras en móvil con compresión Draco + KTX2, dpr limitado, render bajo demanda, dispose() estricto y respaldo WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + webhooks idempotentes de Stripe y Resend",
          why: "Blinda la autenticación SaaS, políticas Row Level Security, verificación criptográfica de webhooks de Stripe y correos transaccionales autenticados."
        },
        p29: {
          title: "Pulido de nivel Big Tech y comunidad sénior (C.R.A.P., rejilla 8px)",
          why: "Aplica los estándares de Apple HIG, Stripe y Linear: espaciado estricto de 4/8px, sombras en capas, cifras tabulares y pruebas de casos límite."
        },
        p30: {
          title: "Pruebas E2E con Playwright, regresión visual y CI/CD en GitHub Actions",
          why: "Automatiza comprobaciones en 1440px, 768px y 390px, capturas de regresión visual, accesibilidad con axe y puertas de calidad antes de cada despliegue."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Semanas 1 a 2",
          title: "Fundamentos de oficio visual y diseño gráfico",
          summary: "Antes de perseguir trucos de software o modas pasajeras, domina los cinco pilares permanentes: tipografía, jerarquía, retículas, color y espacio negativo. Rigen por igual carteles, identidades, apps móviles y sitios web."
        },
        "phase-2": {
          weeks: "Semanas 3 a 4",
          title: "Diseño UI, Auto Layout, componentes y sistemas de diseño",
          summary: "Pasa de imágenes estáticas bonitas a ingeniería sistemática de interfaces. Domina la rejilla espacial de 8px, los design tokens, los estados interactivos de cada componente y la verificación de contraste WCAG."
        },
        "phase-3": {
          weeks: "Semanas 5 a 6",
          title: "Psicología UX, arquitectura de la información y pruebas de usabilidad",
          summary: "Esto separa a quien solo decora de un diseñador de producto bien valorado. Aprende cómo deciden las personas, cómo eliminar fricción en los flujos, auditorías heurísticas y pruebas reales con usuarios."
        },
        "phase-4": {
          weeks: "Semanas 7 a 8",
          title: "Arquitectura web, dominio de HTML/CSS, movimiento y rendimiento",
          summary: "Incluso si te especializas en diseño, dominar el HTML semántico, el Box Model, Grid/Flexbox, la tipografía fluida con clamp() y los Core Web Vitals multiplica por tres tu valor profesional."
        },
        "phase-5": {
          weeks: "Semanas 9 a 10",
          title: "Dominio integral de SEO: Técnico, On-Page y Off-Page",
          summary: "Domina cómo rastrean, renderizan, indexan y posicionan los buscadores. Una web espectacular sin visibilidad orgánica es una valla publicitaria en medio del desierto."
        },
        "phase-6": {
          weeks: "Semanas 11 a 12",
          title: "AIO, GEO, CEO / SXO y flujo de trabajo sénior con clientes",
          summary: "Une todas las habilidades en la competencia más demandada hoy: crear sitios y motores de contenido que posicionan en Google, logran citas en ChatGPT/Perplexity/Gemini y convierten visitas en ingresos."
        },
        "phase-7": {
          weeks: "Semanas 13 a 14",
          title: "Diseñador web moderno con IA (Zero-Code): del briefing al lanzamiento",
          summary: "Todo lo necesario para entregar en solitario sitios web completos de nivel agencia usando agentes de IA sin picar código a mano: especificaciones DESIGN.md, MCP, Git, Vercel/Cloudflare, DNS, formularios y entrega."
        }
      }
    },

    fr: {
      /* Navigation & Common */
      skipLink: "Aller au contenu",
      navAtlas: "Plinta",
      navGodMode: "Guide God-Mode",
      navTools: "Outils (47)",
      navArticles: "Articles",
      navHistory: "Histoire",
      catArtSketch: "Art & Croquis",
      catArch: "Architecture & Histoire",
      catBackend: "Backend & Systèmes",
      catDevops: "Sécurité, Git & DevOps",
      catAiEng: "IA Eng & Senior",
      eli5Tag: "IMAGINEZ-LE COMME :",
      lvlLabel: "NIVEAU :",
      lvlAll: "Tous niveaux",
      lvlNewbie: "Débutant",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratoires",
      navAiPrompts: "Prompts IA",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glossaire (660)",
      navRoadmap: "Feuille de route",
      themeTitle: "Basculer thème sombre / clair",
      chooseLangLabel: "Choisir la langue",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NOUVEAU",
      heroPill: "30 prompts étape par étape pour sites web de production ->",
      heroTitle: "L'atlas visuel du savoir-faire pour designers web IA",
      heroLead: "Maîtrisez 660 notions concrètes en design graphique, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, sécurité Supabase/Stripe et SEO/AIO/GEO sans écrire de code à la main.",
      heroCopyPill: "$ Copier la spécification de production en 1 ligne",
      ctaLabs: "Ouvrir les 9 laboratoires",
      ctaPrompts: "30 prompts de production",
      ctaRoadmap: "Plan étape par étape",
      ctaGlossary: "Retour au glossaire (660)",
      copiedShort: "Copié !",

      /* Hero Showcase */
      scTabTokens: "Tokens 60-30-10",
      scTabChecks: "Auto-vérification",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRÊT POUR LA PRODUCTION",
      scTokTitle: "Papier minéral + profondeur concentrique",
      scTokDesc: "Un équilibre rigoureux de 60 % de toile apaisée, 30 % de surfaces surélevées et 10 % d'accent cobalt lumineux confère aux sites une tenue maîtrisée en mode clair comme sombre.",
      sw60: "60 % Fond",
      sw30: "30 % Surface",
      sw10: "10 %",
      scKpiContrast: "Contraste",
      scKpiRadii: "Rayons",
      scKpiConcentric: "Concentriques",
      scKpiTheme: "Thème",
      scKpiZeroFouc: "Zéro FOUC",
      scChkTitle: "Vérifiez chaque écran avant la mise en ligne",
      scChkDesc: "Une direction IA exigeante ne s'arrête pas au bureau 1440px. Contrôlez tablette 768px, mobile 390px, zones tactiles, anneaux de focus et persistance du thème via Précédent/Suivant.",
      scChk1Desc: "0px de défilement horizontal sur toutes les sections",
      scChk2Desc: "Tous les boutons et liens >= 44x44px",
      scChk3Desc: "Zéro flash au rechargement ou au retour arrière",
      scVitTitle: "Vitesse sous 2 secondes & zéro saut de mise en page",
      scVitDesc: "Préchargez les sous-ensembles WOFF2 critiques, placez fetchpriority=\"high\" sur le média LCP principal, fixez width/height sur chaque image et n'animez que les propriétés GPU.",
      scVitClsNote: "Zéro décalage",
      scGeoTitle: "Classez-vous sur Google & obtenez des citations IA",
      scGeoDesc: "Associez des synthèses Answer-First de 40 à 60 mots sous des H2 clairs à des tableaux comparatifs sémantiques, un graphe JSON-LD @graph relié, des règles bots IA et /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Relié",
      scGeoBots: "Bots GEO",
      scGeoOpen: "Ouverts",
      scGeoIndex: "Index",
      scGeoAiReady: "Prêt pour l'IA",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Règle de lisibilité du texte",
      cheat1Rule: "Texte minimum 16px, interligne 1.55-1.65, maximum 65 caractères par ligne.",
      cheat2Label: "Seuil de contraste WCAG",
      cheat2Rule: "Le texte courant dépasse 4.5:1 de contraste ; les grands titres et icônes dépassent 3:1.",
      cheat3Label: "Cible tactile de Fitts",
      cheat3Rule: "Chaque bouton, puce et lien mobile atteint au moins 44px de hauteur sur téléphone.",
      cheat4Label: "Mouvement GPU Ease-Out",
      cheat4Rule: "Animez uniquement transform et opacity en ease-out ; bannissez les sauts de mise en page.",
      cheat5Label: "Standard de vitesse réelle",
      cheat5Rule: "Hero rapide (LCP), zéro saut (CLS 0), réponse instantanée au clic (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "L'écart entre un rendu IA générique et le savoir-faire de production",
      storiesSub: "Cliquez sur les interrupteurs interactifs de chaque carte pour voir comment la rigueur technique transforme l'esthétique, la vitesse et la conversion.",
      story1Title: "Interceptez les bugs visuels et de thème avant vos utilisateurs",
      story1Desc: "Les sorties IA brutes laissent souvent un flash blanc au changement de page, des débordements à 390px, des images Hero paresseuses et un contraste faible. Basculez entre le Tour 1 et le correctif.",
      storyAuditHead: "Contrôles navigateur & thème",
      storyAuditBtnFix: "Lancer la passe de correction ->",
      storyAuditBtnRaw: "Voir les défauts du Tour 1",
      storyAuditR1: "Tour 1 (Sortie IA brute)",
      storyAuditR2: "Tour 2 (Corrigé)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Vitesse et hiérarchie visuelle démultiplient les conversions",
      story2Desc: "Chaque seconde gagnée sur le Largest Contentful Paint et chaque saut visuel supprimé améliore la rétention mobile. Comparez un modèle lourd à un build de production épuré.",
      storyPerfBtnUnopt: "Comparer au modèle non optimisé",
      storyPerfBtnOpt: "Appliquer l'optimisation de production ->",
      storyPerfHead: "Télémétrie de production",
      storyPerfSub: "Données terrain mobile (7 jours)",
      kpiLcpSpeed: "Vitesse LCP",
      kpiClsShift: "Décalage CLS",
      kpiConversion: "Conversion",
      dayMon: "Lun", dayTue: "Mar", dayWed: "Mer", dayThu: "Jeu", dayFri: "Ven", daySat: "Sam", daySun: "Dim",

      /* Prompt Fork Comparison */
      promptsTitle: "Même modèle d'IA. Produit radicalement différent.",
      promptsSub: "Un vocabulaire métier précis et des consignes séquencées éliminent les gabarits amateurs dès la toute première génération.",
      forkSharedLabel: "OBJECTIF COMMUN",
      forkSharedGoal: "Construire un site SaaS ou studio rapide et très convertissant, reconnaissable sur ordinateur et mobile 390px, doté d'un mode sombre irréprochable et classé sur Google comme dans les moteurs IA.",
      forkBadPill: "Prompt vague en 1 ligne",
      forkBadQuote: "« Fais-moi un super site moderne avec des animations, un mode sombre et du SEO. »",
      forkBad1: "Dégradé violet-indigo générique derrière un texte centré creux",
      forkBad2: "3 boîtes d'icônes identiques remplies de formules vides",
      forkBad3: "Flash blanc lors de la navigation entre pages en mode sombre",
      forkBad4: "Débordement mobile à 390px + images lourdes de 4 Mo",
      forkBad5: "Absence de Schema JSON-LD, cartes OG et en-têtes CSP",
      forkWinPill: "Prompt de production étape par étape",
      forkWinQuote: "« Étape 1 : tokens 60-30-10 + boot zero-FOUC dans head. Étape 2 : hero atmosphérique + typo clamp(). Étape 3 : cibles 390px et 44px. Étape 4 : LCP < 1.8s, WCAG AA, JSON-LD @graph et en-têtes CSP. »",
      forkWin1: "Hiérarchie de surfaces minérale ou obsidienne digne d'une galerie",
      forkWin2: "Cadrage concentrique, grain subtil et retour tactile à 60fps",
      forkWin3: "Thème Zero-FOUC + synchronisation cache Précédent/Suivant",
      forkWin4: "1.1s LCP, 0.00 CLS et contraste WCAG 2.2 AA vérifié",
      forkWin5: "SEO/AIO/GEO complet + en-têtes de sécurité Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Tout (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Design Graphique",
      catWeb: "Web & Motion",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Technique",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Production & Sécurité",
      catIcm: "Workspace / ICM",
      descGraphic: "Typographie, crénage, CMJN/RVB/Pantone, fonds perdus, vectoriel vs matriciel, grain pellicule et cadrage optique.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animations pilotées par le scroll, View Transitions et Zero-FOUC.",
      descUiux: "Psychologie de la Gestalt, lois de Fitts et Hick, WCAG 2.2 AA, Optimistic UI, squelettes de chargement et formulaires efficaces.",
      descSeo: "Hygiène d'exploration et d'indexation, intention de recherche, cocons sémantiques, Schema JSON-LD @graph relié et Core Web Vitals.",
      descAiSearch: "AI Overviews, citations ChatGPT & Perplexity, accès OAI-SearchBot, cohérence d'entité, llms.txt et SXO.",
      descAiWork: "En-têtes CSP et HSTS, mise en cache Edge/Brotli CDN, DNS Vercel/Cloudflare, analytique RGPD et passation client.",

      /* 9 Visual Labs */
      labsTitle: "9 laboratoires visuels interactifs",
      labsSub: "Chaque schéma respecte mathématiquement les spécifications web et print. Déplacez les curseurs et changez de préréglages pour ressentir la technique en direct.",
      tab1: "Typo & Print",
      tab2: "Box Model & Grille",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Recherche & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Courbes d'animation",
      tab8: "Hiérarchie & CRO",
      tab9: "Générateur OKLCH",
      lab1SampleHead: "Typographie & rythme",
      lab1SampleBody: "La justification optimale (Measure) reste entre 55 et 75 caractères (ch) avec un interlignage de 1.55 à 1.65. Les grands titres gagnent en tenue avec une approche de -0.02em à -0.04em.",
      lab1Size: "Taille de titre",
      lab1Tracking: "Approche (letter-spacing)",
      lab1Leading: "Interligne (line-height)",
      lab1Measure: "Longueur de ligne (Measure)",
      lab1Print1: "Gardez logos et textes dans la zone de sécurité verte.",
      lab1Print2: "Prolongez les fonds jusqu'au fond perdu externe de 3 mm.",
      lab2Sizing: "box-sizing (comparer la géométrie exacte)",
      lab2Width: "Largeur déclarée",
      lab2Padding: "Marge interne (Padding)",
      lab2Border: "Bordure (Border)",
      lab2Margin: "Marge externe (Margin)",
      lab3PreviewTitle: "Équilibre 60-30-10 & contraste WCAG en direct",
      lab3PreviewDesc: "Le texte courant (16px) exige un contraste >= 4.5:1 (WCAG AA). Réservez la couleur d'accent uniquement aux CTA principaux.",
      lab3Cta: "CTA d'accent 10 %",
      lab3Ratio: "RATIO DE CONTRASTE",
      lab3Presets: "Palettes prédéfinies 60-30-10",
      lab3Preset1: "Cobalt Minéral",
      lab3Preset2: "Obsidienne Sombre",
      lab3Preset3: "Botanique",
      lab3Preset4: "Corail Signal",
      lab3Ink: "Couleur texte HEX",
      lab3Bg: "Couleur fond HEX",
      lab4Prox: "Proximité",
      lab4ProxD: "L'espacement suffit à grouper proprement les éléments sans tout enfermer dans des cadres lourds.",
      lab4Sim: "Similarité",
      lab4SimD: "Une couleur et une forme partagées signalent aussitôt une fonction ou un statut commun.",
      lab4Clos: "Clôture (Kanizsa)",
      lab4ClosD: "Le cerveau perçoit une forme complète même lorsqu'aucun contour n'est tracé.",
      lab4Cont: "Continuité",
      lab4ContD: "L'œil suit naturellement les lignes visuelles fluides à travers mises en page et graphiques.",
      lab4Fig: "Figure / Fond",
      lab4FigD: "Une séparation tonale nette détache proprement dialogues et cartes prioritaires.",
      lab4Com: "Région commune",
      lab4ComD: "Une légère teinte de fond regroupe les éléments plus vite que des bordures épaisses.",
      lab4Tokens: "Cascade de Design Tokens en 3 niveaux",
      lab4Fitts: "Loi de Fitts (Zone tactile)",
      lab5Info: "Requête d'information",
      lab5Comm: "Comparatif commercial",
      lab5Trans: "Local / Achat immédiat",
      lab5SeoH: "Classer en organique",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citations LLM",
      lab5CeoH: "UX & conversion",
      lab5CwvTitle: "Core Web Vitals (Seuils exacts)",
      lab5Lcp: "LCP (Chargement)",
      lab5Inp: "INP (Réactivité)",
      lab5Cls: "CLS (Stabilité)",
      lab6Title: "Flexbox 1D contre CSS Grid 2D",
      lab6Desc: "Utilisez Flexbox pour les barres sur un axe et rangées de boutons ; utilisez CSS Grid pour les mises en page Bento 2D et l'architecture de page.",
      lab6Between: "Flex : Espacé",
      lab6Wrap: "Flex : Retour ligne",
      lab6Bento: "Grid : Bento 7/5",
      lab6Col3: "Grid : 3 colonnes",
      lab6Gap: "Gouttière (Gap)",
      lab7Linear: "Linéaire (mécanique : à éviter en UI)",
      lab7EaseIn: "Ease-In (paraît lente au clic)",
      lab7EaseOut: "Ease-Out (standard UI réactif)",
      lab7Spring: "Rebond tactile ressort",
      lab7Title: "Ressentez pourquoi Ease-Out l'emporte en UI",
      lab7Desc: "Les 4 pastilles arrivent exactement à la même milliseconde, mais Ease-Out paraît instantané car il réagit dès la première image.",
      lab7Dur: "Durée de transition",
      lab7Btn: "Lancer la course (Comparer les courbes)",
      lab8BeforeBtn: "Avant : Désordre à poids égal",
      lab8AfterBtn: "Après : Hiérarchie Von Restorff",
      lab8Sub: "Texte et tarifs identiques : seule la hiérarchie visuelle change.",
      lab8Rec: "Recommandé",
      lab8NoteBefore: "AVANT : Poids identiques, bordures concurrentes, aucun point focal — le visiteur hésite (loi de Hick) et repart.",
      lab8NoteAfter: "APRÈS : Contraste d'échelle net, palier focal Von Restorff, accent 60-30-10 maîtrisé et bénéfices lisibles en un coup d'œil.",
      lab9Title: "Générateur de tokens OKLCH clair & sombre",
      lab9Desc: "Faites glisser un angle de teinte (Hue) pour générer instantanément des tokens CSS équilibrés pour papier clair, obsidienne sombre et accent vif.",
      lab9Hue: "Angle de teinte marque (0-360°)",
      lab9Chroma: "Chroma d'accent (Intensité)",
      lab9Copy: "Copier les tokens CSS clair & sombre",
      lab9Copied: "Tokens CSS copiés !",

      /* Launch Gate */
      gateTitle: "Launch Gate interactif de mise en production",
      gateSub: "Cochez chaque critère technique déjà validé par votre site. Copiez ensuite un prompt IA généré automatiquement étape par étape pour corriger UNIQUEMENT les points restants.",
      gateScoreLabel: "SCORE LAUNCH",
      gateCopyFix: "Copier le prompt correctif pour les points non cochés",
      gateReset: "Réinitialiser la liste",
      gateReadyAll: "16/16 Prêt pour la mise en ligne !",
      gateCopiedPrefix: "Prompt correctif copié !",
      gateRemainingTpl: "{done}/{total} validés — {left} restants",
      gateTrackVisual: "Visuel & Thème",
      gateTrackSpeed: "Vitesse & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Sécurité & Lancement",

      /* Prompts Studio */
      bpTitle: "30 prompts prêts pour des sites de production",
      bpSub: "Des prompts clairs en 5 étapes conçus pour des sites mémorables, Next.js + Tailwind v4, GSAP + Lenis gratuits, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO et en-têtes de sécurité.",
      bpViewAll: "Ouvrir le Prompt Studio (Les 30 + Personnalisation)",
      promptsPageTitle: "30 prompts IA de production web",
      promptsPageLead: "Renseignez les détails de votre projet une seule fois ci-dessous et les 30 plans étape par étape se mettent à jour en direct. Les prompts restent en anglais pour une précision maximale des modèles.",
      promptsSearchPh: "Chercher des étapes : Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nom",
      varNicheLabel: "[NICHE] Secteur",
      varAudienceLabel: "[AUDIENCE] Public cible",
      varMoodLabel: "[MOOD] Direction visuelle",
      varProjectPh: "ex. Atelier Solis",
      varNichePh: "ex. studio d'architecture indépendant",
      varAudiencePh: "ex. particuliers et fondateurs",
      varMoodPh: "ex. papier minéral architectural + cobalt",
      pCatAll: "Tous (30)",
      pCatBuild: "01. Architecture marquante",
      pCatCraft: "02. Interaction & Motion",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Vitesse & Vitals",
      pCatUx: "05. Mobile & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Production & Lancement",
      promptLangNote: "Prompt en anglais (optimisé IA)",
      copyBtn: "Copier le prompt",
      copiedBtn: "Copié !",
      emptyPrompts: "Aucun modèle de prompt trouvé pour",

      /* Gallery */
      gal1Title: "Savoir-faire graphique & systèmes couleur",
      gal1Sub: "CMJN, Pantone, fond perdu, hiérarchie optique",
      gal2Title: "Systèmes UI & finition interactive",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Espace, grilles & vitesse",
      gal3Sub: "Subgrid, animation 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matrice de recherche moderne : SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Les différences exactes entre disciplines de visibilité et de conversion, et ce que vous optimisez en production.",
      thAcronym: "Sigle",
      thFullName: "Nom complet",
      thSurface: "Surface",
      thOptimize: "Ce que vous optimisez",
      thKpi: "KPI clé",
      mxSeoOpt: "Hygiène crawl/index, Core Web Vitals, hiérarchie On-Page, Schema JSON-LD, cocons thématiques et liens entrants.",
      mxSeoKpi: "Positions, clics, CTR",
      mxAioOpt: "Synthèses Answer-First de 40 à 60 mots juste sous les H2, listes HTML propres et preuves E-E-A-T.",
      mxAioKpi: "Citations AI Overviews",
      mxGeoOpt: "Chiffres vérifiables, tableaux comparatifs HTML, Entity Schema (sameAs), bots d'exploration IA et /llms.txt.",
      mxGeoKpi: "Part de voix LLM",
      mxCeoOpt: "Publication experte structurée (Pilier + Cluster + outils interactifs) alimentant SEO et GEO.",
      mxCeoKpi: "Autorité thématique",
      mxSxoOpt: "Chargement sous 1.8s, interface mobile nette, formulaires fluides et hiérarchie visuelle lisible.",
      mxSxoKpi: "Taux de conversion (%)",

      /* Encyclopedia */
      glossaryTitle: "Encyclopédie complète : 660 termes de métier & stack",
      glossarySub: "Explorez 660 concepts réels en design graphique, Next.js App Router, GSAP, Tailwind v4, Three.js, design systems Big Tech, Supabase RLS, Stripe et SEO/AIO/GEO.",
      searchPlaceholder: "Rechercher parmi 660 termes : Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "MAÎTRISÉS",
      loadMore: "Charger plus de termes",
      showAll: "Tout afficher (660)",
      practiceTag: "EN PRATIQUE / IA :",
      emptyTerms: "Aucun terme correspondant pour",

      /* FAQs */
      faqTitle: "Questions fréquentes",
      faq1Q: "Faut-il savoir coder pour utiliser Plinta ?",
      faq1A: "Non. Chaque terme, laboratoire visuel et prompt en 5 étapes est conçu pour des designers modernes qui pilotent des outils IA (Antigravity, Claude, Cursor, Lovable, Bolt) sans coder à la main.",
      faq2Q: "Plinta est-il 100 % gratuit et open source ?",
      faq2A: "Oui. Publié sous licence MIT, sans abonnement payant, sans inscription et sans clé API. Tout ce qu'enseignent les formations coûteuses est documenté ici librement.",
      faq3Q: "Pourquoi les prompts IA restent-ils en anglais ?",
      faq3A: "Même lorsque vous parcourez l'interface dans l'une des 14 langues, conserver les modèles de prompts en anglais technique précis garantit une exécution optimale des specs CSS, WCAG, SEO et sécurité par les modèles.",
      faq4Q: "Comment utiliser le personnalisateur du Prompt Studio ?",
      faq4A: "Ouvrez la page Prompts IA, saisissez une seule fois le Nom du projet, le Secteur, le Public cible et le Ton visuel : les 30 plans de production se mettent à jour en direct pour être copiés en un clic.",
      faq5Q: "Le Launch Gate sauvegarde-t-il ma progression ?",
      faq5A: "Oui. Votre liste de contrôle, les termes maîtrisés, les tâches de la feuille de route, le thème choisi et la langue restent enregistrés localement via localStorage, sans aucun pistage.",
      faq6Q: "Puis-je utiliser ces prompts avec React, Next.js ou du HTML pur ?",
      faq6A: "Oui. Chaque étape repose sur des fondamentaux universels du web : tokens, mise en page concentrique, Core Web Vitals, accessibilité, Schema relié et en-têtes HTTP de sécurité adaptés à toute stack.",

      /* Resources & Footer */
      resourcesTitle: "36 documentations officielles, design systems & standards ouverts",
      resourcesSub: "Documentation officielle d'Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare et du W3C.",
      supportTitle: "Concevez et lancez de meilleurs sites gratuitement",
      supportDesc: "Ressource visuelle open source pour les designers web modernes assistés par IA. Explorez les 30 prompts de production, suivez le plan en 7 phases ou ajoutez une étoile sur GitHub.",
      btnGithubRepo: "Dépôt GitHub",
      footerResources: "Ressources",
      footerProject: "Projet",
      footerFaq: "Questions fréquentes",
      footerTag: "Référence visuelle ouverte en 14 langues pour les designers web IA modernes",
      footerLegal: "Licence MIT · Zéro pistage · Zéro paywall",

      /* Roadmap & 404 */
      roadmapTitle: "Parcours de maîtrise étape par étape en 7 phases",
      roadmapLead: "Suivez la progression exacte pensée pour les designers modernes guidant l'IA afin de livrer des projets complets en production sans coder manuellement.",
      progressPlan: "PROGRESSION DU PARCOURS",
      errTitle: "HTTP 404 : Page hors de la grille",
      errDesc: "Cette URL n'existe pas. Une architecture de production propre renvoie un véritable code 404 avec parité immédiate de thème et des liens clairs pour revenir sur le site.",
      errBack: "Retour à Plinta",

      nonBgNotice: "Note : L'interface, les 9 laboratoires, le Launch Gate, la FAQ, les titres/explications des prompts et l'aperçu de la feuille de route sont traduits en français. Les modèles techniques de prompts et les 660 définitions détaillées du glossaire restent en anglais technique standard.",

      /* Dynamic Audit Rows (Story 1) */
      auditBefore: [
        { k: "theme-fouc", d: "Flash blanc lors du changement de page en mode sombre", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Barre de défilement horizontale (+28px) à 390px de large", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "L'image Hero utilise loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contraste des légendes atténuées à 3.2:1 (4.5:1 requis)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Aucune configuration d'en-têtes CSP ou HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script de démarrage dans <head> + synchro bfcache actifs", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zéro débordement sur 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + préchargement WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tous les textes & surfaces sombres >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options et nosniff prêts", s: "PASS", c: "chip-pass" }
      ],

      /* 16 Launch Gates */
      gates: {
        g1: "Script de démarrage clair/sombre Zero-FOUC dans <head> + synchro bfcache pageshow",
        g2: "Tokens couleur 60-30-10 maîtrisés & rayons de bordure concentriques",
        g3: "Zéro débordement horizontal à 390px et 320px + cibles tactiles 44px",
        g4: "Contraste WCAG 2.2 AA (>= 4.5:1) & anneaux :focus-visible visibles",
        g5: "L'image LCP Hero possède fetchpriority='high' (jamais en lazy-load)",
        g6: "width/height explicites sur chaque image & polices de secours calibrées (CLS 0)",
        g7: "Transitions GPU uniquement (transform/opacity) + prefers-reduced-motion",
        g8: "Polices WOFF2 auto-hébergées par sous-ensembles + scripts JS différés",
        g9: "<title>, <meta description>, canonical uniques & Open Graph 1200x630",
        g10: "Schema JSON-LD @graph relié (Organization + WebSite + FAQ)",
        g11: "Résumés Answer-First sous H2 (40-60 mots) + tableaux comparatifs HTML sémantiques",
        g12: "robots.txt (bots IA configurés), sitemap.xml & /llms.txt",
        g13: "En-têtes de sécurité HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Page 404 personnalisée + formulaire testé avec pot de miel anti-spam",
        g15: "Aucune clé API ni fichier .env exposé & .gitignore propre",
        g16: "SSL HTTPS vérifié, analytique respectueuse de la vie privée & Search Console soumis"
      },

      prompts: {
        p01: {
          title: "Site vitrine phare complet étape par étape (niveau studio primé)",
          why: "Un plan clair en 5 étapes qui guide tout agent de code IA d'un dossier vide vers un site cohérent et soigné, sans aucun cliché de modèle générique."
        },
        p02: {
          title: "Section Hero atmosphérique avec aperçu interactif encadré",
          why: "Les 3 premières secondes décident de l'attention. Associe dégradé texturé, typographie magistrale, navigation flottante et cadre de prévisualisation interactif."
        },
        p03: {
          title: "Architecture de thème clair & sombre sans flash (Zero-FOUC)",
          why: "Élimine définitivement les clignotements blancs/noirs lors de la navigation multi-pages, du retour via bfcache et des schémas SVG mal contrastés."
        },
        p04: {
          title: "Pied de page monumental distinctif avec halo lumineux",
          why: "Transforme le bas de page en une bande éditoriale mémorable avec navigation claire, appel à l'action et logotype pleine largeur."
        },
        p05: {
          title: "Sections narratives alternées carte-dans-carte avec visuels interactifs",
          why: "Remplace les longs blocs de texte par des cartes 50/50 alternées hébergeant des mini-interfaces cliquables et un cadrage concentrique."
        },
        p06: {
          title: "Micro-interactions tactiles à 60fps & chorégraphie de scroll GPU",
          why: "Apporte une réactivité matérielle aux boutons, onglets, infobulles et apparitions au défilement uniquement sur GPU, avec respect de prefers-reduced-motion."
        },
        p07: {
          title: "Module interactif de comparaison Avant / Après par embranchement",
          why: "Construit une preuve visuelle limpide (d'un même besoin vers un résultat amateur face à une version maîtrisée) qui convainc immédiatement."
        },
        p08: {
          title: "Calculateur / micro-outil interactif en direct",
          why: "Crée un widget interactif sans inscription (calculateur, configurateur, simulateur) qui décuple l'engagement, les partages et les liens naturels."
        },
        p09: {
          title: "Refonte Core Web Vitals : LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimise méthodiquement la vitesse de chargement, la réactivité et la stabilité visuelle pour atteindre 95 à 100 sur Lighthouse mobile."
        },
        p10: {
          title: "Typographie WOFF2 auto-hébergée & échelle fluide par clamp()",
          why: "Supprime la latence des serveurs tiers, les risques RGPD et les décalages de texte au chargement grâce aux métriques de repli alignées."
        },
        p11: {
          title: "Pipeline média adaptatif (AVIF/WebP, srcset, affiches vidéo)",
          why: "Met fin aux fichiers surdimensionnés grâce aux formats modernes, aux largeurs srcset adaptées et aux vidéos d'ambiance allégées."
        },
        p12: {
          title: "Cure d'amaigrissement du code & suppression des dépendances inutiles",
          why: "Supprime le CSS mort, les paquets superflus et les conteneurs DOM redondants pour livrer un frontend rapide, léger et maintenable."
        },
        p13: {
          title: "Refonte mobile de précision 390px & 320px sans débordement",
          why: "Garantit que chaque section, tableau, en-tête et fenêtre modale paraît natif sur smartphones 390px et 320px sans aucune coupure horizontale."
        },
        p14: {
          title: "Audit complet d'accessibilité WCAG 2.2 AA & navigation clavier",
          why: "Fiabilise les contrastes, l'ordre de tabulation, les états ARIA, la gestion du focus et les repères sémantiques pour passer WCAG 2.2 AA."
        },
        p15: {
          title: "Rédaction orientée conversion & tunnel sans friction (CRO)",
          why: "Élimine les formules creuses d'IA, clarifie la proposition de valeur, hiérarchise les CTA et allège les formulaires pour maximiser les demandes."
        },
        p16: {
          title: "États limites complets : squelettes, vide, erreur & page 404",
          why: "Soigne chaque cas réel — squelettes sans CLS, recherche sans résultat, erreurs de saisie et page 404 habillée — pour un produit abouti."
        },
        p17: {
          title: "SEO technique complet, balises méta, Open Graph & Sitemap",
          why: "Met en place une indexation propre, des titres et descriptions uniques, des canoniques, des cartes sociales 1200x630, robots.txt et sitemap.xml."
        },
        p18: {
          title: "Architecture d'entités reliées Schema JSON-LD (@graph)",
          why: "Construit un graphe JSON-LD Schema.org valide reliant marque, site web, services et FAQ sans aucune erreur de validation."
        },
        p19: {
          title: "Architecture GEO & AIO pour citations dans ChatGPT, Perplexity & Gemini",
          why: "Structure les titres, réponses directes d'ouverture, tableaux comparatifs, accès crawlers et /llms.txt afin d'être cité par les moteurs IA."
        },
        p20: {
          title: "Système multilingue (i18n) propre sans reliquats non traduits",
          why: "Relie un dictionnaire centralisé à un sélecteur par drapeaux SVG, une préférence persistante et une mise à jour instantanée du DOM."
        },
        p21: {
          title: "En-têtes de sécurité HTTP & mise en cache (Vercel / Cloudflare)",
          why: "Produit des configurations prêtes pour l'emploi avec en-têtes CSP, HSTS, X-Frame et règles de cache immuable pour viser la note A+."
        },
        p22: {
          title: "Formulaire de contact de production (validation, anti-spam, envoi)",
          why: "Transforme un formulaire statique en canal fiable avec validation accessible, pot de miel discret et livraison d'e-mails serverless."
        },
        p23: {
          title: "Audit impitoyable pré-lancement & passe de correction immédiate",
          why: "Force l'IA à abandonner la complaisance, traquer les défauts réels (visuel, mobile, SEO, contraste), les classer et corriger l'essentiel d'un coup."
        },
        p24: {
          title: "Déploiement en ligne, DNS domaine, analytique RGPD & passation client",
          why: "Fournit un guide complet de mise en production : Git vers Vercel/Cloudflare, DNS/SSL, mesure sans cookies et manuel de prise en main client."
        },
        p25: {
          title: "Architecture de production Next.js App Router + Tailwind CSS v4",
          why: "Suit l'architecture officielle Next.js 15/16 et Tailwind v4 : Server Components par défaut, next/font, next/image, Metadata API et next/og."
        },
        p26: {
          title: "Suite gratuite GSAP (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Chorégraphie des animations éditoriales fluides synchronisées avec Lenis tout en imposant gsap.context(), matchMedia() et reduced-motion."
        },
        p27: {
          title: "Hero 3D interactif Three.js / R3F (Draco, KTX2 & zéro fuite VRAM)",
          why: "Déploie une scène 3D légère et sûre sur mobile avec compression Draco + KTX2, pixel ratio plafonné, rendu à la demande, dispose() et repli WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + webhooks Stripe idempotents & Resend",
          why: "Sécurise l'authentification SaaS, la Row Level Security Postgres, la vérification des webhooks Stripe et l'envoi d'e-mails transactionnels."
        },
        p29: {
          title: "Finition niveau Big Tech & standards sénior (C.R.A.P., grille 8px)",
          why: "Applique l'exigence d'Apple HIG, Stripe et Linear : espacement strict 4/8px, ombres multicouches, chiffres tabulaires et tests de cas extrêmes."
        },
        p30: {
          title: "Tests E2E Playwright, régression visuelle & CI/CD GitHub Actions",
          why: "Automatise les parcours critiques sur 1440px, 768px et 390px, les captures de régression, les tests axe et le contrôle qualité avant mise en ligne."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Semaines 1 à 2",
          title: "Fondamentaux du savoir-faire visuel et du design graphique",
          summary: "Avant de courir après les effets logiciels ou les modes, maîtrisez les cinq piliers immuables : typographie, hiérarchie, systèmes de grilles, couleur et espace négatif. Ils gouvernent affiches, identités de marque, apps mobiles et sites web."
        },
        "phase-2": {
          weeks: "Semaines 3 à 4",
          title: "Design UI, Auto Layout, composants et design systems",
          summary: "Passez des visuels statiques à l'ingénierie systématique d'interfaces. Maîtrisez la grille spatiale de 8px, les design tokens, les états interactifs des composants et la vérification du contraste WCAG."
        },
        "phase-3": {
          weeks: "Semaines 5 à 6",
          title: "Psychologie UX, architecture de l'information et tests utilisateurs",
          summary: "C'est ce qui distingue un simple décorateur d'un product designer très recherché. Apprenez la psychologie de décision humaine, les parcours sans friction, les audits heuristiques et les vrais tests d'utilisabilité."
        },
        "phase-4": {
          weeks: "Semaines 7 à 8",
          title: "Architecture web, maîtrise HTML/CSS, animation et performance",
          summary: "Même en tant que spécialiste du design, maîtriser le HTML sémantique, le CSS Box Model, Grid/Flexbox, la typographie fluide clamp() et les Core Web Vitals démultiplie votre valeur."
        },
        "phase-5": {
          weeks: "Semaines 9 à 10",
          title: "Maîtrise complète du SEO : Technique, On-Page et Off-Page",
          summary: "Comprenez comment les moteurs explorent, restituent, indexent et classent les pages. Un site magnifique sans visibilité organique reste un panneau publicitaire au milieu du désert."
        },
        "phase-6": {
          weeks: "Semaines 11 à 12",
          title: "AIO, GEO, CEO / SXO et processus client niveau sénior",
          summary: "Réunissez toutes les compétences dans l'expertise la plus demandée aujourd'hui : concevoir des sites et moteurs de contenu qui se classent sur Google, obtiennent des citations dans ChatGPT/Perplexity/Gemini et convertissent les visites."
        },
        "phase-7": {
          weeks: "Semaines 13 à 14",
          title: "Designer web IA moderne (Zero-Code) : du brief au lancement client",
          summary: "Tout le nécessaire pour livrer seul des sites complets de niveau agence via des agents IA sans coder à la main : spécifications DESIGN.md, workflows MCP, Git, Vercel/Cloudflare, DNS, formulaires et passation."
        }
      }
    },

    it: {
      /* Navigation & Common */
      skipLink: "Vai al contenuto",
      navAtlas: "Plinta",
      navGodMode: "Guida God-Mode",
      navTools: "Strumenti (47)",
      navArticles: "Articoli",
      navHistory: "Storia",
      catArtSketch: "Arte e Schizzi",
      catArch: "Architettura e Storia",
      catBackend: "Backend e Sistemi",
      catDevops: "Sicurezza, Git e DevOps",
      catAiEng: "AI Eng e Senior",
      eli5Tag: "IMMAGINALO COME:",
      lvlLabel: "LIVELLO:",
      lvlAll: "Tutti i livelli",
      lvlNewbie: "Principiante",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratori",
      navAiPrompts: "Prompt IA",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glossario (660)",
      navRoadmap: "Percorso",
      themeTitle: "Cambia tema scuro / chiaro",
      chooseLangLabel: "Scegli lingua",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NUOVO",
      heroPill: "30 prompt passo passo per siti web pronti per la produzione ->",
      heroTitle: "L'atlante visivo del mestiere per web designer IA",
      heroLead: "Padroneggia 660 concetti reali tra graphic design, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, sicurezza Supabase/Stripe e SEO/AIO/GEO senza scrivere codice a mano.",
      heroCopyPill: "$ Copia la specifica di produzione in 1 riga",
      ctaLabs: "Apri i 9 laboratori visivi",
      ctaPrompts: "30 prompt di produzione",
      ctaRoadmap: "Piano passo passo",
      ctaGlossary: "Torna al glossario (660)",
      copiedShort: "Copiato!",

      /* Hero Showcase */
      scTabTokens: "Token 60-30-10",
      scTabChecks: "Autoverifica browser",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRONTO PER PRODUZIONE",
      scTokTitle: "Carta minerale + profondità concentrica",
      scTokDesc: "Una regola rigorosa fatta di 60 % tela calma, 30 % superfici elevate e 10 % accento cobalto luminoso dona autorevolezza visiva sia in tema chiaro che scuro.",
      sw60: "60 % Base",
      sw30: "30 % Superficie",
      sw10: "10 %",
      scKpiContrast: "Contrasto",
      scKpiRadii: "Raggi",
      scKpiConcentric: "Concentrici",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Verifica ogni viewport prima del rilascio",
      scChkDesc: "Una buona regia IA non si ferma al desktop da 1440px. Controlla tablet 768px, smartphone 390px, aree touch, anelli di focus e persistenza del tema con Indietro/Avanti.",
      scChk1Desc: "0px di scorrimento orizzontale in tutte le sezioni",
      scChk2Desc: "Tutti i pulsanti e link >= 44x44px",
      scChk3Desc: "Zero sfarfallii al ricaricamento o tasto Indietro",
      scVitTitle: "Velocità sotto i 2 secondi & zero salti di layout",
      scVitDesc: "Precarica i subset WOFF2 critici, imposta fetchpriority=\"high\" sul media LCP principale, blocca width/height sulle immagini e anima solo proprietà GPU.",
      scVitClsNote: "Zero spostamento",
      scGeoTitle: "Posizionati su Google e ottieni citazioni nelle ricerche IA",
      scGeoDesc: "Unisci sintesi Answer-First da 40-60 parole sotto titoli H2 descrittivi a tabelle comparative semantiche, entità JSON-LD @graph collegate, regole per bot IA e /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Collegato",
      scGeoBots: "Bot GEO",
      scGeoOpen: "Aperti",
      scGeoIndex: "Indice",
      scGeoAiReady: "Pronto per IA",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regola testo leggibile",
      cheat1Rule: "Testo minimo 16px, interlinea 1.55-1.65, massimo 65 caratteri per riga.",
      cheat2Label: "Soglia di contrasto WCAG",
      cheat2Rule: "Il testo normale supera 4.5:1 di contrasto; titoli grandi e icone superano 3:1.",
      cheat3Label: "Target touch di Fitts",
      cheat3Rule: "Ogni pulsante, chip e link mobile supera i 44px di altezza su smartphone.",
      cheat4Label: "Motion GPU Ease-Out",
      cheat4Rule: "Anima solo transform e opacity con ease-out; vieta spostamenti di layout.",
      cheat5Label: "Standard di velocità reale",
      cheat5Rule: "Hero rapido (LCP), zero salti (CLS 0), clic immediato (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Il divario tra un output IA generico e la cura da produzione",
      storiesSub: "Clicca gli interruttori interattivi dentro ogni scheda per vedere come la disciplina ingegneristica trasforma estetica, velocità e conversione.",
      story1Title: "Intercetta bug visivi e di tema prima degli utenti",
      story1Desc: "Le generazioni IA grezze lasciano spesso lampi bianchi al cambio pagina, overflow a 390px, immagini hero pigre e contrasto debole. Alterna tra Round 1 e il passaggio di correzione.",
      storyAuditHead: "Verifiche browser e tema",
      storyAuditBtnFix: "Esegui fix di produzione ->",
      storyAuditBtnRaw: "Mostra problemi Round 1",
      storyAuditR1: "Round 1 (Output IA grezzo)",
      storyAuditR2: "Round 2 (Corretto)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Velocità e gerarchia visiva moltiplicano le conversioni reali",
      story2Desc: "Ogni secondo tolto al Largest Contentful Paint e ogni salto di layout eliminato aumenta la permanenza da mobile. Confronta un template pesante con una build snella da produzione.",
      storyPerfBtnUnopt: "Confronta template non ottimizzato",
      storyPerfBtnOpt: "Applica ottimizzazione di produzione ->",
      storyPerfHead: "Telemetria di produzione",
      storyPerfSub: "Dati reali mobile (7 giorni)",
      kpiLcpSpeed: "Velocità LCP",
      kpiClsShift: "Spostamento CLS",
      kpiConversion: "Conversione",
      dayMon: "Lun", dayTue: "Mar", dayWed: "Mer", dayThu: "Gio", dayFri: "Ven", daySat: "Sab", daySun: "Dom",

      /* Prompt Fork Comparison */
      promptsTitle: "Stesso modello IA. Prodotto completamente diverso.",
      promptsSub: "Un lessico tecnico preciso e istruzioni chiare passo passo eliminano i template amatoriali fin dalla prima generazione.",
      forkSharedLabel: "OBIETTIVO COMUNE",
      forkSharedGoal: "Costruire un sito SaaS o di studio veloce e ad alta conversione, riconoscibile su desktop e mobile 390px, con tema scuro impeccabile e posizionato su Google e motori IA.",
      forkBadPill: "Prompt vago da 1 riga",
      forkBadQuote: "\"Fammi un sito moderno e figo con animazioni, dark mode e SEO.\"",
      forkBad1: "Solito gradiente viola-indaco dietro testo centrato generico",
      forkBad2: "3 riquadri identici con icone e frasi vuote fatte con lo stampino",
      forkBad3: "Lampo bianco quando si cambia pagina in modalità scura",
      forkBad4: "Overflow mobile a 390px + immagini pesanti da 4 MB non ottimizzate",
      forkBad5: "Assenza di Schema JSON-LD, card Open Graph e header CSP",
      forkWinPill: "Prompt di produzione passo passo",
      forkWinQuote: "\"Passo 1: token 60-30-10 + boot zero-FOUC in head. Passo 2: hero atmosferico + tipo clamp(). Passo 3: target 390px e 44px. Passo 4: LCP < 1.8s, WCAG AA, JSON-LD @graph e header CSP.\"",
      forkWin1: "Gerarchia di superfici minerale o ossidiana di livello editoriale",
      forkWin2: "Cornici concentriche, grana leggera e risposta tattile a 60fps",
      forkWin3: "Tema Zero-FOUC + sincronizzazione cache Indietro/Avanti",
      forkWin4: "1.1s LCP, 0.00 CLS, contrasto WCAG 2.2 AA verificato",
      forkWin5: "SEO/AIO/GEO completo + header di sicurezza Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Tutti (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Graphic Design",
      catWeb: "Web & Motion",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Tecnica",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produzione & Sicurezza",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografia, crenatura, CMYK/RGB/Pantone, abbondanza di stampa, vettoriale vs raster, grana pellicola e inquadratura ottica.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animazioni legate allo scroll, View Transitions e Zero-FOUC.",
      descUiux: "Psicologia della Gestalt, leggi di Fitts e Hick, WCAG 2.2 AA, Optimistic UI, skeleton loader e moduli ad alta conversione.",
      descSeo: "Igiene di crawl e indicizzazione, intento di ricerca, cluster tematici, Schema JSON-LD @graph collegato e Core Web Vitals.",
      descAiSearch: "AI Overviews, citazioni su ChatGPT e Perplexity, accesso OAI-SearchBot, coerenza d'entità, llms.txt e SXO.",
      descAiWork: "Header di sicurezza CSP e HSTS, caching Edge/Brotli su CDN, DNS Vercel/Cloudflare, analitica GDPR e consegna al cliente.",

      /* 9 Visual Labs */
      labsTitle: "9 laboratori visivi interattivi",
      labsSub: "Ogni diagramma rispetta matematicamente le reali specifiche web e di stampa. Muovi gli slider e cambia preset per sentire il mestiere dal vivo.",
      tab1: "Tipo & Stampa",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Token",
      tab5: "Ricerca & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Curve di Motion",
      tab8: "Gerarchia & CRO",
      tab9: "Generatore OKLCH",
      lab1SampleHead: "Mestiere tipografico & ritmo",
      lab1SampleBody: "La lunghezza ottimale di riga (Measure) resta tra 55 e 75 caratteri (ch) con interlinea da 1.55 a 1.65. I grandi titoli display si compattano con tracking da -0.02em a -0.04em.",
      lab1Size: "Dimensione titolo",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Interlinea (line-height)",
      lab1Measure: "Larghezza riga (Measure)",
      lab1Print1: "Mantieni loghi e testo dentro la zona sicura verde.",
      lab1Print2: "Estendi gli sfondi fino al margine di abbondanza di 3 mm.",
      lab2Sizing: "box-sizing (confronta la geometria esatta)",
      lab2Width: "Larghezza dichiarata",
      lab2Padding: "Padding interno",
      lab2Border: "Bordo (Border)",
      lab2Margin: "Margine esterno",
      lab3PreviewTitle: "Equilibrio 60-30-10 & contrasto WCAG dal vivo",
      lab3PreviewDesc: "Il testo normale (16px) richiede >= 4.5:1 di contrasto (WCAG AA). Riserva l'accento esclusivamente ai CTA principali.",
      lab3Cta: "CTA Accento 10 %",
      lab3Ratio: "RAPPORTO DI CONTRASTO",
      lab3Presets: "Palette predefinite 60-30-10",
      lab3Preset1: "Cobalto Minerale",
      lab3Preset2: "Ossidiana Scura",
      lab3Preset3: "Botanica",
      lab3Preset4: "Corallo Segnale",
      lab3Ink: "Colore testo HEX",
      lab3Bg: "Colore sfondo HEX",
      lab4Prox: "Vicinanza",
      lab4ProxD: "Lo spazio da solo raggruppa gli elementi con pulizia senza chiudere tutto in riquadri pesanti.",
      lab4Sim: "Somiglianza",
      lab4SimD: "Colore e forma coerenti segnalano subito una funzione o uno stato condiviso.",
      lab4Clos: "Chiusura (Kanizsa)",
      lab4ClosD: "Il cervello percepisce una forma completa anche quando nessun bordo è disegnato.",
      lab4Cont: "Continuità",
      lab4ContD: "Lo sguardo segue naturalmente linee visive fluide attraverso layout e grafici.",
      lab4Fig: "Figura / Sfondo",
      lab4FigD: "Una netta separazione tonale porta in primo piano finestre di dialogo e schede principali.",
      lab4Com: "Regione comune",
      lab4ComD: "Una leggera tinta di sfondo raggruppa più rapidamente dei bordi spessi.",
      lab4Tokens: "Cascata di Design Token a 3 livelli",
      lab4Fitts: "Legge di Fitts (Area touch)",
      lab5Info: "Ricerca informativa",
      lab5Comm: "Confronto commerciale",
      lab5Trans: "Locale / Acquisto rapido",
      lab5SeoH: "Posizionarsi in organico",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citazioni LLM",
      lab5CeoH: "UX & conversione",
      lab5CwvTitle: "Core Web Vitals (Soglie esatte)",
      lab5Lcp: "LCP (Caricamento)",
      lab5Inp: "INP (Reattività)",
      lab5Cls: "CLS (Stabilità)",
      lab6Title: "Flexbox 1D contro CSS Grid 2D",
      lab6Desc: "Usa Flexbox per barre su un solo asse e file di pulsanti; usa CSS Grid per layout Bento 2D e architettura di pagina.",
      lab6Between: "Flex: Distribuito",
      lab6Wrap: "Flex: A capo",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 colonne",
      lab6Gap: "Spaziatura (Gap)",
      lab7Linear: "Lineare (robotica: evitare in UI)",
      lab7EaseIn: "Ease-In (lenta alla risposta del clic)",
      lab7EaseOut: "Ease-Out (standard UI reattivo)",
      lab7Spring: "Rimbalzo tattile a molla",
      lab7Title: "Scopri perché Ease-Out vince in ogni UI",
      lab7Desc: "Tutti e 4 i cursori arrivano esattamente allo stesso millisecondo, ma Ease-Out appare istantaneo perché reagisce subito al frame 1.",
      lab7Dur: "Durata transizione",
      lab7Btn: "Avvia gara (Confronta curve)",
      lab8BeforeBtn: "Prima: Caos a peso uguale",
      lab8AfterBtn: "Dopo: Gerarchia Von Restorff",
      lab8Sub: "Testo e prezzi identici: cambia solo la gerarchia visiva.",
      lab8Rec: "Consigliato",
      lab8NoteBefore: "PRIMA: Pesi identici, bordi in competizione, zero punto focale: l'utente si blocca (Legge di Hick) ed esce.",
      lab8NoteAfter: "DOPO: Contrasto di scala netto, livello focale Von Restorff, accento 60-30-10 misurato e risultati subito leggibili.",
      lab9Title: "Generatore di token OKLCH chiaro & scuro",
      lab9Desc: "Scorri un solo angolo Hue per generare all'istante token CSS percettivamente bilanciati per carta chiara, ossidiana scura e accento vivido.",
      lab9Hue: "Angolo Hue del brand (0-360°)",
      lab9Chroma: "Croma dell'accento (Intensità)",
      lab9Copy: "Copia token CSS chiaro & scuro",
      lab9Copied: "Token CSS copiati!",

      /* Launch Gate */
      gateTitle: "Launch Gate interattivo di produzione",
      gateSub: "Spunta ogni requisito tecnico già superato dal tuo sito. Poi copia un prompt IA generato automaticamente passo passo per risolvere SOLO le lacune rimaste.",
      gateScoreLabel: "PUNTEGGIO LAUNCH",
      gateCopyFix: "Copia prompt correttivo per i punti non spuntati",
      gateReset: "Azzera checklist",
      gateReadyAll: "16/16 Pronto al lancio!",
      gateCopiedPrefix: "Prompt correttivo copiato!",
      gateRemainingTpl: "{done}/{total} superati — ne mancano {left}",
      gateTrackVisual: "Visivo & Tema",
      gateTrackSpeed: "Velocità & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Sicurezza & Lancio",

      /* Prompts Studio */
      bpTitle: "30 prompt pronti per siti web in produzione",
      bpSub: "Prompt chiari e numerati in 5 passi progettati per siti memorabili, Next.js + Tailwind v4, GSAP + Lenis gratuiti, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO e header di sicurezza.",
      bpViewAll: "Apri Prompt Studio (Tutti i 30 + Personalizzazione)",
      promptsPageTitle: "30 prompt IA per siti web di produzione",
      promptsPageLead: "Compila i dati del tuo progetto una sola volta qui sotto e tutti i 30 schemi passo passo si aggiornano dal vivo. I prompt restano in inglese per garantire la massima precisione ai modelli IA.",
      promptsSearchPh: "Cerca passi: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nome",
      varNicheLabel: "[NICHE] Settore",
      varAudienceLabel: "[AUDIENCE] Pubblico",
      varMoodLabel: "[MOOD] Tono visivo",
      varProjectPh: "es. Atelier Solis",
      varNichePh: "es. studio boutique di architettura",
      varAudiencePh: "es. proprietari di casa e fondatori",
      varMoodPh: "es. carta minerale architettonica + cobalto",
      pCatAll: "Tutti (30)",
      pCatBuild: "01. Struttura memorabile",
      pCatCraft: "02. Interazione & Motion",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Velocità & Vitals",
      pCatUx: "05. Mobile & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produzione & Lancio",
      promptLangNote: "Prompt in inglese (ottimizzato per IA)",
      copyBtn: "Copia prompt",
      copiedBtn: "Copiato!",
      emptyPrompts: "Nessun modello di prompt trovato per",

      /* Gallery */
      gal1Title: "Mestiere grafico & sistemi colore",
      gal1Sub: "CMYK, Pantone, abbondanza, gerarchia ottica",
      gal2Title: "Sistemi UI & cura interattiva",
      gal2Sub: "Design Token, OKLCH, WCAG AA",
      gal3Title: "Spazio, griglie & velocità",
      gal3Sub: "Subgrid, movimento a 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matrice di ricerca moderna: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Le differenze esatte tra discipline di ricerca e conversione e cosa ottimizzare sui siti reali.",
      thAcronym: "Sigla",
      thFullName: "Nome completo",
      thSurface: "Contesto",
      thOptimize: "Cosa ottimizzi",
      thKpi: "KPI principale",
      mxSeoOpt: "Igiene crawl/index, Core Web Vitals, gerarchia On-Page, Schema JSON-LD, cluster tematici e backlink.",
      mxSeoKpi: "Posizioni, clic, CTR",
      mxAioOpt: "Sintesi Answer-First da 40-60 parole subito sotto gli H2, liste HTML pulite e prove E-E-A-T.",
      mxAioKpi: "Citazioni AI Overviews",
      mxGeoOpt: "Metriche verificabili, tabelle comparative HTML, Entity Schema (sameAs), bot di recupero IA e /llms.txt.",
      mxGeoKpi: "Quota di citazioni LLM",
      mxCeoOpt: "Pubblicazione esperta sistematica (Pillar + Cluster + strumenti interattivi) per alimentare SEO e GEO.",
      mxCeoKpi: "Autorevolezza tematica",
      mxSxoOpt: "Caricamento sotto 1.8s, UI mobile nitida, moduli senza attrito e gerarchia visiva chiara.",
      mxSxoKpi: "Tasso di conversione (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopedia completa: 660 termini di mestiere & stack",
      glossarySub: "Esplora 660 concetti reali tra graphic design, Next.js App Router, GSAP, Tailwind v4, Three.js, design system Big Tech, Supabase RLS, Stripe e SEO/AIO/GEO.",
      searchPlaceholder: "Cerca tra 660 termini: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "PADRONANZA",
      loadMore: "Carica altri termini",
      showAll: "Mostra tutti i 660",
      practiceTag: "IN PRATICA / IA:",
      emptyTerms: "Nessun termine trovato per",

      /* FAQs */
      faqTitle: "Domande frequenti",
      faq1Q: "Devo saper scrivere codice per usare Plinta?",
      faq1A: "No. Ogni termine, laboratorio visivo e prompt in 5 passi è pensato per designer moderni che guidano strumenti IA (Antigravity, Claude, Cursor, Lovable, Bolt) senza programmare a mano.",
      faq2Q: "Plinta è 100 % gratuito e open source?",
      faq2A: "Sì. Rilasciato con licenza MIT senza paywall, senza registrazioni e senza chiavi API. Tutto ciò che insegnano corsi costosi è documentato qui liberamente.",
      faq3Q: "Perché i prompt IA restano in inglese?",
      faq3A: "Anche quando navighi l'interfaccia in una delle 14 lingue, mantenere i template dei prompt in inglese tecnico preciso assicura che i modelli IA rispettino al massimo specifiche CSS, WCAG, SEO e sicurezza.",
      faq4Q: "Come si usa il personalizzatore del Prompt Studio?",
      faq4A: "Apri la pagina Prompt IA, inserisci una volta Nome progetto, Settore, Pubblico e Tono visivo: tutti i 30 blueprint di produzione si aggiornano dal vivo pronti per la copia in un clic.",
      faq5Q: "Il Launch Gate salva i miei progressi?",
      faq5A: "Sì. La tua checklist, i termini appresi, i compiti del percorso, il tema scelto e la lingua restano salvati localmente nel browser via localStorage senza alcun tracciamento.",
      faq6Q: "Posso usare questi prompt con React, Next.js o HTML puro?",
      faq6A: "Sì. Ogni passo riguarda principi universali di ingegneria web: token, layout concentrico, Core Web Vitals, accessibilità, Schema collegato e header HTTP di sicurezza per qualsiasi stack.",

      /* Resources & Footer */
      resourcesTitle: "36 documentazioni ufficiali, design system & standard aperti",
      resourcesSub: "Documentazione primaria di Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare e W3C.",
      supportTitle: "Progetta e pubblica siti migliori gratis",
      supportDesc: "Formazione visiva open source per moderni web designer IA. Esplora tutti i 30 prompt di produzione, segui il percorso in 7 fasi o lascia una stella su GitHub.",
      btnGithubRepo: "Repository GitHub",
      footerResources: "Risorse",
      footerProject: "Progetto",
      footerFaq: "Domande frequenti",
      footerTag: "Guida visiva aperta in 14 lingue per moderni web designer IA",
      footerLegal: "Licenza MIT · Zero tracciamento · Zero paywall",

      /* Roadmap & 404 */
      roadmapTitle: "Percorso di padronanza passo passo in 7 fasi",
      roadmapLead: "Segui la sequenza esatta progettata per designer moderni affiancati dall'IA che consegnano progetti completi in produzione senza codifica manuale.",
      progressPlan: "AVANZAMENTO DEL PERCORSO",
      errTitle: "HTTP 404: Pagina fuori griglia",
      errDesc: "Questo URL non esiste. Un'architettura di produzione pulita restituisce un vero stato 404 con parità immediata di tema e percorsi chiari per tornare al sito.",
      errBack: "Torna a Plinta",

      nonBgNotice: "Nota: L'interfaccia, i 9 laboratori, il Launch Gate, le FAQ, i titoli/spiegazioni dei prompt e la panoramica del percorso sono tradotti in italiano. I template tecnici dei prompt e le 660 definizioni dettagliate del glossario restano in inglese tecnico internazionale.",

      /* Dynamic Audit Rows (Story 1) */
      auditBefore: [
        { k: "theme-fouc", d: "Lampo bianco al cambio pagina in modalità scura", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Barra di scorrimento orizzontale (+28px) a 390px di larghezza", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "L'immagine Hero usa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contrasto del testo secondario a 3.2:1 (richiesti 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Nessuna configurazione per header di sicurezza CSP o HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script iniziale in <head> + sincronia bfcache attivi", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero overflow su 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preload WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tutti i testi e le superfici scure >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options e nosniff pronti", s: "PASS", c: "chip-pass" }
      ],

      /* 16 Launch Gates */
      gates: {
        g1: "Script iniziale Chiaro/Scuro Zero-FOUC in <head> + sincronia bfcache pageshow",
        g2: "Token colore 60-30-10 rigorosi & raggi di curvatura concentrici",
        g3: "Zero overflow orizzontale a 390px e 320px + aree touch da 44px",
        g4: "Contrasto WCAG 2.2 AA (>= 4.5:1) & anelli :focus-visible ben visibili",
        g5: "L'immagine LCP dell'Hero usa fetchpriority='high' (mai lazy-load)",
        g6: "width/height espliciti su tutte le immagini & fallback font calibrati (CLS 0)",
        g7: "Transizioni solo GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Font WOFF2 self-hosted con subset + script JS con defer",
        g9: "<title>, <meta description>, canonical univoci & Open Graph 1200x630",
        g10: "Schema JSON-LD @graph collegato (Organization + WebSite + FAQ)",
        g11: "Sintesi Answer-First sotto H2 (40-60 parole) + tabelle comparative HTML semantiche",
        g12: "robots.txt (bot di ricerca IA configurati), sitemap.xml & /llms.txt",
        g13: "Header di sicurezza HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Pagina 404 personalizzata + modulo di contatto testato con honeypot antispam",
        g15: "Zero chiavi API o file .env esposti & .gitignore pulito",
        g16: "SSL HTTPS verificato, analitica rispettosa della privacy & invio a Search Console"
      },

      prompts: {
        p01: {
          title: "Sito flagship completo passo passo (livello studio premiato)",
          why: "Una guida chiara in 5 passi che porta qualsiasi agente di codice IA da una cartella vuota a un sito coerente e curato, senza cliché da template."
        },
        p02: {
          title: "Sezione Hero atmosferica con anteprima interattiva incorniciata",
          why: "I primi 3 secondi decidono l'attenzione del visitatore. Unisce gradiente testurizzato, tipografia autorevole, barra flottante e anteprima interattiva."
        },
        p03: {
          title: "Architettura tema Chiaro & Scuro senza sfarfallii (Zero-FOUC)",
          why: "Elimina definitivamente lampi al cambio pagina, incoerenze nella cache Indietro/Avanti (bfcache) e diagrammi SVG fuori tema."
        },
        p04: {
          title: "Footer monumentale distintivo con bagliore ambientale",
          why: "Trasforma il fondo del sito in una chiusura editoriale memorabile con navigazione ordinata, invito all'azione e logotipi a tutta larghezza."
        },
        p05: {
          title: "Sezioni narrative alternate card-in-card con elementi interattivi",
          why: "Sostituisce muri di testo noiosi con schede 50/50 alternate che ospitano mini interfacce cliccabili e cornici concentriche."
        },
        p06: {
          title: "Micro-interazioni tattili a 60fps & coreografia scroll su GPU",
          why: "Dona reattività fisica a pulsanti, schede, popover e ingressi allo scroll esclusivamente su livelli GPU, rispettando prefers-reduced-motion."
        },
        p07: {
          title: "Modulo interattivo di confronto Prima vs. Dopo a biforcazione",
          why: "Costruisce una prova visiva immediata (da un unico punto di partenza a risultato amatoriale contro versione professionale) che convince subito."
        },
        p08: {
          title: "Calcolatore / micro-strumento interattivo dal vivo",
          why: "Crea un widget interattivo senza registrazione (calcolatore, configuratore, visualizzatore) che aumenta permanenza, condivisioni e link naturali."
        },
        p09: {
          title: "Ottimizzazione Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Ottimizza sistematicamente velocità di caricamento, reattività e stabilità visiva per raggiungere punteggi 95-100 su Lighthouse mobile."
        },
        p10: {
          title: "Tipografia WOFF2 self-hosted con subset & scala fluida",
          why: "Elimina i ritardi dei server esterni, i rischi GDPR e i salti del testo in caricamento grazie a fallback allineati metricamente."
        },
        p11: {
          title: "Pipeline media responsive (AVIF/WebP, srcset, poster video)",
          why: "Elimina file pesanti da diversi megabyte con formati moderni, larghezze srcset adeguate e video ambientali leggeri con immagine poster."
        },
        p12: {
          title: "Dieta del codice in produzione & rimozione dipendenze superflue",
          why: "Pulisce CSS inutilizzato, pacchetti pesanti e wrapper DOM ridondanti rendendo il frontend snello, veloce e facile da mantenere."
        },
        p13: {
          title: "Rifinitura mobile di precisione a 390px & 320px senza overflow",
          why: "Garantisce che ogni sezione, tabella, intestazione e modale risulti naturale su smartphone 390px e 320px senza tagli orizzontali."
        },
        p14: {
          title: "Audit completo di accessibilità WCAG 2.2 AA & tastiera",
          why: "Consolida contrasti, navigazione da tastiera, stati ARIA, gestione del focus e landmark semantici per superare WCAG 2.2 AA."
        },
        p15: {
          title: "Copy ad alta conversione & ottimizzazione funnel senza attriti (CRO)",
          why: "Cancella frasi vuote da IA, chiarisce il valore offerto, ordina i CTA e snellisce i moduli per aumentare le richieste reali."
        },
        p16: {
          title: "Stati limite completi: skeleton di caricamento, vuoto, errore & 404",
          why: "Cura ogni stato reale — skeleton senza CLS, ricerche senza esito, errori nei campi e pagina 404 brandizzata — per un prodotto rifinito."
        },
        p17: {
          title: "SEO tecnica completa, meta tag, Open Graph & Sitemap",
          why: "Configura indicizzazione pulita, title e description univoci, canonical, anteprime social 1200x630, robots.txt e sitemap XML."
        },
        p18: {
          title: "Architettura di entità collegate Schema JSON-LD (@graph)",
          why: "Genera un singolo grafo JSON-LD Schema.org valido che collega brand, sito, servizi e FAQ senza errori di validazione."
        },
        p19: {
          title: "Architettura GEO & AIO per citazioni in ChatGPT, Perplexity & Gemini",
          why: "Organizza titoli, risposte dirette iniziali, tabelle comparative, accessi crawler e /llms.txt per ottenere citazioni dai motori IA."
        },
        p20: {
          title: "Sistema multilingua (i18n) pulito senza residui non tradotti",
          why: "Collega un dizionario centrale a un selettore con bandiere SVG, preferenza salvata e aggiornamento istantaneo del DOM senza testi sparsi."
        },
        p21: {
          title: "Header HTTP di sicurezza & caching in produzione (Vercel / Cloudflare)",
          why: "Genera regole pronte all'uso con header CSP, HSTS, X-Frame e caching immutabile su Edge per ottenere valutazione A+."
        },
        p22: {
          title: "Modulo di contatto da produzione (validazione, antispam, invio)",
          why: "Trasforma un modulo statico in un canale affidabile con validazione accessibile, honeypot discreto e consegna email serverless."
        },
        p23: {
          title: "Audit spietato pre-lancio & passaggio di correzione immediata",
          why: "Impone all'IA di evitare complimenti, ispezionare difetti reali su layout, mobile, SEO e contrasto, ordinarli e risolverli in blocco."
        },
        p24: {
          title: "Deploy live, DNS dominio, analitica GDPR & consegna al cliente",
          why: "Prepara una guida completa per andare online: Git su Vercel/Cloudflare, DNS/SSL, analitica senza cookie e manuale per il cliente."
        },
        p25: {
          title: "Architettura di produzione Next.js App Router + Tailwind CSS v4",
          why: "Segue l'architettura ufficiale Next.js 15/16 e Tailwind v4: Server Components di default, next/font, next/image, Metadata API e next/og."
        },
        p26: {
          title: "Suite gratuita GSAP (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Coreografa animazioni editoriali fluide sincronizzate con Lenis garantendo pulizia con gsap.context(), matchMedia() e reduced-motion."
        },
        p27: {
          title: "Hero 3D interattivo Three.js / R3F (Draco, KTX2 & zero perdite VRAM)",
          why: "Integra una scena 3D leggera e sicura su mobile con compressione Draco + KTX2, pixel ratio limitato, rendering on-demand, dispose() e fallback WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + webhook Stripe idempotenti & Resend",
          why: "Protegge autenticazione SaaS, Row Level Security su Postgres, verifica dei webhook Stripe e invio di email transazionali autenticate."
        },
        p29: {
          title: "Rifinitura stile Big Tech & standard senior (C.R.A.P., griglia 8px)",
          why: "Applica gli standard di Apple HIG, Stripe e Linear: spaziatura rigida 4/8px, ombre multilivello, cifre tabellari e test dei casi limite."
        },
        p30: {
          title: "Test E2E Playwright, regressione visiva & pipeline CI/CD GitHub Actions",
          why: "Automatizza controlli end-to-end su 1440px, 768px e 390px, snapshot visivi, verifiche axe di accessibilità e quality gate prima del deploy."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Settimane 1 e 2",
          title: "Fondamenti del mestiere visivo e del graphic design",
          summary: "Prima di inseguire trucchi software o mode passeggere, padroneggia i cinque pilastri eterni: tipografia, gerarchia, sistemi a griglia, colore e spazio negativo. Governano allo stesso modo manifesti, brand identity, app mobile e siti web."
        },
        "phase-2": {
          weeks: "Settimane 3 e 4",
          title: "UI Design, Auto Layout, componenti e design system",
          summary: "Passa da immagini statiche curate alla progettazione sistematica di interfacce. Padroneggia la griglia spaziale da 8px, i design token, gli stati interattivi dei componenti e la verifica del contrasto WCAG."
        },
        "phase-3": {
          weeks: "Settimane 5 e 6",
          title: "Psicologia UX, architettura dell'informazione e test di usabilità",
          summary: "Questo separa il semplice decoratore dal product designer ad alto valore. Scopri come ragionano gli utenti, come progettare flussi senza attrito, condurre audit euristici ed eseguire veri test di usabilità."
        },
        "phase-4": {
          weeks: "Settimane 7 e 8",
          title: "Architettura web, padronanza HTML/CSS, motion e performance",
          summary: "Anche se ti concentri sul design, padroneggiare HTML semantico, CSS Box Model, Grid/Flexbox, tipografia fluida clamp() e Core Web Vitals triplica il tuo valore sul mercato."
        },
        "phase-5": {
          weeks: "Settimane 9 e 10",
          title: "Padronanza completa della SEO: Tecnica, On-Page e Off-Page",
          summary: "Comprendi come i motori di ricerca eseguono crawl, rendering, indicizzazione e ranking. Un sito splendido ma invisibile sui motori è un cartellone pubblicitario nel deserto."
        },
        "phase-6": {
          weeks: "Settimane 11 e 12",
          title: "AIO, GEO, CEO / SXO e workflow senior con i clienti",
          summary: "Unisci tutte le competenze nella capacità più richiesta oggi: costruire siti e sistemi editoriali che si posizionano su Google, ottengono citazioni su ChatGPT/Perplexity/Gemini e trasformano le visite in fatturato."
        },
        "phase-7": {
          weeks: "Settimane 13 e 14",
          title: "Web designer IA moderno (Zero-Code): dal brief al lancio live",
          summary: "Tutto ciò che serve per consegnare in autonomia siti completi da agenzia guidando agenti IA senza scrivere codice a mano: specifiche DESIGN.md, flussi MCP, Git, Vercel/Cloudflare, DNS, moduli e consegna al cliente."
        }
      }
    }
  });
})();

;
/* --- js/i18n-locales-b.js --- */
/* ==========================================================================
   CRAFT ATLAS — LOCALES B (PT, NL, PL, TR)
   Complete native translations for UI, Showcase, Stories, Cheat Sheet,
   Prompt Fork, 9 Labs, 16 Launch Gates, 6 FAQs, Search Matrix,
   30 Prompt Metadata (title + why), and 7 Roadmap Phases.
   ========================================================================== */

(function () {
  window.CRAFT_I18N = window.CRAFT_I18N || {};
  Object.assign(window.CRAFT_I18N, {
    pt: {
      /* Navigation & Common */
      skipLink: "Ir para o conteúdo",
      navAtlas: "Plinta",
      navGodMode: "Guia God-Mode",
      navTools: "Ferramentas (47)",
      navArticles: "Artigos",
      navHistory: "História",
      catArtSketch: "Arte e Esboços",
      catArch: "Arquitetura e História",
      catBackend: "Backend e Sistemas",
      catDevops: "Segurança, Git e DevOps",
      catAiEng: "IA Eng e Sênior",
      eli5Tag: "PENSE NISSO COMO:",
      lvlLabel: "NÍVEL:",
      lvlAll: "Todos os níveis",
      lvlNewbie: "Iniciante",
      lvlJunior: "Júnior",
      lvlSenior: "Sênior",
      navLabs: "Laboratórios",
      navAiPrompts: "Prompts de IA",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glossário (660)",
      navRoadmap: "Roteiro",
      themeTitle: "Alternar tema claro / escuro",
      chooseLangLabel: "Escolher idioma",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NOVO",
      heroPill: "30 prompts passo a passo para sites de produção ->",
      heroTitle: "O atlas visual de ofício para web designers com IA",
      heroLead: "Domine 660 termos reais de design gráfico, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, segurança Supabase/Stripe e SEO/AIO/GEO sem escrever código manualmente.",
      heroCopyPill: "$ Copiar especificação mestre de 1 linha",
      ctaLabs: "Abrir 9 laboratórios",
      ctaPrompts: "30 prompts de produção",
      ctaRoadmap: "Plano passo a passo",
      ctaGlossary: "Voltar ao glossário (660)",
      copiedShort: "Copiado!",

      /* Hero Showcase */
      scTabTokens: "Tokens 60-30-10",
      scTabChecks: "Autoverificação",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRONTO PARA PRODUÇÃO",
      scTokTitle: "Papel mineral + profundidade concêntrica",
      scTokDesc: "Uma base disciplinada de 60% de tela calma, 30% de superfícies elevadas e 10% de destaque cobalto luminoso confere autoridade serena nos modos claro e escuro.",
      sw60: "60% Base",
      sw30: "30% Superfície",
      sw10: "10%",
      scKpiContrast: "Contraste",
      scKpiRadii: "Raios",
      scKpiConcentric: "Concêntricos",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Verifique cada tela antes de publicar",
      scChkDesc: "Uma boa direção de IA não para no desktop 1440px. Inspecione tablet 768px, celular 390px, área de toque, anéis de foco e persistência do tema ao voltar/avançar.",
      scChk1Desc: "0px de rolagem horizontal em todas as seções",
      scChk2Desc: "Todos os botões e links >= 44x44px",
      scChk3Desc: "Zero piscada ao recarregar ou usar o botão Voltar",
      scVitTitle: "Velocidade abaixo de 2s e zero salto de layout",
      scVitDesc: "Faça preload dos subconjuntos WOFF2 críticos, defina fetchpriority=\"high\" na mídia LCP principal, trave width/height nas imagens e anime apenas propriedades da GPU.",
      scVitClsNote: "Zero deslocamento",
      scGeoTitle: "Ranqueie no Google e conquiste citações em IA",
      scGeoDesc: "Combine resumos Answer-First de 40-60 palavras sob H2s descritivos com tabelas semânticas, entidades JSON-LD @graph conectadas, regras de rastreadores e /llms.txt.",
      scGeoSchema: "Esquema",
      scGeoConnected: "Conectado",
      scGeoBots: "Bots GEO",
      scGeoOpen: "Abertos",
      scGeoIndex: "Índice",
      scGeoAiReady: "Pronto para IA",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regra de leitura do corpo",
      cheat1Rule: "Texto mínimo de 16px, altura de linha 1.55-1.65 e máximo de 65 caracteres por linha.",
      cheat2Label: "Piso de contraste WCAG",
      cheat2Rule: "Texto normal atinge 4.5:1 de contraste; títulos grandes e ícones atingem 3:1.",
      cheat3Label: "Alvo tátil de Fitts",
      cheat3Rule: "Cada botão de toque, chip e link de navegação tem ao menos 44px de altura no celular.",
      cheat4Label: "Movimento Ease-Out na GPU",
      cheat4Rule: "Anime apenas transform e opacity com ease-out; proíba saltos de layout.",
      cheat5Label: "Padrão de velocidade real",
      cheat5Rule: "Hero carrega rápido (LCP), zero salto (CLS 0) e clique instantâneo (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Veja a distância entre saída genérica de IA e acabamento de produção",
      storiesSub: "Clique nos interruptores interativos de cada cartão para ver como a disciplina de engenharia transforma visual, velocidade e conversão.",
      story1Title: "Detecte falhas ocultas de visual e tema antes dos usuários",
      story1Desc: "Gerações brutas de IA costumam deixar clarões brancos na troca de página, estouros sutis em 390px, imagens principais com lazy load e contraste fraco. Alterne abaixo entre a Rodada 1 e o ajuste de produção.",
      storyAuditHead: "Verificações de navegador e tema",
      storyAuditBtnFix: "Executar correção de produção ->",
      storyAuditBtnRaw: "Mostrar problemas da Rodada 1",
      storyAuditR1: "Rodada 1 (Saída bruta de IA)",
      storyAuditR2: "Rodada 2 (Corrigido)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Velocidade e hierarquia visual multiplicam conversões reais",
      story2Desc: "Cada segundo reduzido no Largest Contentful Paint e cada salto de layout eliminado aumentam a retenção móvel. Compare um modelo pesado genérico com uma build enxuta de produção.",
      storyPerfBtnUnopt: "Comparar modelo não otimizado",
      storyPerfBtnOpt: "Aplicar otimização de produção ->",
      storyPerfHead: "Telemetria de produção",
      storyPerfSub: "Dados móveis de 7 dias",
      kpiLcpSpeed: "Velocidade LCP",
      kpiClsShift: "Deslocamento CLS",
      kpiConversion: "Conversão",
      dayMon: "Seg", dayTue: "Ter", dayWed: "Qua", dayThu: "Qui", dayFri: "Sex", daySat: "Sáb", daySun: "Dom",

      /* Prompt Fork Comparison */
      promptsTitle: "O mesmo modelo de IA. Um produto completamente diferente.",
      promptsSub: "Vocabulário técnico preciso e instruções claras passo a passo eliminam modelos amadores já na primeira geração.",
      forkSharedLabel: "OBJETIVO COMUM",
      forkSharedGoal: "Construir um site rápido e de alta conversão para SaaS ou estúdio, marcante no desktop e em 390px no celular, com modo escuro impecável e ranqueamento no Google e em buscas por IA.",
      forkBadPill: "Prompt vago de 1 linha",
      forkBadQuote: "\"Crie um site moderno e legal com animações, modo escuro e SEO.\"",
      forkBad1: "Gradiente roxo-índigo padrão atrás de texto genérico centralizado",
      forkBad2: "3 caixas de ícones idênticas com jargões vazios",
      forkBad3: "Clarão branco ao navegar entre páginas no modo escuro",
      forkBad4: "Estouro horizontal em 390px + imagens de 4MB sem otimização",
      forkBad5: "Falta de Schema JSON-LD, cartões OG e cabeçalhos CSP",
      forkWinPill: "Prompt passo a passo de produção",
      forkWinQuote: "\"Passo 1: tokens 60-30-10 + script zero-FOUC no head. Passo 2: Hero atmosférico + clamp(). Passo 3: 390px e alvos de 44px. Passo 4: LCP < 1.8s, WCAG AA, JSON-LD @graph e cabeçalhos CSP.\"",
      forkWin1: "Hierarquia de superfícies em papel mineral ou obsidiana de galeria",
      forkWin2: "Enquadramento concêntrico, granulação sutil e resposta tátil a 60fps",
      forkWin3: "Tema zero-FOUC + persistência no cache Voltar/Avançar",
      forkWin4: "LCP de 1.1s, CLS 0.00 e contraste WCAG 2.2 AA verificado",
      forkWin5: "SEO/AIO/GEO completos + cabeçalhos de segurança Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Todos (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Design Gráfico",
      catWeb: "Web & Movimento",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Técnico",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produção & Segurança",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografia, kerning, CMYK/RGB/Pantone, sangria de impressão, vetor vs. raster, granulação e enquadramento óptico.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animações ligadas à rolagem, View Transitions e Zero-FOUC.",
      descUiux: "Psicologia da Gestalt, leis de Fitts e Hick, WCAG 2.2 AA, UI otimista, skeletons de carregamento e formulários de alta conversão.",
      descSeo: "Higiene de rastreamento/indexação, intenção de busca, clusters de tópicos, Schema JSON-LD @graph conectado e Core Web Vitals.",
      descAiSearch: "AI Overviews, citações no ChatGPT e Perplexity, acesso do OAI-SearchBot, consistência de entidade, llms.txt e SXO.",
      descAiWork: "Cabeçalhos de segurança CSP e HSTS, cache Brotli/Edge CDN, DNS Vercel/Cloudflare, analytics com RGPD/LGPD e entrega.",

      /* 9 Visual Labs */
      labsTitle: "9 laboratórios visuais interativos",
      labsSub: "Cada diagrama segue com rigor matemático as especificações de web e impressão. Arraste controles e troque predefinições para sentir o ofício na prática.",
      tab1: "Tipografia e Impressão",
      tab2: "Box Model e Grid",
      tab3: "60-30-10 e WCAG",
      tab4: "Gestalt e Tokens",
      tab5: "Busca e CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Curvas de Movimento",
      tab8: "Hierarquia e CRO",
      tab9: "Gerador OKLCH",
      lab1SampleHead: "Ofício e Ritmo Tipográfico",
      lab1SampleBody: "O comprimento ideal da linha de texto (Medida) fica entre 55 e 75 caracteres (ch), com entrelinha de 1.55 a 1.65. Títulos grandes ganham firmeza com tracking entre -0.02em e -0.04em.",
      lab1Size: "Tamanho do título",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Entrelinha (line-height)",
      lab1Measure: "Medida (largura da linha)",
      lab1Print1: "Mantenha logotipos e textos dentro da zona segura verde.",
      lab1Print2: "Estenda os fundos até a sangria externa de 3mm.",
      lab2Sizing: "box-sizing (comparar geometria exata)",
      lab2Width: "Largura declarada",
      lab2Padding: "Preenchimento (Padding)",
      lab2Border: "Borda (Border)",
      lab2Margin: "Margem (Margin)",
      lab3PreviewTitle: "Equilíbrio 60-30-10 e contraste WCAG ao vivo",
      lab3PreviewDesc: "Texto corrido (16px) exige contraste >= 4.5:1 (WCAG AA). Reserve a cor de destaque apenas para CTAs principais.",
      lab3Cta: "CTA de destaque 10%",
      lab3Ratio: "TAXA DE CONTRASTE",
      lab3Presets: "Paletas prontas 60-30-10",
      lab3Preset1: "Cobalto Mineral",
      lab3Preset2: "Obsidiana Escura",
      lab3Preset3: "Botânico",
      lab3Preset4: "Coral de Sinal",
      lab3Ink: "HEX do Texto / Tinta",
      lab3Bg: "HEX do Fundo",
      lab4Prox: "Proximidade",
      lab4ProxD: "Apenas o espaçamento já agrupa itens com clareza, sem cercar tudo com caixas pesadas.",
      lab4Sim: "Semelhança",
      lab4SimD: "Cores e formas iguais sinalizam imediatamente função ou estado compartilhado.",
      lab4Clos: "Fechamento (Kanizsa)",
      lab4ClosD: "O cérebro percebe uma forma completa mesmo quando nenhuma borda contínua é desenhada.",
      lab4Cont: "Continuidade",
      lab4ContD: "O olhar acompanha naturalmente linhas fluidas por todo o layout e gráficos.",
      lab4Fig: "Figura / Fundo",
      lab4FigD: "Separação tonal forte destaca diálogos e cartões principais com nitidez.",
      lab4Com: "Região Comum",
      lab4ComD: "Um tom de fundo sutil agrupa elementos mais rápido do que bordas grossas.",
      lab4Tokens: "Cascata de Design Tokens em 3 camadas",
      lab4Fitts: "Lei de Fitts (alvo de toque)",
      lab5Info: "Consulta informacional",
      lab5Comm: "Comparação comercial",
      lab5Trans: "Local / Compra imediata",
      lab5SeoH: "Ranqueamento orgânico",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citações em LLMs",
      lab5CeoH: "UX e conversão",
      lab5CwvTitle: "Core Web Vitals (limites exatos)",
      lab5Lcp: "LCP (Carregamento)",
      lab5Inp: "INP (Interatividade)",
      lab5Cls: "CLS (Estabilidade visual)",
      lab6Title: "Flexbox 1D vs. CSS Grid 2D",
      lab6Desc: "Use Flexbox para barras em 1 eixo e fileiras de botões; use CSS Grid para layouts Bento em 2D e arquitetura da página.",
      lab6Between: "Flex: Distribuído",
      lab6Wrap: "Flex: Quebra",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 Colunas",
      lab6Gap: "Espaçamento (Gap)",
      lab7Linear: "Linear (robótico: evite na UI)",
      lab7EaseIn: "Ease-In (parece lento ao clicar)",
      lab7EaseOut: "Ease-Out (padrão nítido de UI)",
      lab7Spring: "Mola tátil com leve retorno",
      lab7Title: "Sinta por que Ease-Out vence em toda UI",
      lab7Desc: "Os 4 marcadores chegam ao fim no mesmo milissegundo, mas Ease-Out parece instantâneo porque reage já no quadro 1.",
      lab7Dur: "Duração da transição",
      lab7Btn: "Iniciar corrida (comparar curvas)",
      lab8BeforeBtn: "Antes: poluição de pesos iguais",
      lab8AfterBtn: "Depois: hierarquia Von Restorff",
      lab8Sub: "Texto e preços idênticos: apenas a hierarquia visual muda.",
      lab8Rec: "Recomendado",
      lab8NoteBefore: "ANTES: pesos iguais, bordas competindo e zero ponto focal: visitantes hesitam (Lei de Hick) e saem.",
      lab8NoteAfter: "DEPOIS: contraste de escala nítido, nível focal Von Restorff, contenção de destaque 60-30-10 e resultados escaneáveis.",
      lab9Title: "Gerador OKLCH de tokens Claro e Escuro",
      lab9Desc: "Deslize um único ângulo Hue para gerar tokens CSS perceptualmente equilibrados para papel claro, obsidiana escura e cor de destaque.",
      lab9Hue: "Ângulo Hue da marca (0-360°)",
      lab9Chroma: "Croma do destaque (vivacidade)",
      lab9Copy: "Copiar tokens CSS Claro e Escuro",
      lab9Copied: "Tokens CSS copiados!",

      /* Launch Gate */
      gateTitle: "Launch Gate interativo de produção",
      gateSub: "Marque cada critério de engenharia que seu site já cumpre. Depois copie um prompt de IA passo a passo gerado automaticamente para corrigir APENAS as lacunas restantes.",
      gateScoreLabel: "PONTUAÇÃO DE LANÇAMENTO",
      gateCopyFix: "Copiar prompt de correção para itens pendentes",
      gateReset: "Limpar checklist",
      gateReadyAll: "16/16 Pronto para publicar!",
      gateCopiedPrefix: "Prompt de correção copiado!",
      gateRemainingTpl: "{done}/{total} aprovados · faltam {left}",
      gateTrackVisual: "Visual e Tema",
      gateTrackSpeed: "Velocidade e Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Segurança e Publicação",

      /* Prompts Studio */
      bpTitle: "30 prompts de sites prontos para produção",
      bpSub: "Prompts claros em 5 passos pensados para sites marcantes, Next.js + Tailwind v4, GSAP gratuito + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO e cabeçalhos de segurança.",
      bpViewAll: "Abrir Prompt Studio (Todos os 30 + Personalizador ao vivo)",
      promptsPageTitle: "30 prompts de IA para sites em produção",
      promptsPageLead: "Preencha os dados do seu projeto uma vez abaixo e todos os 30 roteiros são atualizados ao vivo. Cobre builds marcantes, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO e Playwright CI.",
      promptsSearchPh: "Buscar etapas: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nome",
      varNicheLabel: "[NICHE] Setor",
      varAudienceLabel: "[AUDIENCE] Público",
      varMoodLabel: "[MOOD] Tom visual",
      varProjectPh: "ex.: Atelier Solis",
      varNichePh: "ex.: estúdio boutique de arquitetura",
      varAudiencePh: "ex.: proprietários e fundadores",
      varMoodPh: "ex.: papel mineral arquitetônico + cobalto",
      pCatAll: "Todos (30)",
      pCatBuild: "01. Construção Marcante",
      pCatCraft: "02. Interação e Movimento",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Velocidade e Vitals",
      pCatUx: "05. Mobile e WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produção e Publicação",
      promptLangNote: "Prompt em inglês (otimizado para IA)",
      copyBtn: "Copiar prompt",
      copiedBtn: "Copiado!",
      emptyPrompts: "Nenhum modelo de prompt correspondeu a",

      /* Gallery */
      gal1Title: "Ofício gráfico e sistemas de cor",
      gal1Sub: "CMYK, Pantone, sangria, hierarquia óptica",
      gal2Title: "Sistemas de UI e acabamento interativo",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Espaço, grids e velocidade",
      gal3Sub: "Subgrid, movimento a 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matriz moderna de busca: SEO, AIO, GEO, CEO e SXO",
      matrixSub: "Diferenças exatas entre as disciplinas de busca e conversão e o que você otimiza em sites reais.",
      thAcronym: "Sigla",
      thFullName: "Nome completo",
      thSurface: "Superfície",
      thOptimize: "O que você otimiza",
      thKpi: "KPI principal",
      mxSeoOpt: "Higiene de rastreamento/indexação, Core Web Vitals, hierarquia On-Page, Schema JSON-LD, clusters de tópicos e backlinks.",
      mxSeoKpi: "Posições, cliques, CTR",
      mxAioOpt: "Resumos Answer-First de 40 a 60 palavras logo abaixo dos H2, listas HTML limpas e provas de E-E-A-T.",
      mxAioKpi: "Citações em AI Overviews",
      mxGeoOpt: "Métricas verificáveis, tabelas comparativas HTML, Entity Schema (sameAs), bots de busca de IA e /llms.txt.",
      mxGeoKpi: "Participação em citações de LLMs",
      mxCeoOpt: "Publicação especializada sistemática (Pillar + Cluster + ferramentas interativas) alimentando SEO e GEO.",
      mxCeoKpi: "Autoridade temática",
      mxSxoOpt: "Carregamento abaixo de 1.8s, UI móvel nítida, formulários sem atrito e hierarquia visual clara.",
      mxSxoKpi: "Taxa de conversão (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopédia completa: 660 termos de ofício e stack",
      glossarySub: "Pesquise 660 conceitos reais em design gráfico, Next.js App Router, GSAP, Tailwind v4, Three.js, design systems de Big Techs, Supabase RLS, Stripe e SEO/AIO/GEO.",
      searchPlaceholder: "Buscar 660 termos: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "DOMINADOS",
      loadMore: "Carregar mais termos",
      showAll: "Mostrar todos os 660",
      practiceTag: "NA PRÁTICA / IA:",
      emptyTerms: "Nenhum termo correspondente encontrado para",

      /* FAQs */
      faqTitle: "Perguntas frequentes",
      faq1Q: "Preciso saber programar para usar o Plinta?",
      faq1A: "Não. Cada termo, laboratório visual e prompt de 5 passos foi escrito para designers modernos que orientam ferramentas de IA (Antigravity, Claude, Cursor, Lovable, Bolt) para publicar sites profissionais sem codar manualmente.",
      faq2Q: "O Plinta é 100% gratuito e de código aberto?",
      faq2A: "Sim. Publicado sob licença MIT, sem paywalls, sem login e sem necessidade de chaves de API. Tudo o que se ensina em cursos caros está documentado abertamente aqui.",
      faq3Q: "Por que os prompts de IA continuam em inglês?",
      faq3A: "Mesmo navegando na interface em qualquer um dos 14 idiomas, manter os modelos de prompt em inglês técnico preciso garante que os modelos de IA sigam especificações de CSS, WCAG, SEO e segurança com máxima exatidão.",
      faq4Q: "Como uso o personalizador do Prompt Studio?",
      faq4A: "Abra a página Prompts de IA, preencha Nome do Projeto, Setor, Público-Alvo e Tom Visual uma única vez e todos os 30 roteiros são atualizados ao vivo para copiar e colar em 1 clique.",
      faq5Q: "O Launch Gate salva meu progresso?",
      faq5A: "Sim. Sua checklist, termos dominados, tarefas do roteiro, escolha de tema e idioma ficam salvos localmente no navegador via localStorage, sem nenhum rastreamento de conta.",
      faq6Q: "Posso usar esses prompts com React, Next.js ou HTML puro?",
      faq6A: "Sim. Cada etapa foca nos fundamentos universais de engenharia web: tokens, layout concêntrico, Core Web Vitals, acessibilidade, Schema conectado e cabeçalhos de segurança HTTP em qualquer stack.",

      /* Resources & Footer */
      resourcesTitle: "36 documentações oficiais, design systems e padrões abertos",
      resourcesSub: "Documentação primária de Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare e W3C.",
      supportTitle: "Crie e publique sites melhores gratuitamente",
      supportDesc: "Educação visual aberta sobre ofício web para designers modernos com IA. Explore os 30 prompts de produção, acompanhe o roteiro de 7 fases ou dê uma estrela no GitHub.",
      btnGithubRepo: "Repositório no GitHub",
      footerResources: "Recursos",
      footerProject: "Projeto",
      footerFaq: "Perguntas Frequentes",
      footerTag: "Referência visual aberta em 14 idiomas para web designers modernos com IA",
      footerLegal: "Licença MIT · Zero rastreamento · Zero paywalls",

      /* Roadmap & 404 */
      roadmapTitle: "Currículo de domínio passo a passo em 7 fases",
      roadmapLead: "Siga a sequência exata criada para designers modernos com IA entregarem projetos completos em produção sem programação manual.",
      progressPlan: "PROGRESSO DO CURRÍCULO",
      errTitle: "HTTP 404: Página fora da grade",
      errDesc: "Este endereço não existe. Uma arquitetura de produção limpa retorna status 404 real com paridade imediata de tema e caminhos claros de volta ao site.",
      errBack: "Voltar ao Plinta",

      nonBgNotice: "Interface, laboratórios visuais, Launch Gate, perguntas frequentes, títulos/explicações dos prompts e resumo do roteiro estão em português. Os modelos técnicos dos prompts e as definições detalhadas dos 660 termos permanecem em inglês internacional padrão para máxima precisão com ferramentas de IA.",

      auditBefore: [
        { k: "theme-fouc", d: "Clarão branco ao trocar de página no modo escuro", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Barra de rolagem horizontal (+28px) na largura de 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Imagem principal usa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contraste de legenda suave é 3.2:1 (exige 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Sem configuração de cabeçalhos de segurança CSP ou HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script inicial no head + sincronização bfcache ativos", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero estouro em 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preload WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Todos os textos e fundos escuros >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options e nosniff prontos", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Script Zero-FOUC claro/escuro no <head> + sincronização pageshow no bfcache",
        g2: "Tokens de cor 60-30-10 disciplinados e raios de borda concêntricos",
        g3: "Zero estouro horizontal em 390px e 320px + áreas de toque de 44px",
        g4: "Contraste WCAG 2.2 AA (>= 4.5:1) e anéis :focus-visible visíveis",
        g5: "Imagem LCP principal com fetchpriority='high' (nunca com lazy-load)",
        g6: "width/height explícitos nas imagens + fallbacks métricos de fonte (CLS 0)",
        g7: "Transições apenas na GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Fontes WOFF2 auto-hospedadas em subconjuntos + scripts JS com defer",
        g9: "<title> único, <meta description>, canonical e Open Graph 1200x630",
        g10: "Esquema JSON-LD @graph conectado (Organization + WebSite + FAQ)",
        g11: "Resumos Answer-First de 40-60w sob H2 + tabelas comparativas HTML semânticas",
        g12: "robots.txt (bots de busca de IA configurados), sitemap.xml e /llms.txt",
        g13: "Cabeçalhos HTTP de segurança (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Página 404 com identidade visual + formulário testado com honeypot antispam",
        g15: "Zero chaves de API/.env expostas e .gitignore limpo",
        g16: "HTTPS SSL verificado, analytics focado em privacidade e Search Console enviado"
      },

      prompts: {
        p01: {
          title: "Construção completa de site principal passo a passo (nível premiação)",
          why: "Um roteiro claro de 5 etapas que guia qualquer agente de IA de uma pasta vazia até um site coeso, com acabamento de galeria e zero clichês genéricos."
        },
        p02: {
          title: "Seção Hero atmosférica com pré-visualização ao vivo emoldurada",
          why: "Projeta uma primeira tela inesquecível combinando gradiente de horizonte texturizado, tipografia monumental equilibrada, barra flutuante e quadro interativo."
        },
        p03: {
          title: "Arquitetura de tema Claro e Escuro sem falhas (zero piscada ao navegar)",
          why: "Elimina definitivamente oscilações de tema na navegação entre páginas, no cache Voltar/Avançar (bfcache) e em diagramas SVG desalinhados."
        },
        p04: {
          title: "Rodapé monumental de assinatura com brilho atmosférico",
          why: "Transforma a base do site em uma faixa editorial icônica de fechamento com navegação clara, chamada de conversão e marca tipográfica em largura total."
        },
        p05: {
          title: "Seções alternadas cartão-dentro-de-cartão com visuais interativos",
          why: "Substitui blocos monótonos de texto por cartões divididos 50/50 com mini-interfaces interativas, alternadores ao vivo e molduras concêntricas."
        },
        p06: {
          title: "Microinterações táteis a 60fps e coreografia de rolagem na GPU",
          why: "Confere resposta física a botões, abas, popovers e revelações na rolagem estritamente na GPU, com suporte total a movimento reduzido."
        },
        p07: {
          title: "Módulo interativo de comparação Antes vs. Depois com prova visual",
          why: "Constrói um bloco comparativo cristalino (ramificando de um único desafio para saída Amadora vs. Polida) que convence clientes na hora."
        },
        p08: {
          title: "Playground ao vivo / microferramenta interativa sem cadastro",
          why: "Cria um widget interativo de resposta imediata (calculadora, configurador ou visualizador) que eleva o engajamento e gera links naturais."
        },
        p09: {
          title: "Reforma de Core Web Vitals: LCP < 1.8s, INP < 100ms e CLS 0.00",
          why: "Otimiza sistematicamente velocidade de carregamento, interatividade e estabilidade de layout para atingir 95-100 no Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline de tipografia fluida e fontes WOFF2 auto-hospedadas",
          why: "Configura tipografia fluida nítida com fontes WOFF2 em subconjuntos locais, fallbacks com métricas casadas e ritmo de leitura confortável."
        },
        p11: {
          title: "Pipeline de mídia responsiva (AVIF/WebP, srcset e pôsteres de vídeo)",
          why: "Elimina arquivos de mídia pesados de vários megabytes usando entrega AVIF/WebP moderna, larguras srcset responsivas e pôsteres leves."
        },
        p12: {
          title: "Dieta de código de produção e limpeza de dependências",
          why: "Remove CSS não utilizado, pacotes pesados desnecessários e wrappers DOM redundantes para deixar o frontend leve, rápido e sustentável."
        },
        p13: {
          title: "Revisão de precisão para layout móvel em 390px e 320px",
          why: "Garante que cada seção, tabela, cabeçalho e modal pareça nativo em celulares de 390px e 320px com zero corte horizontal."
        },
        p14: {
          title: "Acessibilidade completa WCAG 2.2 AA e polimento de teclado",
          why: "Reforça contraste, navegação por teclado, estados ARIA, gerenciamento de foco e marcos semânticos para aprovação limpa em WCAG 2.2 AA."
        },
        p15: {
          title: "Textos de alta conversão e melhoria de funil sem atrito (CRO)",
          why: "Elimina jargões vazios de IA, afia a clareza da proposta de valor, organiza a hierarquia de CTAs e remove atritos dos formulários."
        },
        p16: {
          title: "Estados de borda completos: skeletons, vazio, erro e página 404",
          why: "Refina todos os estados reais de uso, incluindo skeletons de carregamento, buscas vazias, erros de formulário e rota 404 com marca própria."
        },
        p17: {
          title: "Configuração completa de SEO técnico, meta tags, Open Graph e sitemap",
          why: "Estrutura rastreabilidade técnica limpa, títulos e descrições únicos, canônicos, cartões sociais 1200x630, robots.txt e sitemaps XML."
        },
        p18: {
          title: "Arquitetura de Schema JSON-LD (@graph) com entidades conectadas",
          why: "Monta um único JSON-LD @graph limpo e interligado conectando sua marca, site, serviços/produtos e perguntas frequentes sem erros de validação."
        },
        p19: {
          title: "Arquitetura GEO e AIO para citações em mecanismos de busca por IA",
          why: "Estrutura títulos, resumos Answer-First, tabelas comparativas semânticas, permissões de rastreadores e /llms.txt para que IAs citem sua marca."
        },
        p20: {
          title: "Sistema multilíngue (i18n) limpo com troca instantânea",
          why: "Conecta um dicionário de interface multilíngue organizado com seletor de bandeiras, idioma persistido, atualização instantânea no DOM e zero sobras sem tradução."
        },
        p21: {
          title: "Cabeçalhos de segurança e regras de cache em produção (Vercel / Cloudflare)",
          why: "Gera configurações prontas de cabeçalhos HTTP de segurança e cache imutável na borda para Vercel, Cloudflare Pages ou Netlify."
        },
        p22: {
          title: "Formulário de contato e leads em produção (validação, antispam e envio)",
          why: "Conecta um formulário estático ou full-stack com validação acessível, proteção antispam por honeypot, entrega serverless e retorno claro ao usuário."
        },
        p23: {
          title: "Auditoria implacável pré-lançamento e rodada instantânea de correções",
          why: "Força a IA a abandonar elogios, inspecionar cada arquivo atrás de defeitos reais de produção, priorizar os bugs críticos e corrigi-los de uma vez."
        },
        p24: {
          title: "Deploy ao vivo, DNS de domínio próprio, analytics e entrega ao cliente",
          why: "Cria um manual seguro de lançamento cobrindo deploy Git -> Vercel/Cloudflare, DNS/SSL, analytics com privacidade e documentação para o cliente."
        },
        p25: {
          title: "Arquitetura de produção Next.js App Router + Tailwind CSS v4",
          why: "Segue a arquitetura oficial do Next.js 15/16 e Tailwind v4: RSC por padrão, folhas client mínimas, next/font, next/image, Metadata API e cartões next/og dinâmicos."
        },
        p26: {
          title: "Suíte gratuita GSAP (ScrollTrigger + SplitText + Flip) e coreografia Lenis",
          why: "Orquestra animações de nível de agência com ScrollTrigger, SplitText e Flip sincronizadas ao Lenis, garantindo gsap.context(), matchMedia() e movimento reduzido."
        },
        p27: {
          title: "Hero 3D com Three.js / React Three Fiber (Draco, KTX2 e zero vazamento de VRAM)",
          why: "Entrega um Hero 3D interativo leve e fluido com compressão Draco + KTX2, pixel ratio limitado, renderização sob demanda, dispose() completo e fallback em WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + Webhooks idempotentes do Stripe e envio via Resend",
          why: "Blinda autenticação SaaS full-stack, Row Level Security no Postgres, webhooks verificados e idempotentes do Stripe e e-mails transacionais autenticados."
        },
        p29: {
          title: "Polimento de ofício padrão Big Tech e comunidade sênior (C.R.A.P., grid 8px e bordas)",
          why: "Aplica padrões sêniores de Apple HIG, Stripe e Linear: espaçamento rigoroso de 4/8px, princípios C.R.A.P., sombras em camadas e testes extremos."
        },
        p30: {
          title: "Testes E2E com Playwright, regressão visual e pipeline CI/CD no GitHub Actions",
          why: "Configura testes automatizados ponta a ponta no Playwright, capturas de regressão visual em múltiplas telas e portão de qualidade no GitHub Actions."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Semanas 1 a 2",
          title: "Fundamentos de Ofício Visual e Design Gráfico",
          summary: "Antes de correr atrás de truques de software ou modismos, domine os cinco pilares permanentes: tipografia, hierarquia, sistemas de grid, cor e espaço negativo. Eles regem cartazes, identidades visuais, aplicativos móveis e sites."
        },
        "phase-2": {
          weeks: "Semanas 3 a 4",
          title: "Ofício de UI, Auto Layout, Componentes e Design Systems",
          summary: "Passe de imagens estáticas para engenharia sistemática de interfaces. Domine o grid espacial de 8px, design tokens, estados interativos de componentes e verificação de contraste WCAG."
        },
        "phase-3": {
          weeks: "Semanas 5 a 6",
          title: "Psicologia de UX, Arquitetura de Informação e Testes de Usabilidade",
          summary: "É isso que separa decoradores visuais de designers de produto de alto valor. Aprenda psicologia da decisão humana, fluxos sem atrito, auditorias heurísticas e testes reais de usabilidade."
        },
        "phase-4": {
          weeks: "Semanas 7 a 8",
          title: "Arquitetura Web, Fluência em HTML/CSS, Movimento e Performance",
          summary: "Mesmo que você atue apenas em design, dominar HTML semântico, CSS Box Model, Grid/Flexbox, tipografia fluida com clamp() e Core Web Vitals multiplica seu nível e valor de mercado."
        },
        "phase-5": {
          weeks: "Semanas 9 a 10",
          title: "Domínio Completo de SEO: Técnico, On-Page e Off-Page",
          summary: "Domine como os buscadores rastreiam, renderizam, indexam e ranqueiam páginas. Um site lindo sem visibilidade orgânica é um outdoor no meio do deserto."
        },
        "phase-6": {
          weeks: "Semanas 11 a 12",
          title: "AIO, GEO, CEO / SXO e Fluxo Sênior com Clientes",
          summary: "Una todas as habilidades na competência mais valiosa hoje: construir sites e motores de conteúdo que ranqueiam no Google, ganham citações no ChatGPT/Perplexity/Gemini e convertem visitantes em receita."
        },
        "phase-7": {
          weeks: "Semanas 13 a 14",
          title: "Web Designer Moderno com IA (Zero Código): do Briefing ao Lançamento",
          summary: "Tudo o que é preciso para entregar sozinho sites completos de nível de agência usando agentes de IA sem codar à mão: especificações DESIGN.md, fluxos MCP, Git, Vercel/Cloudflare, DNS, formulários, analytics com privacidade e entrega ao cliente."
        }
      }
    },

    nl: {
      /* Navigation & Common */
      skipLink: "Ga naar de inhoud",
      navAtlas: "Plinta",
      navGodMode: "God-Mode Gids",
      navTools: "Tools (47)",
      navArticles: "Artikelen",
      navHistory: "Geschiedenis",
      catArtSketch: "Kunst & Schetsen",
      catArch: "Architectuur & Historie",
      catBackend: "Backend & Systemen",
      catDevops: "Beveiliging, Git & DevOps",
      catAiEng: "AI Eng & Senior",
      eli5Tag: "ZIE HET ALS:",
      lvlLabel: "NIVEAU:",
      lvlAll: "Alle niveaus",
      lvlNewbie: "Beginner",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Visuele Labs",
      navAiPrompts: "AI-prompts",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Woordenlijst (660)",
      navRoadmap: "Stappenplan",
      themeTitle: "Wissel tussen donker / licht thema",
      chooseLangLabel: "Kies taal",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NIEUW",
      heroPill: "30 stapsgewijze productiewebsite-prompts ->",
      heroTitle: "De visuele vakatlas voor AI-webdesigners",
      heroLead: "Beheers 660 echte begrippen uit grafisch ontwerp, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, Supabase/Stripe-beveiliging en SEO/AIO/GEO zonder handmatig code te schrijven.",
      heroCopyPill: "$ Kopieer 1-regelige productiespecificatie",
      ctaLabs: "Open 9 visuele labs",
      ctaPrompts: "30 productieprompts",
      ctaRoadmap: "Stapsgewijs plan",
      ctaGlossary: "Terug naar woordenlijst (660)",
      copiedShort: "Gekopieerd!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokens",
      scTabChecks: "Zelfcontrole",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRODUCTIEKLAAR",
      scTokTitle: "Mineraal papier + concentrische diepte",
      scTokDesc: "Gedisciplineerde verhoudingen van 60% rustige basis, 30% verhoogde kaartvlakken en 10% helder kobaltaccent geven websites rustige autoriteit in zowel Licht als Donker.",
      sw60: "60% Basis",
      sw30: "30% Vlak",
      sw10: "10%",
      scKpiContrast: "Contrast",
      scKpiRadii: "Hoekstralen",
      scKpiConcentric: "Concentrisch",
      scKpiTheme: "Thema",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Controleer elk schermformaat voor livegang",
      scChkDesc: "Sterke AI-regie stopt niet bij desktop 1440px. Controleer tablet 768px, mobiel 390px, tikdoelen, focusringen en themabehoud bij Vorige/Volgende-navigatie.",
      scChk1Desc: "0px horizontaal scrollen in alle secties",
      scChk2Desc: "Alle knoppen en links >= 44x44px",
      scChk3Desc: "Geen flits bij herladen of de knop Vorige",
      scVitTitle: "Snelheid onder 2 seconden en geen layoutverschuiving",
      scVitDesc: "Preload kritieke WOFF2-subsets, zet fetchpriority=\"high\" op de LCP-hoofdmedia, leg width/height vast op afbeeldingen en animeer strikt GPU-compositor-eigenschappen.",
      scVitClsNote: "Nul verschuiving",
      scGeoTitle: "Scoor in Google en verdien AI-zoekcitaties",
      scGeoDesc: "Combineer Answer-First samenvattingen van 40-60 woorden onder duidelijke H2's met semantische vergelijkingstabellen, gekoppelde JSON-LD @graph-entiteiten, botregels en /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Gekoppeld",
      scGeoBots: "GEO-bots",
      scGeoOpen: "Open",
      scGeoIndex: "Index",
      scGeoAiReady: "AI-klaar",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regel voor leesbare tekst",
      cheat1Rule: "Minimaal 16px tekst, 1.55-1.65 regelhoogte en maximaal 65 tekens per regel.",
      cheat2Label: "WCAG-contrastgrens",
      cheat2Rule: "Normale tekst haalt 4.5:1 contrast; grote koppen en iconen halen 3:1.",
      cheat3Label: "Mobiel tikdoel (Fitts)",
      cheat3Rule: "Elke tikknop, chip en navigatielink is op mobiel minimaal 44px hoog.",
      cheat4Label: "GPU Ease-Out beweging",
      cheat4Rule: "Animeer alleen transform en opacity met ease-out; voorkom layoutverschuivingen.",
      cheat5Label: "Productiesnelheidsnorm",
      cheat5Rule: "Hero laadt snel (LCP), nul verschuiving (CLS 0), directe klikreactie (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Zie het verschil tussen standaard AI-output en productievakwerk",
      storiesSub: "Klik op de interactieve schakelaars in elke kaart om te zien hoe strakke engineering uiterlijk, snelheid en conversie verbetert.",
      story1Title: "Vang verborgen visuele en themabugs voordat bezoekers ze zien",
      story1Desc: "Ruwe AI-code laat vaak witte flitsen bij paginawissels, subtiele 390px-overflows, lazy hero-afbeeldingen en zwak contrast achter. Schakel hieronder tussen Ronde 1 en de productie-fix.",
      storyAuditHead: "Browser- en themacontroles",
      storyAuditBtnFix: "Voer productie-fix uit ->",
      storyAuditBtnRaw: "Toon problemen uit Ronde 1",
      storyAuditR1: "Ronde 1 (Ruwe AI-output)",
      storyAuditR2: "Ronde 2 (Opgelost)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Snelheid en visuele hiërarchie vermenigvuldigen echte conversies",
      story2Desc: "Elke seconde winst op Largest Contentful Paint en elke verdwenen layoutsprong verhoogt het mobiele behoud. Vergelijk een zware standaardsjabloon met een slanke productiebuild.",
      storyPerfBtnUnopt: "Vergelijk ongeoptimaliseerde sjabloon",
      storyPerfBtnOpt: "Pas productie-optimalisatie toe ->",
      storyPerfHead: "Productietelemetrie",
      storyPerfSub: "7-daagse mobiele velddata",
      kpiLcpSpeed: "LCP-snelheid",
      kpiClsShift: "CLS-verschuiving",
      kpiConversion: "Conversie",
      dayMon: "Ma", dayTue: "Di", dayWed: "Wo", dayThu: "Do", dayFri: "Vr", daySat: "Za", daySun: "Zo",

      /* Prompt Fork Comparison */
      promptsTitle: "Hetzelfde AI-model. Een totaal ander product.",
      promptsSub: "Nauwkeurig vakjargon en heldere stapsgewijze instructies voorkomen amateuristische sjablonen vanaf de allereerste generatie.",
      forkSharedLabel: "GEDEELD DOEL",
      forkSharedGoal: "Bouw een snelle, goed converterende SaaS- of studiowebsite die onmiskenbaar oogt op desktop en 390px mobiel, foutloos werkt in donkere modus en scoort in Google en AI-zoekmachines.",
      forkBadPill: "Vage prompt van 1 regel",
      forkBadQuote: "\"Maak een coole moderne website met animaties, dark mode en SEO.\"",
      forkBad1: "Standaard paars-indigo verloop achter gecentreerde sjabloontekst",
      forkBad2: "3 gelijke icoonblokken met holle marketingkreten",
      forkBad3: "Witte schermflits bij navigeren in de donkere modus",
      forkBad4: "390px mobiele overflow + ongeoptimaliseerde afbeeldingen van 4MB",
      forkBad5: "Ontbrekende JSON-LD Schema, OG-kaarten en CSP-headers",
      forkWinPill: "Stapsgewijze productieprompt",
      forkWinQuote: "\"Stap 1: 60-30-10 tokens + zero-FOUC head boot. Stap 2: Sfeervolle hero + clamp(). Stap 3: 390px & 44px tikdoelen. Stap 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP-headers.\"",
      forkWin1: "Galeriewaardige mineraal- of obsidiaan-oppervlaktehiërarchie",
      forkWin2: "Concentrische kaders, subtiele filmkorrel en tactiele 60fps-feedback",
      forkWin3: "Zero-FOUC thema + behoud in Vorige/Volgende-cache",
      forkWin4: "1.1s LCP, 0.00 CLS, geverifieerd WCAG 2.2 AA-contrast",
      forkWin5: "Volledige SEO/AIO/GEO + Vercel/Cloudflare-beveiligingsheaders",

      /* Disciplines */
      catAll: "Alles (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Grafisch Ontwerp",
      catWeb: "Web & Beweging",
      catUiux: "UI / UX & CRO",
      catSeo: "Technische SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Productie & Beveiliging",
      catIcm: "Workspace / ICM",
      descGraphic: "Typografie, kerning, CMYK/RGB/Pantone, afloop voor drukwerk, vector vs. raster, filmkorrel en optisch kaderen.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, scrollgestuurde animaties, View Transitions en Zero-FOUC.",
      descUiux: "Gestaltpsychologie, wetten van Fitts en Hick, WCAG 2.2 AA, Optimistic UI, skeleton-loaders en goed converterende formulieren.",
      descSeo: "Crawl-/indexhygiëne, zoekintentie, onderwerpclusters, gekoppelde Schema JSON-LD @graph en Core Web Vitals.",
      descAiSearch: "AI Overviews, citaties in ChatGPT en Perplexity, toegang voor OAI-SearchBot, entiteitsconsistentie, llms.txt en SXO.",
      descAiWork: "CSP- en HSTS-beveiligingsheaders, Brotli/Edge CDN-caching, Vercel/Cloudflare DNS, AVG-vriendelijke analytics en oplevering.",

      /* 9 Visual Labs */
      labsTitle: "9 interactieve visuele laboratoria",
      labsSub: "Elk diagram klopt wiskundig met echte web- en drukspecificaties. Versleep schuifregelaars en wissel presets om het vak live te ervaren.",
      tab1: "Typografie & Druk",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Zoeken & CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Bewegingscurves",
      tab8: "Hiërarchie & CRO",
      tab9: "OKLCH-generator",
      lab1SampleHead: "Typografisch Vakwerk & Ritme",
      lab1SampleBody: "De ideale regellengte (Measure) blijft tussen 55 en 75 tekens (ch) bij een regelhoogte van 1.55 tot 1.65. Grote koppen ogen strakker met een letterspatiëring van -0.02em tot -0.04em.",
      lab1Size: "Kopgrootte",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Regelafstand (line-height)",
      lab1Measure: "Regellengte (Measure)",
      lab1Print1: "Houd logo's en tekst binnen de groene veilige zone.",
      lab1Print2: "Trek achtergronden volledig door tot 3mm afloop (bleed).",
      lab2Sizing: "box-sizing (vergelijk exacte geometrie)",
      lab2Width: "Opgegeven breedte",
      lab2Padding: "Binnenruimte (Padding)",
      lab2Border: "Rand (Border)",
      lab2Margin: "Buitenmarge (Margin)",
      lab3PreviewTitle: "60-30-10 balans en live WCAG-contrast",
      lab3PreviewDesc: "Broodtekst (16px) vereist >= 4.5:1 contrast (WCAG AA). Bewaar de accentkleur strikt voor primaire CTA's.",
      lab3Cta: "10% Accent-CTA",
      lab3Ratio: "CONTRASTVERHOUDING",
      lab3Presets: "60-30-10 paletpresets",
      lab3Preset1: "Mineraal Kobalt",
      lab3Preset2: "Donker Obsidiaan",
      lab3Preset3: "Botanisch",
      lab3Preset4: "Signaalkoraal",
      lab3Ink: "Tekst / Inkt HEX",
      lab3Bg: "Achtergrond HEX",
      lab4Prox: "Nabijheid",
      lab4ProxD: "Alleen witruimte groepeert items al helder zonder alles in zware kaders te sluiten.",
      lab4Sim: "Gelijkenis",
      lab4SimD: "Dezelfde kleur en vorm tonen direct een gedeelde functie of status.",
      lab4Clos: "Sluiting (Kanizsa)",
      lab4ClosD: "Het brein ziet een complete vorm, zelfs wanneer er geen doorlopende rand getekend is.",
      lab4Cont: "Continuïteit",
      lab4ContD: "Ogen volgen vanzelf vloeiende zichtlijnen over layouts en grafieken.",
      lab4Fig: "Figuur / Achtergrond",
      lab4FigD: "Sterke tonale scheiding trekt dialogen en primaire kaarten helder naar voren.",
      lab4Com: "Gemeenschappelijk Gebied",
      lab4ComD: "Een subtiele achtergrondtint groepeert elementen sneller dan dikke randen.",
      lab4Tokens: "3-laags Design Token-cascade",
      lab4Fitts: "Wet van Fitts (tikdoel)",
      lab5Info: "Informationele vraag",
      lab5Comm: "Commerciële vergelijking",
      lab5Trans: "Lokaal / Direct kopen",
      lab5SeoH: "Organisch scoren",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM-citaties",
      lab5CeoH: "UX & conversie",
      lab5CwvTitle: "Core Web Vitals (exacte drempels)",
      lab5Lcp: "LCP (Laden)",
      lab5Inp: "INP (Responsiviteit)",
      lab5Cls: "CLS (Visuele stabiliteit)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Gebruik Flexbox voor balken en knoppenrijen langs 1 as; gebruik CSS Grid voor 2D Bento-layouts en pagina-architectuur.",
      lab6Between: "Flex: Verdeeld",
      lab6Wrap: "Flex: Omloop",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Kolommen",
      lab6Gap: "Tussenruimte (Gap)",
      lab7Linear: "Lineair (robotisch: vermijd in UI)",
      lab7EaseIn: "Ease-In (voelt traag bij klikken)",
      lab7EaseOut: "Ease-Out (strakke UI-standaard)",
      lab7Spring: "Tactiele veer met lichte overshoot",
      lab7Title: "Voel waarom Ease-Out elke UI wint",
      lab7Desc: "Alle 4 schijven finishen op precies dezelfde milliseconde, maar Ease-Out voelt direct omdat het al op beeldje 1 reageert.",
      lab7Dur: "Overgangsduur",
      lab7Btn: "Start race (vergelijk curves)",
      lab8BeforeBtn: "Voor: drukte met gelijke gewichten",
      lab8AfterBtn: "Na: Von Restorff-hiërarchie",
      lab8Sub: "Exact dezelfde tekst en prijzen: alleen de visuele hiërarchie verandert.",
      lab8Rec: "Aanbevolen",
      lab8NoteBefore: "VOOR: gelijke gewichten, concurrerende randen en nul focuspunt: bezoekers twijfelen (Wet van Hick) en vertrekken.",
      lab8NoteAfter: "NA: helder schaalcontrast, Von Restorff-focuskeuze, 60-30-10 accentbeheersing en scanbare resultaten.",
      lab9Title: "OKLCH Licht & Donker Token-generator",
      lab9Desc: "Verschuif één Hue-hoek om direct perceptueel gebalanceerde CSS-tokens voor licht papier, donker obsidiaan en accentkleur te genereren.",
      lab9Hue: "Merk-Hue hoek (0-360°)",
      lab9Chroma: "Accent-chroma (intensiteit)",
      lab9Copy: "Kopieer Licht & Donker CSS-tokens",
      lab9Copied: "CSS-tokens gekopieerd!",

      /* Launch Gate */
      gateTitle: "Interactieve Productie Launch Gate",
      gateSub: "Vink elk engineeringcriterium af dat je site al haalt. Kopieer daarna een automatisch gegenereerde stapsgewijze AI-prompt die ALLEEN je resterende gaten oplost.",
      gateScoreLabel: "LANCEERSCORE",
      gateCopyFix: "Kopieer AI-fixprompt voor openstaande punten",
      gateReset: "Checklist resetten",
      gateReadyAll: "16/16 Klaar voor lancering!",
      gateCopiedPrefix: "Fixprompt gekopieerd!",
      gateRemainingTpl: "{done}/{total} gehaald · nog {left} over",
      gateTrackVisual: "Visueel & Thema",
      gateTrackSpeed: "Snelheid & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Beveiliging & Livegang",

      /* Prompts Studio */
      bpTitle: "30 productieklare website-prompts",
      bpSub: "Heldere 5-stappenprompts ontworpen voor indrukwekkende websites, Next.js + Tailwind v4, gratis GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO en beveiligingsheaders.",
      bpViewAll: "Open Prompt Studio (Alle 30 + Live aanpasser)",
      promptsPageTitle: "30 AI-prompts voor productiewebsites",
      promptsPageLead: "Vul hieronder eenmalig je projectgegevens in en elk stapsgewijs plan werkt direct live bij. Omvat indrukwekkende builds, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO en Playwright CI.",
      promptsSearchPh: "Zoek stappen: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Naam",
      varNicheLabel: "[NICHE] Branche",
      varAudienceLabel: "[AUDIENCE] Doelgroep",
      varMoodLabel: "[MOOD] Visuele toon",
      varProjectPh: "bijv. Atelier Solis",
      varNichePh: "bijv. boetiek-architectuurstudio",
      varAudiencePh: "bijv. huiseigenaren en oprichters",
      varMoodPh: "bijv. architecturaal mineraalpapier + kobalt",
      pCatAll: "Alles (30)",
      pCatBuild: "01. Indrukwekkende Bouw",
      pCatCraft: "02. Interactie & Beweging",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Snelheid & Vitals",
      pCatUx: "05. Mobiel & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Productie & Livegang",
      promptLangNote: "Engelse prompt (geoptimaliseerd voor AI)",
      copyBtn: "Kopieer prompt",
      copiedBtn: "Gekopieerd!",
      emptyPrompts: "Geen promptblauwdrukken gevonden voor",

      /* Gallery */
      gal1Title: "Grafisch vakwerk & kleursystemen",
      gal1Sub: "CMYK, Pantone, afloop, optische hiërarchie",
      gal2Title: "UI-systemen & interactief vakmanschap",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Ruimte, grids & snelheid",
      gal3Sub: "Subgrid, 60fps beweging, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Moderne zoekmatrix: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Exacte verschillen tussen zoek- en conversiedisciplines en wat je op productiesites optimaliseert.",
      thAcronym: "Afkorting",
      thFullName: "Volledige naam",
      thSurface: "Platform",
      thOptimize: "Wat je optimaliseert",
      thKpi: "Kern-KPI",
      mxSeoOpt: "Crawl-/indexhygiëne, Core Web Vitals, On-Page hiërarchie, Schema JSON-LD, onderwerpclusters en backlinks.",
      mxSeoKpi: "Posities, klikken, CTR",
      mxAioOpt: "Answer-First samenvattingen van 40 tot 60 woorden direct onder H2-koppen, schone HTML-lijsten en E-E-A-T-bewijs.",
      mxAioKpi: "AI Overview-citaties",
      mxGeoOpt: "Verifieerbare cijfers, HTML-vergelijkingstabellen, Entity Schema (sameAs), AI-zoekbots en /llms.txt.",
      mxGeoKpi: "LLM-citatieaandeel",
      mxCeoOpt: "Systematisch expertpubliceren (Pillar + Cluster + interactieve tools) dat zowel SEO als GEO voedt.",
      mxCeoKpi: "Thematische autoriteit",
      mxSxoOpt: "Laadtijd onder 1.8s, strakke mobiele UI, drempelloze formulieren en duidelijke visuele hiërarchie.",
      mxSxoKpi: "Conversiepercentage (%)",

      /* Encyclopedia */
      glossaryTitle: "Volledige encyclopedie: 660 vak- en stacktermen",
      glossarySub: "Doorzoek 660 echte concepten uit grafisch ontwerp, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech design systems, Supabase RLS, Stripe en SEO/AIO/GEO.",
      searchPlaceholder: "Zoek 660 termen: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "BEHEERST",
      loadMore: "Meer termen laden",
      showAll: "Alle 660 tonen",
      practiceTag: "IN DE PRAKTIJK / AI:",
      emptyTerms: "Geen overeenkomende termen gevonden voor",

      /* FAQs */
      faqTitle: "Veelgestelde vragen",
      faq1Q: "Moet ik kunnen programmeren om Plinta te gebruiken?",
      faq1A: "Nee. Elke term, elk visueel lab en elke 5-stappenprompt is geschreven voor moderne designers die AI-tools (Antigravity, Claude, Cursor, Lovable, Bolt) aansturen om zonder handmatig coderen productiewebsites te bouwen.",
      faq2Q: "Is Plinta 100% gratis en open source?",
      faq2A: "Ja. Uitgebracht onder de MIT-licentie zonder betaalmuren, zonder accounts en zonder API-sleutels. Alles wat in dure designopleidingen wordt geleerd, staat hier openlijk gedocumenteerd.",
      faq3Q: "Waarom blijven de AI-prompts zelf in het Engels?",
      faq3A: "Ook als je de interface in een van de 14 talen gebruikt, zorgen nauwkeurige Engelse prompt-sjablonen ervoor dat AI-codeermodellen CSS-, WCAG-, SEO- en beveiligingsregels met maximale precisie volgen.",
      faq4Q: "Hoe gebruik ik de aanpasser in Prompt Studio?",
      faq4A: "Open de pagina AI-prompts, vul eenmalig je projectnaam, branche, doelgroep en visuele toon in, en alle 30 productierichtlijnen worden live bijgewerkt om met 1 klik te kopiëren.",
      faq5Q: "Slaat de Launch Gate mijn voortgang op?",
      faq5A: "Ja. Je checklist, beheerste termen, stappenplantaken, themakeuze en taal blijven lokaal in je browser bewaard via localStorage zonder enige accounttracking.",
      faq6Q: "Kan ik deze prompts gebruiken met React, Next.js of gewone HTML?",
      faq6A: "Ja. Elke stap richt zich op universeel webvakmanschap: tokens, concentrische layouts, Core Web Vitals, toegankelijkheid, gekoppeld Schema en HTTP-beveiligingsheaders voor elke stack.",

      /* Resources & Footer */
      resourcesTitle: "36 officiële documentaties, design systems en open standaarden",
      resourcesSub: "Primaire documentatie van Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare en W3C.",
      supportTitle: "Bouw en lanceer betere sites helemaal gratis",
      supportDesc: "Open-source visuele vakopleiding voor moderne AI-webdesigners. Verken alle 30 productieprompts, volg je 7-fasenplan of geef een ster op GitHub.",
      btnGithubRepo: "GitHub-repository",
      footerResources: "Bronnen",
      footerProject: "Project",
      footerFaq: "Veelgestelde vragen",
      footerTag: "Open visueel naslagwerk in 14 talen voor moderne AI-webdesigners",
      footerLegal: "MIT-licentie · Nul tracking · Nul betaalmuren",

      /* Roadmap & 404 */
      roadmapTitle: "Stapsgewijs leerplan in 7 fasen naar meesterschap",
      roadmapLead: "Volg de exacte leervolgorde die speciaal is ontworpen zodat moderne AI-designers complete productieprojecten opleveren zonder handmatig te programmeren.",
      progressPlan: "VOORTGANG LEERPLAN",
      errTitle: "HTTP 404: Pagina buiten het grid",
      errDesc: "Deze URL bestaat niet. Een nette productiearchitectuur geeft een echte 404-status terug met direct themabehoud en duidelijke paden terug de site in.",
      errBack: "Terug naar Plinta",

      nonBgNotice: "De interface, visuele labs, Launch Gate, veelgestelde vragen, prompttitels/-uitleg en het stappenplanoverzicht zijn naar het Nederlands vertaald. De technische prompt-sjablonen en de gedetailleerde definities van de 660 termen blijven in standaard internationaal Engels voor maximale AI-nauwkeurigheid.",

      auditBefore: [
        { k: "theme-fouc", d: "Witte flits bij paginawissel in donkere modus", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Horizontale schuifbalk (+28px) bij 390px breedte", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero-afbeelding gebruikt loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contrast van gedempt bijschrift is 3.2:1 (vereist 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Geen CSP- of HSTS-beveiligingsheaders ingesteld", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Head-bootscript + bfcache-synchronisatie actief", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Nul overflow bij 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Alle teksten en donkere vlakken >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options en nosniff gereed", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC donker/licht bootscript in <head> + bfcache pageshow-synchronisatie",
        g2: "Gedisciplineerde 60-30-10 kleurtokens en concentrische hoekstralen",
        g3: "Nul horizontale overflow op 390px en 320px + 44px tikdoelen",
        g4: "WCAG 2.2 AA-contrast (>= 4.5:1) en zichtbare :focus-visible ringen",
        g5: "Hero LCP-afbeelding heeft fetchpriority='high' (nooit lazy-loaded)",
        g6: "Expliciete width/height op alle afbeeldingen + metrisch afgestemde font-fallbacks (CLS 0)",
        g7: "Alleen GPU-overgangen (transform/opacity) + prefers-reduced-motion",
        g8: "Zelf-gehoste WOFF2-subsets + uitgestelde (defer) JS-scripts",
        g9: "Unieke <title>, <meta description>, canonical en 1200x630 Open Graph",
        g10: "Gekoppeld JSON-LD @graph-schema (Organization + WebSite + FAQ)",
        g11: "Answer-First H2-samenvattingen van 40-60w + semantische HTML-vergelijkingstabellen",
        g12: "robots.txt (AI-zoekbots geconfigureerd), sitemap.xml en /llms.txt",
        g13: "HTTP-beveiligingsheaders (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Eigen 404-pagina + getest contactformulier met honeypot-antispam",
        g15: "Geen gelekte API-sleutels/.env-bestanden en een schone .gitignore",
        g16: "HTTPS SSL geverifieerd, privacyvriendelijke analytics en aangemeld bij Search Console"
      },

      prompts: {
        p01: {
          title: "Stapsgewijze bouw van een vlaggenschipwebsite (prijswaardig niveau)",
          why: "Een helder 5-stappenplan dat elke AI-codeeragent vanuit een lege map naar een samenhangende website van galerijniveau leidt zonder sjabloonrommel."
        },
        p02: {
          title: "Sfeervolle Hero-sectie met ingekaderde live voorvertoning",
          why: "Ontwerpt een onvergetelijk eerste scherm dat een subtiel getextureerd horizonverloop, uitgebalanceerde koptipografie, zwevende navigatie en een interactief kader combineert."
        },
        p03: {
          title: "Foutloze Licht & Donker thema-architectuur (geen flits bij wisselen)",
          why: "Bant themaflikkeringen tussen pagina's, in de Vorige/Volgende-cache (bfcache) en bij afwijkende SVG-diagrammen definitief uit."
        },
        p04: {
          title: "Herkenbare monumentale footer met sfeervolle gloed",
          why: "Verandert de onderkant van je site in een iconische redactionele afsluiting met heldere navigatie, conversieprikkel en een merkwoordmerk over de volle breedte."
        },
        p05: {
          title: "Afwisselende kaart-in-kaart verhaalblokken met interactieve visuals",
          why: "Vervangt saaie tekstblokken door afwisselende 50/50-kaarten met interactieve mini-interfaces, live schakelaars en concentrische kaders."
        },
        p06: {
          title: "Tactiele 60fps micro-interacties en GPU-scrollchoreografie",
          why: "Geeft knoppen, tabbladen, popovers en scrollonthullingen een directe fysieke respons strikt op GPU-lagen, met volledige ondersteuning voor verminderde beweging."
        },
        p07: {
          title: "Interactieve Voor vs. Na bewijsvergelijkingsmodule",
          why: "Bouwt een glashelder visueel vergelijkingsblok (vertakkend van 1 uitdaging naar Amateuristisch vs. Gepolijst resultaat) dat klanten direct overtuigt."
        },
        p08: {
          title: "Interactieve live playground / micro-tool zonder registratie",
          why: "Bouwt een direct reagerende interactieve widget (calculator, configurator of live visualisator) die betrokkenheid en backlinks sterk verhoogt."
        },
        p09: {
          title: "Core Web Vitals-revisie: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimaliseert systematisch laadsnelheid, interactiviteit en layoutstabiliteit om 95-100 te scoren in Lighthouse Mobile."
        },
        p10: {
          title: "Pijplijn voor zelf-gehoste WOFF2-subsets en vloeiende typografie",
          why: "Richt strakke vloeiende typografie in met lokaal gehoste WOFF2-lettertypes, metrisch passende fallbacks en een moeiteloos leesritme."
        },
        p11: {
          title: "Responsieve mediapijplijn (AVIF/WebP, srcset en videoposters)",
          why: "Rekent af met zware mediabestanden van meerdere megabytes via moderne AVIF/WebP-levering, responsieve srcset-breedtes en lichte videoposters."
        },
        p12: {
          title: "Productie-codedieet en opschoning van afhankelijkheden",
          why: "Verwijdert ongebruikte CSS, logge externe pakketten en overbodige DOM-wrappers zodat je frontend slank, snel en onderhoudbaar blijft."
        },
        p13: {
          title: "Precisie-revisie voor mobiele layouts op 390px en 320px",
          why: "Garandeert dat elke sectie, tabel, header en modal natuurlijk aanvoelt op smartphones van 390px en 320px zonder horizontaal afsnijden."
        },
        p14: {
          title: "Volledige WCAG 2.2 AA-toegankelijkheid en toetsenbordafwerking",
          why: "Versterkt contrast, toetsenbordnavigatie, ARIA-statussen, focusbeheer en semantische landmarks om moeiteloos te slagen voor WCAG 2.2 AA."
        },
        p15: {
          title: "Hoog-converterende teksten en wrijvingsloze funnel-upgrade (CRO)",
          why: "Schrapt vage AI-modewoorden, verscherpt de waardepropositie, verbetert CTA-hiërarchie en haalt drempels uit aanvraagformulieren."
        },
        p16: {
          title: "Complete randgevallen: laadskeletons, leeg, fout en 404-pagina",
          why: "Polijst elk praktisch randgeval, van laadskeletons en lege zoekresultaten tot formulierfouten en een 404-route in huisstijl."
        },
        p17: {
          title: "Complete technische SEO, metatags, Open Graph en sitemap-inrichting",
          why: "Zorgt voor schone indexeerbaarheid, unieke titels en beschrijvingen, canonicals, 1200x630 sociale kaarten, robots.txt en XML-sitemaps."
        },
        p18: {
          title: "Gekoppelde Entity JSON-LD Schema (@graph) architectuur",
          why: "Bouwt één schoon, onderling verbonden Schema.org JSON-LD @graph dat je merk, website, diensten en FAQ's foutloos koppelt."
        },
        p19: {
          title: "GEO- en AIO-architectuur voor citaties in AI-zoekmachines",
          why: "Structureert koppen, Answer-First samenvattingen, semantische vergelijkingstabellen, crawler-rechten en /llms.txt zodat AI-zoekmachines je merk correct citeren."
        },
        p20: {
          title: "Schoon meertalig (i18n) systeem met directe taalwissel",
          why: "Koppelt een overzichtelijk meertalig UI-woordenboek met vlaggenmenu, opgeslagen taalvoorkeur, directe DOM-updates en nul halfvertaalde resten."
        },
        p21: {
          title: "Productie-beveiligingsheaders en cachingregels (Vercel / Cloudflare)",
          why: "Genereert kant-en-klare HTTP-beveiligingsheaders en onveranderlijke edge-cachingregels voor Vercel, Cloudflare Pages of Netlify."
        },
        p22: {
          title: "Productie-contact- en leadformulier (validatie, antispam, bezorging)",
          why: "Koppelt een statisch of full-stack contactformulier met toegankelijke validatie, honeypot-spambescherming, serverless e-mailbezorging en duidelijke feedback."
        },
        p23: {
          title: "Meedogenloze pre-launch productieaudit en directe bugfix-ronde",
          why: "Dwingt de AI om vleierij te laten varen, elk bestand te inspecteren op echte productiefouten, ze op ernst te rangschikken en meteen op te lossen."
        },
        p24: {
          title: "Livegang, eigen domein-DNS, analytics en klantoverdracht",
          why: "Levert een waterdicht livegangdraaiboek met Git -> Vercel/Cloudflare-deploy, DNS/SSL, privacyvriendelijke analytics en klantdocumentatie."
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 productiearchitectuur",
          why: "Volgt de officiële Next.js 15/16- en Tailwind v4-architectuur: standaard RSC, minimale client-componenten, next/font, next/image, Metadata API en dynamische next/og-kaarten."
        },
        p26: {
          title: "Gratis GSAP-suite (ScrollTrigger + SplitText + Flip) & Lenis-choreografie",
          why: "Regisseert agency-waardige ScrollTrigger-, SplitText- en Flip-animaties gesynchroniseerd met Lenis, met gsap.context(), matchMedia() en reduced-motion-veiligheid."
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 & nul VRAM-lekken)",
          why: "Levert een vloeiende, lichte interactieve 3D-hero met Draco + KTX2-compressie, begrensde pixelratio, on-demand rendering, volledige GPU-opruiming en WebP-fallback."
        },
        p28: {
          title: "Supabase Postgres RLS + idempotente Stripe-webhooks en Resend-pijplijn",
          why: "Verhardt full-stack SaaS-authenticatie, Postgres Row Level Security, geverifieerde idempotente Stripe-facturatiewebhooks en geauthenticeerde transactionele e-mail."
        },
        p29: {
          title: "Big-Tech & senior vakafwerking (C.R.A.P., 8px-grid & randgevallen)",
          why: "Past senior vakstandaarden toe uit Apple HIG, Stripe, Linear en frontend-communities: strikte 4/8px-afstanden, C.R.A.P., gelaagde schaduwen en extreme randgevallen."
        },
        p30: {
          title: "Playwright E2E, visuele regressie & GitHub Actions CI/CD-pijplijn",
          why: "Richt geautomatiseerde Playwright end-to-end tests, visuele regressiesnapshots over meerdere schermformaten en een GitHub Actions-kwaliteitspoort in."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Week 1 t/m 2",
          title: "Basis van Visueel Vakmanschap & Grafisch Ontwerp",
          summary: "Voordat je softwaretrucs of visuele trends najaagt, beheers je de vijf blijvende pijlers: typografie, hiërarchie, gridsystemen, kleur en negatieve ruimte. Ze bepalen affiches, merkidentiteiten, mobiele apps en websites."
        },
        "phase-2": {
          weeks: "Week 3 t/m 4",
          title: "UI-vakmanschap, Auto Layout, Componenten & Design Systems",
          summary: "Maak de stap van losse plaatjes naar systematisch interface-ontwerp. Beheers het ruimtelijke 8px-grid, design tokens, interactieve componentstaten en WCAG-contrastcontrole."
        },
        "phase-3": {
          weeks: "Week 5 t/m 6",
          title: "UX-psychologie, Informatiearchitectuur & Gebruikersonderzoek",
          summary: "Dit scheidt visuele decorateurs van hooggewaardeerde productdesigners. Leer menselijke beslispsychologie, wrijvingsloze stromen, heuristische audits en echte gebruikstests."
        },
        "phase-4": {
          weeks: "Week 7 t/m 8",
          title: "Webarchitectuur, HTML/CSS-beheersing, Beweging & Prestaties",
          summary: "Zelfs als je je specialiseert in design, vermenigvuldigt kennis van semantische HTML, CSS Box Model, Grid/Flexbox, vloeiende clamp()-typografie en Core Web Vitals je vakmanschap en marktwaarde."
        },
        "phase-5": {
          weeks: "Week 9 t/m 10",
          title: "Volledig SEO-meesterschap: Technisch, On-Page & Off-Page",
          summary: "Beheers hoe zoekmachines pagina's crawlen, renderen, indexeren en rangschikken. Een prachtige site zonder organische vindbaarheid is een reclamebord in de woestijn."
        },
        "phase-6": {
          weeks: "Week 11 t/m 12",
          title: "AIO, GEO, CEO / SXO & Senior Klantproces",
          summary: "Verenig elke vaardigheid tot de meest waardevolle expertise van dit moment: websites en contentmotoren bouwen die scoren in Google, citaties verdienen in ChatGPT/Perplexity/Gemini en bezoekers omzetten in omzet."
        },
        "phase-7": {
          weeks: "Week 13 t/m 14",
          title: "Moderne AI-webdesigner (zonder code): van briefing tot livegang",
          summary: "Alles wat nodig is om zelfstandig complete websites van bureaukwaliteit te leveren met AI-agents zonder handmatig te coderen: DESIGN.md-specificaties, MCP-workflows, Git, Vercel/Cloudflare, DNS, formulieren, privacyvriendelijke analytics en overdracht."
        }
      }
    },

    pl: {
      /* Navigation & Common */
      skipLink: "Przejdź do treści",
      navAtlas: "Plinta",
      navGodMode: "Przewodnik God-Mode",
      navTools: "Narzędzia (47)",
      navArticles: "Artykuły",
      navHistory: "Historia",
      catArtSketch: "Sztuka i Szkic",
      catArch: "Architektura i Historia",
      catBackend: "Backend i Systemy",
      catDevops: "Bezpieczeństwo, Git i DevOps",
      catAiEng: "AI Eng i Senior",
      eli5Tag: "WYOBRAŹ TO SOBIE JAKO:",
      lvlLabel: "POZIOM:",
      lvlAll: "Wszystkie poziomy",
      lvlNewbie: "Początkujący",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratoria",
      navAiPrompts: "Prompty AI",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Słownik (660)",
      navRoadmap: "Plan nauki",
      themeTitle: "Przełącz motyw jasny / ciemny",
      chooseLangLabel: "Wybierz język",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NOWOŚĆ",
      heroPill: "30 promptów krok po kroku do stron produkcyjnych ->",
      heroTitle: "Wizualny atlas rzemiosła dla projektantów stron AI",
      heroLead: "Opanuj 660 praktycznych pojęć z projektowania graficznego, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, bezpieczeństwa Supabase/Stripe oraz SEO/AIO/GEO bez ręcznego pisania kodu.",
      heroCopyPill: "$ Kopiuj 1-linijkową specyfikację produkcyjną",
      ctaLabs: "Otwórz 9 laboratoriów",
      ctaPrompts: "30 promptów produkcyjnych",
      ctaRoadmap: "Plan krok po kroku",
      ctaGlossary: "Wróć do słownika (660)",
      copiedShort: "Skopiowano!",

      /* Hero Showcase */
      scTabTokens: "Tokeny 60-30-10",
      scTabChecks: "Autotest przeglądarki",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "GOTOWE DO PRODUKCJI",
      scTokTitle: "Mineralny papier + koncentryczna głębia",
      scTokDesc: "Zdyscyplinowane 60% spokojnego tła, 30% wyniesionych kart i 10% świetlistego akcentu kobaltowego nadaje stronom spokojny autorytet w trybie jasnym i ciemnym.",
      sw60: "60% Tło",
      sw30: "30% Powierzchnia",
      sw10: "10%",
      scKpiContrast: "Kontrast",
      scKpiRadii: "Zaokrąglenia",
      scKpiConcentric: "Koncentryczne",
      scKpiTheme: "Motyw",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Zweryfikuj każdy widok przed publikacją",
      scChkDesc: "Świetne kierowanie AI nie kończy się na desktopie 1440px. Sprawdź tablet 768px, telefon 390px, rozmiar stref dotyku, obrysy fokusu oraz zachowanie motywu przy cofaniu i ponawianiu.",
      scChk1Desc: "0px poziomego przewijania we wszystkich sekcjach",
      scChk2Desc: "Wszystkie przyciski i linki >= 44x44px",
      scChk3Desc: "Zero mignięcia przy odświeżaniu i przycisku Wstecz",
      scVitTitle: "Szybkość poniżej 2 s i zero skoków układu",
      scVitDesc: "Wstępnie ładuj kluczowe podzbiory WOFF2, ustaw fetchpriority=\"high\" na głównych mediach LCP, zablokuj width/height na obrazach i animuj wyłącznie właściwości GPU.",
      scVitClsNote: "Zero przesunięć",
      scGeoTitle: "Pozycjonuj w Google i zdobywaj cytowania w AI",
      scGeoDesc: "Połącz podsumowania Answer-First (40-60 słów) pod opisowymi nagłówkami H2 z semantycznymi tabelami porównawczymi, powiązanym grafem JSON-LD @graph, regułami botów oraz /llms.txt.",
      scGeoSchema: "Schemat",
      scGeoConnected: "Połączony",
      scGeoBots: "Boty GEO",
      scGeoOpen: "Otwarte",
      scGeoIndex: "Indeks",
      scGeoAiReady: "Gotowe na AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Zasada czytelnego tekstu",
      cheat1Rule: "Minimum 16px tekstu, interlinia 1.55-1.65 i maksymalnie 65 znaków w wierszu.",
      cheat2Label: "Próg kontrastu WCAG",
      cheat2Rule: "Zwykły tekst osiąga kontrast 4.5:1; duże nagłówki i ikony osiągają 3:1.",
      cheat3Label: "Cel dotykowy Fittsa",
      cheat3Rule: "Każdy przycisk dotykowy, chip i link nawigacji ma na telefonie co najmniej 44px wysokości.",
      cheat4Label: "Ruch GPU Ease-Out",
      cheat4Rule: "Animuj wyłącznie transform i opacity z ease-out; zero przesunięć układu.",
      cheat5Label: "Poprzeczka szybkości produkcyjnej",
      cheat5Rule: "Hero ładuje się szybko (LCP), zero skoku (CLS 0), natychmiastowa reakcja (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Zobacz różnicę między surowym wynikiem AI a rzemiosłem produkcyjnym",
      storiesSub: "Kliknij interaktywne przełączniki w każdej karcie, aby zobaczyć, jak dyscyplina inżynierska zmienia wygląd, szybkość i konwersję.",
      story1Title: "Wychwytuj ukryte błędy wizualne i motywu przed użytkownikami",
      story1Desc: "Surowy kod AI często zostawia białe mignięcia przy zmianie stron, subtelne przepełnienia przy 390px, leniwe ładowanie głównego obrazu i słaby kontrast. Przełącz poniżej między Rundą 1 a poprawką produkcyjną.",
      storyAuditHead: "Testy przeglądarki i motywu",
      storyAuditBtnFix: "Uruchom poprawkę produkcyjną ->",
      storyAuditBtnRaw: "Pokaż błędy Rundy 1",
      storyAuditR1: "Runda 1 (Surowy wynik AI)",
      storyAuditR2: "Runda 2 (Poprawione)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Szybkość i hierarchia wizualna mnożą realne konwersje",
      story2Desc: "Każda sekunda urwana z Largest Contentful Paint i każdy wyeliminowany skok układu podnoszą retencję mobilną. Porównaj ciężki szablon ze zoptymalizowanym wdrożeniem.",
      storyPerfBtnUnopt: "Porównaj niezoptymalizowany szablon",
      storyPerfBtnOpt: "Zastosuj optymalizację produkcyjną ->",
      storyPerfHead: "Telemetria produkcyjna",
      storyPerfSub: "7-dniowe dane mobilne",
      kpiLcpSpeed: "Szybkość LCP",
      kpiClsShift: "Przesunięcie CLS",
      kpiConversion: "Konwersja",
      dayMon: "Pon", dayTue: "Wt", dayWed: "Śr", dayThu: "Czw", dayFri: "Pt", daySat: "Sob", daySun: "Nie",

      /* Prompt Fork Comparison */
      promptsTitle: "Ten sam model AI. Zupełnie inny produkt.",
      promptsSub: "Precyzyjne słownictwo rzemieślnicze i jasne instrukcje krok po kroku eliminują amatorskie szablony już przy pierwszej generacji.",
      forkSharedLabel: "WSPÓLNY CEL",
      forkSharedGoal: "Zbuduj szybką, konwertującą stronę SaaS lub studia, która wygląda wyraziście na desktopie i telefonie 390px, ma bezbłędny tryb ciemny i rankuje w Google oraz wyszukiwarkach AI.",
      forkBadPill: "Ogólnikowy prompt 1-linijkowy",
      forkBadQuote: "\"Zrób mi fajną nowoczesną stronę z animacjami, trybem ciemnym i SEO.\"",
      forkBad1: "Domyślny fioletowo-indygo gradient pod wyśrodkowanym tekstem z szablonu",
      forkBad2: "3 identyczne boksy z ikonami i pustymi sloganami",
      forkBad3: "Biały błysk ekranu podczas przechodzenia między stronami w trybie ciemnym",
      forkBad4: "Przepełnienie poziome na 390px + niezoptymalizowane obrazy po 4MB",
      forkBad5: "Brak Schema JSON-LD, kart OG i nagłówków CSP",
      forkWinPill: "Produkcyjny prompt krok po kroku",
      forkWinQuote: "\"Krok 1: tokeny 60-30-10 + skrypt zero-FOUC w head. Krok 2: nastrojowy Hero + clamp(). Krok 3: 390px i cele 44px. Krok 4: LCP < 1.8s, WCAG AA, JSON-LD @graph i nagłówki CSP.\"",
      forkWin1: "Galeryjna hierarchia powierzchni z mineralnego papieru lub obsydianu",
      forkWin2: "Koncentryczne ramowanie, subtelne ziarno filmu i dotykowa reakcja 60fps",
      forkWin3: "Motyw zero-FOUC + zachowanie stanu w pamięci Wstecz/Dalej",
      forkWin4: "LCP 1.1s, CLS 0.00, zweryfikowany kontrast WCAG 2.2 AA",
      forkWin5: "Pełne SEO/AIO/GEO + nagłówki bezpieczeństwa Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Wszystkie (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Projektowanie graficzne",
      catWeb: "Web i animacja",
      catUiux: "UI / UX i CRO",
      catSeo: "Techniczne SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produkcja i bezpieczeństwo",
      catIcm: "Workspace / ICM",
      descGraphic: "Typografia, kerning, CMYK/RGB/Pantone, spad drukarski, wektor vs. raster, ziarno filmu i kadrowanie optyczne.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animacje sterowane przewijaniem, View Transitions i Zero-FOUC.",
      descUiux: "Psychologia Gestalt, prawa Fittsa i Hicka, WCAG 2.2 AA, Optimistic UI, szkielety ładowania i skuteczne formularze.",
      descSeo: "Higiena indeksowania, intencja wyszukiwania, klastry tematyczne, powiązana Schema JSON-LD @graph i Core Web Vitals.",
      descAiSearch: "AI Overviews, cytowania w ChatGPT i Perplexity, dostęp OAI-SearchBot, spójność encji, llms.txt i SXO.",
      descAiWork: "Nagłówki bezpieczeństwa CSP i HSTS, cache Brotli/Edge CDN, DNS Vercel/Cloudflare, analityka RODO i przekazanie projektu.",

      /* 9 Visual Labs */
      labsTitle: "9 interaktywnych laboratoriów wizualnych",
      labsSub: "Każdy diagram jest matematycznie zgodny ze standardami sieci i druku. Przesuwaj suwaki i zmieniaj ustawienia, aby poczuć rzemiosło na żywo.",
      tab1: "Typografia i druk",
      tab2: "Box Model i siatka",
      tab3: "60-30-10 i WCAG",
      tab4: "Gestalt i tokeny",
      tab5: "Wyszukiwanie i CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Krzywe ruchu",
      tab8: "Hierarchia i CRO",
      tab9: "Generator OKLCH",
      lab1SampleHead: "Rzemiosło i rytm typografii",
      lab1SampleBody: "Optymalna długość wiersza (Measure) mieści się między 55 a 75 znakami (ch) przy interlinii od 1.55 do 1.65. Duże nagłówki zyskują zwartość przy świetle międzyznakowym od -0.02em do -0.04em.",
      lab1Size: "Rozmiar nagłówka",
      lab1Tracking: "Światło (letter-spacing)",
      lab1Leading: "Interlinia (line-height)",
      lab1Measure: "Szerokość wiersza (Measure)",
      lab1Print1: "Trzymaj logo i tekst wewnątrz zielonej strefy bezpiecznej.",
      lab1Print2: "Rozciągnij tła aż do zewnętrznego spadu 3mm.",
      lab2Sizing: "box-sizing (porównaj dokładną geometrię)",
      lab2Width: "Deklarowana szerokość",
      lab2Padding: "Wypełnienie (Padding)",
      lab2Border: "Obramowanie (Border)",
      lab2Margin: "Margines (Margin)",
      lab3PreviewTitle: "Balans 60-30-10 i kontrast WCAG na żywo",
      lab3PreviewDesc: "Tekst główny (16px) wymaga kontrastu >= 4.5:1 (WCAG AA). Akcent zostaw wyłącznie dla głównych przycisków CTA.",
      lab3Cta: "10% Akcent CTA",
      lab3Ratio: "WSPÓŁCZYNNIK KONTRASTU",
      lab3Presets: "Gotowe palety 60-30-10",
      lab3Preset1: "Mineralny Kobalt",
      lab3Preset2: "Ciemny Obsydian",
      lab3Preset3: "Botaniczny",
      lab3Preset4: "Sygnałowy Koral",
      lab3Ink: "HEX Tekstu / Tuszu",
      lab3Bg: "HEX Tła",
      lab4Prox: "Bliskość",
      lab4ProxD: "Same odstępy grupują elementy przejrzyście bez zamykania wszystkiego w ciężkich ramkach.",
      lab4Sim: "Podobieństwo",
      lab4SimD: "Zbieżny kolor i kształt natychmiast sygnalizują wspólną funkcję lub status.",
      lab4Clos: "Domykanie (Kanizsa)",
      lab4ClosD: "Mózg dostrzega pełny kształt nawet wtedy, gdy nie narysowano ciągłego obrysu.",
      lab4Cont: "Ciągłość",
      lab4ContD: "Wzrok naturalnie podąża za płynnymi liniami w układach i wykresach.",
      lab4Fig: "Figura / Tło",
      lab4FigD: "Wyraźne rozdzielenie tonalne wysuwa okna dialogowe i główne karty na pierwszy plan.",
      lab4Com: "Wspólny obszar",
      lab4ComD: "Subtelne zabarwienie tła grupuje elementy szybciej niż grube obramowania.",
      lab4Tokens: "3-warstwowa kaskada Design Tokens",
      lab4Fitts: "Prawo Fittsa (cel dotykowy)",
      lab5Info: "Zapytanie informacyjne",
      lab5Comm: "Porównanie komercyjne",
      lab5Trans: "Lokalnie / Zakup",
      lab5SeoH: "Pozycje organiczne",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Cytowania w LLM",
      lab5CeoH: "UX i konwersja",
      lab5CwvTitle: "Core Web Vitals (dokładne progi)",
      lab5Lcp: "LCP (Ładowanie)",
      lab5Inp: "INP (Responsywność)",
      lab5Cls: "CLS (Stabilność wizualna)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Użyj Flexboxa do pasków i rzędów przycisków w 1 osi; użyj CSS Grida do układów Bento 2D i architektury całej strony.",
      lab6Between: "Flex: Rozłożone",
      lab6Wrap: "Flex: Zawijanie",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 Kolumny",
      lab6Gap: "Odstęp (Gap)",
      lab7Linear: "Liniowa (robotyczna: unikaj w UI)",
      lab7EaseIn: "Ease-In (ospała przy kliknięciu)",
      lab7EaseOut: "Ease-Out (wyrazisty standard UI)",
      lab7Spring: "Sprężysty odskok dotykowy",
      lab7Title: "Poczuj, dlaczego Ease-Out wygrywa w każdym UI",
      lab7Desc: "Wszystkie 4 krążki docierają do mety w tej samej milisekundzie, ale Ease-Out wydaje się natychmiastowy, bo reaguje od pierwszej klatki.",
      lab7Dur: "Czas trwania przejścia",
      lab7Btn: "Rozpocznij wyścig (porównaj krzywe)",
      lab8BeforeBtn: "Przed: chaos równych wag",
      lab8AfterBtn: "Po: hierarchia Von Restorffa",
      lab8Sub: "Identyczny tekst i ceny: zmienia się wyłącznie hierarchia wizualna.",
      lab8Rec: "Polecany",
      lab8NoteBefore: "PRZED: równe wagi, konkurujące obramowania i brak punktu skupienia: użytkownicy wahają się (Prawo Hicka) i wychodzą.",
      lab8NoteAfter: "PO: wyraźny kontrast skali, wyróżniony poziom Von Restorffa, powściągliwy akcent 60-30-10 i czytelne efekty.",
      lab9Title: "Generator tokenów OKLCH (Jasny i Ciemny)",
      lab9Desc: "Przesuń jeden kąt barwy (Hue), aby błyskawicznie wygenerować zrównoważone percepcyjnie tokeny CSS dla jasnego papieru, ciemnego obsydianu i akcentu.",
      lab9Hue: "Kąt barwy marki Hue (0-360°)",
      lab9Chroma: "Nasycenie akcentu (Chroma)",
      lab9Copy: "Kopiuj tokeny CSS (Jasny i Ciemny)",
      lab9Copied: "Skopiowano tokeny CSS!",

      /* Launch Gate */
      gateTitle: "Interaktywny Produkcyjny Launch Gate",
      gateSub: "Odznacz każde kryterium inżynierskie, które Twoja strona już spełnia. Następnie skopiuj automatycznie wygenerowany prompt naprawczy AI krok po kroku wyłącznie dla brakujących punktów.",
      gateScoreLabel: "WYNIK WDROŻENIA",
      gateCopyFix: "Kopiuj prompt naprawczy AI dla nieodznaczonych",
      gateReset: "Resetuj listę",
      gateReadyAll: "16/16 Gotowe do publikacji!",
      gateCopiedPrefix: "Skopiowano prompt naprawczy!",
      gateRemainingTpl: "{done}/{total} zaliczonych · pozostało {left}",
      gateTrackVisual: "Wizualia i Motyw",
      gateTrackSpeed: "Szybkość i Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Bezpieczeństwo i Start",

      /* Prompts Studio */
      bpTitle: "30 gotowych promptów do stron produkcyjnych",
      bpSub: "Przejrzyste 5-etapowe prompty zaprojektowane pod zjawiskowe strony, Next.js + Tailwind v4, darmowy GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO i nagłówki bezpieczeństwa.",
      bpViewAll: "Otwórz Prompt Studio (Wszystkie 30 + Edytor na żywo)",
      promptsPageTitle: "30 produkcyjnych promptów AI do tworzenia stron",
      promptsPageLead: "Wpisz poniżej dane swojego projektu raz, a wszystkie 30 planów zaktualizuje się na żywo. Obejmuje efektowne wdrożenia, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO i Playwright CI.",
      promptsSearchPh: "Szukaj kroków: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nazwa",
      varNicheLabel: "[NICHE] Branża",
      varAudienceLabel: "[AUDIENCE] Odbiorcy",
      varMoodLabel: "[MOOD] Klimat wizualny",
      varProjectPh: "np. Atelier Solis",
      varNichePh: "np. butikowe studio architektury",
      varAudiencePh: "np. właściciele domów i founderzy",
      varMoodPh: "np. architektoniczny papier mineralny + kobalt",
      pCatAll: "Wszystkie (30)",
      pCatBuild: "01. Efektowna Budowa",
      pCatCraft: "02. Interakcja i Ruch",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Szybkość i Vitals",
      pCatUx: "05. Mobile i WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produkcja i Publikacja",
      promptLangNote: "Prompt po angielsku (zoptymalizowany pod AI)",
      copyBtn: "Kopiuj prompt",
      copiedBtn: "Skopiowano!",
      emptyPrompts: "Żadne szablony promptów nie pasują do",

      /* Gallery */
      gal1Title: "Rzemiosło graficzne i systemy barw",
      gal1Sub: "CMYK, Pantone, spad, hierarchia optyczna",
      gal2Title: "Systemy UI i interaktywny kunszt",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Przestrzeń, siatki i szybkość",
      gal3Sub: "Subgrid, animacje 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Nowoczesna matryca wyszukiwania: SEO, AIO, GEO, CEO i SXO",
      matrixSub: "Dokładne różnice między dyscyplinami wyszukiwania i konwersji oraz to, co optymalizujesz na stronach produkcyjnych.",
      thAcronym: "Skrót",
      thFullName: "Pełna nazwa",
      thSurface: "Środowisko",
      thOptimize: "Co optymalizujesz",
      thKpi: "Główny KPI",
      mxSeoOpt: "Higiena indeksowania, Core Web Vitals, hierarchia On-Page, Schema JSON-LD, klastry tematyczne i linki zwrotne.",
      mxSeoKpi: "Pozycje, kliknięcia, CTR",
      mxAioOpt: "Podsumowania Answer-First (40-60 słów) tuż pod nagłówkami H2, czyste listy HTML i dowody E-E-A-T.",
      mxAioKpi: "Cytowania w AI Overviews",
      mxGeoOpt: "Weryfikowalne metryki, tabele porównawcze HTML, Entity Schema (sameAs), boty AI i plik /llms.txt.",
      mxGeoKpi: "Udział cytowań w LLM",
      mxCeoOpt: "Systematyczne publikacje eksperckie (Pillar + Cluster + narzędzia interaktywne) wspierające SEO i GEO.",
      mxCeoKpi: "Autorytet tematyczny",
      mxSxoOpt: "Ładowanie poniżej 1.8s, przejrzyste UI mobilne, lekkie formularze i czytelna hierarchia wizualna.",
      mxSxoKpi: "Współczynnik konwersji (%)",

      /* Encyclopedia */
      glossaryTitle: "Kompletna encyklopedia: 660 pojęć rzemiosła i stacku",
      glossarySub: "Przeszukuj 660 realnych pojęć z projektowania graficznego, Next.js App Router, GSAP, Tailwind v4, Three.js, systemów projektowych Big Tech, Supabase RLS, Stripe i SEO/AIO/GEO.",
      searchPlaceholder: "Szukaj 660 pojęć: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "OPANOWANE",
      loadMore: "Załaduj więcej pojęć",
      showAll: "Pokaż wszystkie 660",
      practiceTag: "W PRAKTYCE / AI:",
      emptyTerms: "Nie znaleziono pasujących pojęć dla",

      /* FAQs */
      faqTitle: "Częste pytania",
      faq1Q: "Czy muszę umieć kodować, aby korzystać z Plinta?",
      faq1A: "Nie. Każde pojęcie, laboratorium wizualne i 5-krokowy prompt napisano z myślą o nowoczesnych projektantach kierujących narzędziami AI (Antigravity, Claude, Cursor, Lovable, Bolt), aby wdrażać strony produkcyjne bez ręcznego kodowania.",
      faq2Q: "Czy Plinta jest w 100% darmowy i open source?",
      faq2A: "Tak. Projekt udostępniono na licencji MIT, bez żadnych płatnych barier, logowania ani kluczy API. Wszystko, czego uczą drogie kursy, jest tu otwarcie udokumentowane.",
      faq3Q: "Dlaczego same prompty AI pozostają po angielsku?",
      faq3A: "Nawet gdy przeglądasz interfejs w jednym z 14 języków, utrzymanie szablonów promptów w precyzyjnym angielskim gwarantuje, że modele kodujące AI wykonają specyfikacje CSS, WCAG, SEO i bezpieczeństwa z najwyższą dokładnością.",
      faq4Q: "Jak działa personalizator w Prompt Studio?",
      faq4A: "Otwórz stronę Prompty AI, wpisz raz nazwę projektu, branżę, grupę docelową oraz klimat wizualny, a wszystkie 30 planów zaktualizuje się na żywo do skopiowania jednym kliknięciem.",
      faq5Q: "Czy Launch Gate zapisuje moje postępy?",
      faq5A: "Tak. Twoja lista kontrolna, opanowane pojęcia, zadania z planu nauki, motyw oraz język są zapisywane lokalnie w przeglądarce przez localStorage bez żadnego śledzenia kont.",
      faq6Q: "Czy mogę używać tych promptów z Reactem, Next.js lub czystym HTML?",
      faq6A: "Tak. Każdy krok skupia się na uniwersalnym rzemiośle webowym: tokenach, koncentrycznym układzie, Core Web Vitals, dostępności, powiązanej Schemie i nagłówkach HTTP w dowolnym stacku.",

      /* Resources & Footer */
      resourcesTitle: "36 oficjalne dokumentacje, systemy projektowe i otwarte standardy",
      resourcesSub: "Dokumentacja źródłowa od Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare i W3C.",
      supportTitle: "Twórz i publikuj lepsze strony za darmo",
      supportDesc: "Otwarta edukacja wizualna dla nowoczesnych projektantów stron AI. Przejrzyj wszystkie 30 promptów produkcyjnych, realizuj 7-etapowy plan lub zostaw gwiazdkę na GitHubie.",
      btnGithubRepo: "Repozytorium GitHub",
      footerResources: "Zasoby",
      footerProject: "Projekt",
      footerFaq: "Częste pytania",
      footerTag: "Otwarty przewodnik wizualny w 14 językach dla nowoczesnych projektantów stron AI",
      footerLegal: "Licencja MIT · Zero śledzenia · Zero płatnych barier",

      /* Roadmap & 404 */
      roadmapTitle: "7-etapowy program mistrzowski krok po kroku",
      roadmapLead: "Podążaj za precyzyjną ścieżką nauki stworzoną dla nowoczesnych projektantów AI, którzy dowożą kompletne projekty produkcyjne bez ręcznego pisania kodu.",
      progressPlan: "POSTĘP PROGRAMU",
      errTitle: "HTTP 404: Strona poza siatką",
      errDesc: "Ten adres URL nie istnieje. Czysta architektura produkcyjna zwraca prawdziwy status 404 z natychmiastową spójnością motywu i czytelnym powrotem do serwisu.",
      errBack: "Wróć do Plinta",

      nonBgNotice: "Interfejs, laboratoria wizualne, Launch Gate, pytania FAQ, tytuły i opisy promptów oraz zarys planu nauki są przetłumaczone na język polski. Techniczne szablony promptów i szczegółowe definicje 660 pojęć pozostają w standardowym międzynarodowym języku angielskim dla maksymalnej precyzji modeli AI.",

      auditBefore: [
        { k: "theme-fouc", d: "Biały błysk przy zmianie stron w trybie ciemnym", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Poziomy pasek przewijania (+28px) przy szerokości 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Główny obraz Hero używa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Kontrast stonowanego podpisu wynosi 3.2:1 (wymagane 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Brak konfiguracji nagłówków bezpieczeństwa CSP lub HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Skrypt startowy w head + synchronizacja bfcache aktywne", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero przepełnień dla 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preload WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Wszystkie teksty i ciemne tła >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options i nosniff gotowe", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Skrypt Zero-FOUC jasny/ciemny w <head> + synchronizacja pageshow dla bfcache",
        g2: "Zdyscyplinowane tokeny kolorów 60-30-10 i koncentryczne zaokrąglenia",
        g3: "Zero poziomego przewijania przy 390px i 320px + cele dotyku 44px",
        g4: "Kontrast WCAG 2.2 AA (>= 4.5:1) i widoczne obrysy :focus-visible",
        g5: "Główny obraz LCP ma fetchpriority='high' (nigdy lazy-load)",
        g6: "Jawne width/height na obrazach + dopasowane metrycznie fonty zastępcze (CLS 0)",
        g7: "Przejścia wyłącznie na GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Lokalnie hostowane podzbiory fontów WOFF2 + odroczone skrypty JS (defer)",
        g9: "Unikalne <title>, <meta description>, canonical i Open Graph 1200x630",
        g10: "Powiązany schemat JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Podsumowania Answer-First 40-60 słów pod H2 + semantyczne tabele porównawcze HTML",
        g12: "robots.txt (skonfigurowane boty wyszukiwania AI), sitemap.xml i /llms.txt",
        g13: "Nagłówki bezpieczeństwa HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Spójna wizualnie strona 404 + przetestowany formularz z antyspamowym honeypotem",
        g15: "Zero wyciekających kluczy API/.env i czysty plik .gitignore",
        g16: "Zweryfikowany HTTPS SSL, analityka szanująca prywatność i zgłoszenie do Search Console"
      },

      prompts: {
        p01: {
          title: "Budowa flagowej strony krok po kroku (poziom nagród projektowych)",
          why: "Przejrzysty 5-etapowy plan prowadzący każdego agenta kodującego AI od pustego folderu do spójnej strony o jakości galeryjnej bez szablonowych klisz."
        },
        p02: {
          title: "Nastrojowa sekcja Hero z oprawionym podglądem na żywo",
          why: "Projektuje niezapomniany pierwszy ekran łączący subtelnie teksturowany gradient horyzontu, wyważoną typografię, pływającą nawigację i interaktywny podgląd."
        },
        p03: {
          title: "Niezawodna architektura motywu Jasny i Ciemny (zero mignięć przy przejściach)",
          why: "Trwale eliminuje migotanie motywu przy przełączaniu podstron, w pamięci Wstecz/Dalej (bfcache) oraz niespójności w diagramach SVG."
        },
        p04: {
          title: "Charakterystyczna monumentalna stopka z nastrojową poświatą",
          why: "Zmienia dół strony w wyraziste redakcyjne zamknięcie z czytelną nawigacją, wezwaniem do działania i pełnoszerokościowym znakiem typograficznym."
        },
        p05: {
          title: "Naprzemienne sekcje karta-w-karcie z interaktywnymi wizualizacjami",
          why: "Zastępuje nudne ściany tekstu naprzemiennymi układami 50/50 mieszczącymi interaktywne mini-interfejsy, przełączniki i koncentryczne ramki."
        },
        p06: {
          title: "Dotykowe mikrointerakcje 60fps i choreografia przewijania GPU",
          why: "Nadaje przyciskom, zakładkom, popoverom i sekcjom sprzętową responsywność wyłącznie na warstwach GPU z pełnym wsparciem dla ograniczonego ruchu."
        },
        p07: {
          title: "Interaktywny moduł dowodowy Przed vs. Po",
          why: "Buduje krystalicznie czysty blok porównawczy (rozgałęziający jeden problem na wynik Amatorski vs. Dopracowany), który natychmiast przekonuje klientów."
        },
        p08: {
          title: "Interaktywny plac zabaw na żywo / mikronarzędzie bez rejestracji",
          why: "Tworzy natychmiast działający widżet (kalkulator, konfigurator lub wizualizator), który wyraźnie podnosi zaangażowanie i przyciąga naturalne linki."
        },
        p09: {
          title: "Przebudowa Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Systematycznie optymalizuje szybkość ładowania, responsywność i stabilność układu, aby osiągać 95-100 punktów w Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline płynnej typografii i lokalnych podzbiorów fontów WOFF2",
          why: "Konfiguruje ostrą, płynną typografię z lokalnymi plikami WOFF2, metrycznie dopasowanymi fontami zastępczymi i naturalnym rytmem czytania."
        },
        p11: {
          title: "Responsywny pipeline mediów (AVIF/WebP, srcset, plakaty wideo)",
          why: "Eliminuje ciężkie kilkumegabajtowe pliki dzięki nowoczesnemu dostarczaniu AVIF/WebP, responsywnym szerokościom srcset i lekkim plakatom wideo."
        },
        p12: {
          title: "Dieta kodu produkcyjnego i usunięcie zbędnych zależności",
          why: "Usuwa nieużywany CSS, ciężkie zewnętrzne biblioteki i nadmiarowe kontenery DOM, aby frontend był lekki, szybki i łatwy w utrzymaniu."
        },
        p13: {
          title: "Precyzyjne dopracowanie układu mobilnego dla 390px i 320px",
          why: "Gwarantuje, że każda sekcja, tabela, nagłówek i okno modalne działa naturalnie na smartfonach 390px i 320px bez poziomego przycinania."
        },
        p14: {
          title: "Pełna dostępność WCAG 2.2 AA i obsługa klawiatury",
          why: "Utwardza kontrast, nawigację klawiaturą, stany ARIA, zarządzanie fokusem i semantyczne punkty orientacyjne dla bezbłędnej zgodności z WCAG 2.2 AA."
        },
        p15: {
          title: "Skuteczne teksty sprzedażowe i lejek bez tarcia (CRO)",
          why: "Usuwa puste frazesy AI, wyostrza jasność oferty, porządkuje hierarchię CTA i eliminuje zbędne tarcie w formularzach kontaktowych."
        },
        p16: {
          title: "Kompletne stany brzegowe: szkielety ładowania, puste wyniki, błędy i 404",
          why: "Dopieszcza każdy stan praktyczny, w tym szkielety ładowania, puste wyniki wyszukiwania, komunikaty błędów i spójną stronę 404."
        },
        p17: {
          title: "Pełne techniczne SEO, metatagi, Open Graph i mapa strony",
          why: "Konfiguruje czyste indeksowanie, unikalne tytuły i opisy, linki kanoniczne, karty społecznościowe 1200x630, robots.txt i mapy XML."
        },
        p18: {
          title: "Architektura połączonej Schema JSON-LD (@graph) dla encji",
          why: "Buduje jeden czysty, powiązany graf Schema.org JSON-LD łączący markę, stronę, usługi lub produkty i FAQ bez błędów walidacji."
        },
        p19: {
          title: "Architektura GEO i AIO pod cytowania w wyszukiwarkach AI",
          why: "Porządkuje nagłówki, podsumowania Answer-First, semantyczne tabele porównawcze, uprawnienia crawlerów i /llms.txt, by silniki AI dokładnie cytowały markę."
        },
        p20: {
          title: "Czysty system wielojęzyczny (i18n) z natychmiastowym przełączaniem",
          why: "Spina uporządkowany słownik interfejsu z wyborem flag, zapisanym językiem, natychmiastową aktualizacją DOM i brakiem nieprzetłumaczonych resztek."
        },
        p21: {
          title: "Produkcyjne nagłówki bezpieczeństwa i reguły cache (Vercel / Cloudflare)",
          why: "Generuje gotowe do wdrożenia nagłówki bezpieczeństwa HTTP i reguły niezmiennego cache na brzegu sieci dla Vercel, Cloudflare Pages lub Netlify."
        },
        p22: {
          title: "Produkcyjny formularz kontaktowy (walidacja, antyspam, dostarczanie)",
          why: "Łączy statyczny lub full-stackowy formularz z dostępną walidacją, ochroną antyspamową honeypot, bezserwerową wysyłką e-mail i czytelnym potwierdzeniem."
        },
        p23: {
          title: "Bezwzględny audyt przedpremierowy i natychmiastowa seria poprawek",
          why: "Zmusza AI do porzucenia uprzejmości, przejrzenia każdego pliku pod kątem realnych wad produkcyjnych, uszeregowania błędów i naprawy ich w jednym przejściu."
        },
        p24: {
          title: "Wdrożenie na żywo, DNS własnej domeny, analityka i przekazanie klientowi",
          why: "Tworzy pewną procedurę startową obejmującą wdrożenie Git -> Vercel/Cloudflare, DNS/SSL, analitykę dbającą o prywatność i instrukcję dla klienta."
        },
        p25: {
          title: "Architektura produkcyjna Next.js App Router + Tailwind CSS v4",
          why: "Podąża za oficjalną architekturą Next.js 15/16 i Tailwind v4: domyślne RSC, minimalne komponenty klienckie, next/font, next/image, Metadata API i dynamiczne karty next/og."
        },
        p26: {
          title: "Darmowy pakiet GSAP (ScrollTrigger + SplitText + Flip) i choreografia Lenis",
          why: "Układa animacje klasy studyjnej ScrollTrigger, SplitText i Flip zsynchronizowane z Lenis, pilnując gsap.context(), matchMedia() i zasad reduced-motion."
        },
        p27: {
          title: "Hero 3D w Three.js / React Three Fiber (Draco, KTX2 i zero wycieków VRAM)",
          why: "Dostarcza płynny, lekki interaktywny obiekt 3D z kompresją Draco + KTX2, limitem pixel ratio, renderowaniem na żądanie, pełnym dispose() i fallbackiem WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + idempotentne webhooki Stripe i wysyłka Resend",
          why: "Utwardza uwierzytelnianie SaaS, Row Level Security w Postgresie, zweryfikowane idempotentne webhooki rozliczeniowe Stripe oraz uwierzytelnione e-maile transakcyjne."
        },
        p29: {
          title: "Szlif rzemieślniczy standardu Big Tech (C.R.A.P., siatka 8px i przypadki brzegowe)",
          why: "Wdrażają dojrzałe standardy znane z Apple HIG, Stripe i Linear: rygorystyczne odstępy 4/8px, zasady C.R.A.P., warstwowe cienie i testy skrajnych przypadków."
        },
        p30: {
          title: "Testy E2E Playwright, regresja wizualna i pipeline CI/CD GitHub Actions",
          why: "Konfiguruje automatyczne testy end-to-end w Playwright, zrzuty regresji wizualnej dla wielu ekranów i bramkę jakości GitHub Actions przed wdrożeniem."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Tydzień 1 do 2",
          title: "Podstawy Rzemiosła Wizualnego i Projektowania Graficznego",
          summary: "Zanim zaczniesz gonić za sztuczkami programów lub chwilowymi trendami, opanuj pięć ponadczasowych filarów: typografię, hierarchię, systemy siatek, kolor i negatywną przestrzeń. Rządzą one plakatami, identyfikacją marek, aplikacjami i stronami WWW."
        },
        "phase-2": {
          weeks: "Tydzień 3 do 4",
          title: "Rzemiosło UI, Auto Layout, Komponenty i Design Systemy",
          summary: "Przejdź od statycznych obrazków do systematycznego projektowania interfejsów. Opanuj siatkę przestrzenną 8px, tokeny projektowe, stany interaktywne komponentów oraz weryfikację kontrastu WCAG."
        },
        "phase-3": {
          weeks: "Tydzień 5 do 6",
          title: "Psychologia UX, Architektura Informacji i Testy Użyteczności",
          summary: "To oddziela dekoratorów od wysoko cenionych projektantów produktów. Poznaj psychologię decyzji użytkowników, ścieżki bez tarcia, audyty heurystyczne oraz prawdziwe testy użyteczności."
        },
        "phase-4": {
          weeks: "Tydzień 7 do 8",
          title: "Architektura Web, Swoboda w HTML/CSS, Ruch i Wydajność",
          summary: "Nawet jeśli specjalizujesz się w projekcie wizualnym, zrozumienie semantycznego HTML, CSS Box Model, Grid/Flexbox, płynnej typografii clamp() i Core Web Vitals zwielokrotnia Twoje rzemiosło i wartość rynkową."
        },
        "phase-5": {
          weeks: "Tydzień 9 do 10",
          title: "Pełne Opanowanie SEO: Techniczne, On-Page i Off-Page",
          summary: "Zrozum, jak wyszukiwarki skanują, renderują, indeksują i oceniają strony. Przepiękna witryna bez widoczności organicznej jest jak billboard ustawiony na środku pustyni."
        },
        "phase-6": {
          weeks: "Tydzień 11 do 12",
          title: "AIO, GEO, CEO / SXO i Starszy Proces Pracy z Klientem",
          summary: "Połącz wszystkie umiejętności w najbardziej poszukiwaną dziś kompetencję: budowanie stron i systemów treści, które zdobywają pozycje w Google, cytowania w ChatGPT/Perplexity/Gemini oraz zamieniają ruch w przychód."
        },
        "phase-7": {
          weeks: "Tydzień 13 do 14",
          title: "Nowoczesny Projektant Stron AI (Bez Kodu): Od Briefu do Publikacji",
          summary: "Wszystko, czego potrzebujesz, aby samodzielnie dostarczać kompletne strony klasy agencyjnej za pomocą agentów AI bez ręcznego kodowania: specyfikacje DESIGN.md, procesy MCP, Git, Vercel/Cloudflare, DNS, formularze, analityka i przekazanie klientowi."
        }
      }
    },

    tr: {
      /* Navigation & Common */
      skipLink: "İçeriğe geç",
      navAtlas: "Plinta",
      navGodMode: "God-Mode Rehberi",
      navTools: "Araçlar (47)",
      navArticles: "Makaleler",
      navHistory: "Tarih",
      catArtSketch: "Sanat ve Eskiz",
      catArch: "Mimari ve Tarih",
      catBackend: "Backend ve Sistemler",
      catDevops: "Güvenlik, Git ve DevOps",
      catAiEng: "AI Müh ve Kıdemli",
      eli5Tag: "BUNU ŞÖYLE DÜŞÜN:",
      lvlLabel: "SEVİYE:",
      lvlAll: "Tüm Seviyeler",
      lvlNewbie: "Başlangıç",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Görsel Laboratuvarlar",
      navAiPrompts: "AI İstemleri",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Sözlük (660)",
      navRoadmap: "Yol Haritası",
      themeTitle: "Koyu / Açık Temayı Değiştir",
      chooseLangLabel: "Dil Seçin",
      menuLabel: "Menü",

      /* Hero */
      heroBadgeNew: "YENİ",
      heroPill: "30 Adım Adım Prodüksiyon Web Sitesi İstemi ->",
      heroTitle: "AI web tasarımcıları için görsel zanaat atlası",
      heroLead: "Elle kod yazmadan grafik tasarım, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, Supabase/Stripe güvenliği ve SEO/AIO/GEO alanlarında 660 gerçek terime hakim olun.",
      heroCopyPill: "$ 1 Satırlık Prodüksiyon Ana Şartnamesini Kopyala",
      ctaLabs: "9 Görsel Laboratuvarı Aç",
      ctaPrompts: "30 Prodüksiyon İstemi",
      ctaRoadmap: "Adım Adım Plan",
      ctaGlossary: "Sözlüğe Dön (660)",
      copiedShort: "Kopyalandı!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokenlar",
      scTabChecks: "Tarayıcı Öz Kontrolü",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRODÜKSİYONA HAZIR",
      scTokTitle: "Mineral Kağıt + Eş Merkezli Derinlik",
      scTokDesc: "Disiplinli %60 sakin zemin, %30 yükseltilmiş kart yüzeyleri ve %10 parlak kobalt vurgu, sitelere hem Açık hem Koyu temada dengeli bir ağırlık kazandırır.",
      sw60: "%60 Zemin",
      sw30: "%30 Yüzey",
      sw10: "%10",
      scKpiContrast: "Kontrast",
      scKpiRadii: "Köşe Yarıçapları",
      scKpiConcentric: "Eş Merkezli",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Sıfır FOUC",
      scChkTitle: "Yayına Almadan Önce Her Ekranı Doğrulayın",
      scChkDesc: "İyi AI yönlendirmesi 1440px masaüstünde bitmez. 768px tablet, 390px mobil, dokunma hedefi boyutu, odak halkaları ve Geri/İleri gezinmesinde tema sürekliliğini kontrol edin.",
      scChk1Desc: "Tüm bölümlerde 0px yatay taşma",
      scChk2Desc: "Tüm düğmeler ve bağlantılar >= 44x44px",
      scChk3Desc: "Yenilemede veya Geri tuşunda sıfır parlama",
      scVitTitle: "2 Saniyenin Altında Hız ve Sıfır Düzen Kayması",
      scVitDesc: "Kritik WOFF2 alt kümelerini önceden yükleyin, ana LCP medyasına fetchpriority=\"high\" verin, görsellerde width/height kilitleyin ve yalnızca GPU özelliklerini canlandırın.",
      scVitClsNote: "Sıfır Kayma",
      scGeoTitle: "Google'da Sıralanın ve AI Arama Alıntıları Kazanın",
      scGeoDesc: "Açıklayıcı H2 başlıklarının altındaki 40-60 kelimelik Answer-First özetlerini semantik karşılaştırma tabloları, bağlı JSON-LD @graph varlıkları, bot kuralları ve /llms.txt ile birleştirin.",
      scGeoSchema: "Şema",
      scGeoConnected: "Bağlı",
      scGeoBots: "GEO Botları",
      scGeoOpen: "Açık",
      scGeoIndex: "Dizin",
      scGeoAiReady: "AI-Hazır",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Okunabilir Metin Kuralı",
      cheat1Rule: "En az 16px metin, 1.55-1.65 satır yüksekliği, satır başına en fazla 65 karakter.",
      cheat2Label: "WCAG Kontrast Tabanı",
      cheat2Rule: "Normal metin 4.5:1 kontrastı sağlar; büyük başlıklar ve simgeler 3:1 sağlar.",
      cheat3Label: "Fitts Mobil Hedefi",
      cheat3Rule: "Mobilde her dokunma düğmesi, etiket ve gezinme bağlantısı en az 44px yüksekliğindedir.",
      cheat4Label: "GPU Ease-Out Hareket",
      cheat4Rule: "Yalnızca transform ve opacity değerlerini ease-out ile canlandırın; düzen kaymasını yasaklayın.",
      cheat5Label: "Prodüksiyon Hız Çıtası",
      cheat5Rule: "Hero hızlı yüklenir (LCP), kayma sıfırdır (CLS 0), tıklama anlıktır (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Sıradan AI çıktısı ile prodüksiyon zanaatı arasındaki farkı görün",
      storiesSub: "Disiplinli mühendisliğin görselliği, hızı ve dönüşümü nasıl dönüştürdüğünü incelemek için her karttaki etkileşimli anahtarlara tıklayın.",
      story1Title: "Gizli görsel ve tema hatalarını kullanıcılardan önce yakalayın",
      story1Desc: "Ham AI üretimleri sayfa geçişlerinde beyaz parlamalar, ince 390px taşmaları, geç yüklenen ana görseller ve zayıf kontrast bırakabilir. 1. Tur hataları ile Prodüksiyon Düzeltmesi arasında geçiş yapın.",
      storyAuditHead: "Tarayıcı ve Tema Kontrolleri",
      storyAuditBtnFix: "Prodüksiyon Düzeltmesini Çalıştır ->",
      storyAuditBtnRaw: "1. Tur Sorunlarını Göster",
      storyAuditR1: "1. Tur (Ham AI Çıktısı)",
      storyAuditR2: "2. Tur (Düzeltildi)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Hız ve görsel hiyerarşi gerçek dönüşümleri katlar",
      story2Desc: "Largest Contentful Paint süresinden kazanılan her saniye ve giderilen her düzen sıçraması mobilde elde tutmayı artırır. Ağır bir şablonu yalın bir prodüksiyon yapısıyla karşılaştırın.",
      storyPerfBtnUnopt: "Optimize Edilmemiş Şablonla Karşılaştır",
      storyPerfBtnOpt: "Prodüksiyon Optimizasyonunu Uygula ->",
      storyPerfHead: "Prodüksiyon Telemetrisi",
      storyPerfSub: "7 Günlük Mobil Saha Verisi",
      kpiLcpSpeed: "LCP Hızı",
      kpiClsShift: "CLS Kayması",
      kpiConversion: "Dönüşüm",
      dayMon: "Pzt", dayTue: "Sal", dayWed: "Çar", dayThu: "Per", dayFri: "Cum", daySat: "Cmt", daySun: "Paz",

      /* Prompt Fork Comparison */
      promptsTitle: "Aynı AI modeli. Tamamen farklı bir ürün.",
      promptsSub: "Keskin zanaat terminolojisi ve net adım adım talimatlar, daha ilk üretimde amatör şablonları ortadan kaldırır.",
      forkSharedLabel: "ORTAK HEDEF",
      forkSharedGoal: "Masaüstünde ve 390px mobilde ayırt edici görünen, kusursuz koyu moda sahip, hem Google hem de AI aramalarda sıralanan hızlı ve yüksek dönüşümlü bir SaaS veya stüdyo sitesi kurmak.",
      forkBadPill: "Belirsiz 1 Satırlık İstem",
      forkBadQuote: "\"Animasyonlu, koyu modlu ve SEO'lu havalı modern bir web sitesi yap.\"",
      forkBad1: "Ortalanmış sıradan metinlerin arkasında varsayılan mor-çivit gradyanı",
      forkBad2: "İçi boş moda sözcüklerle dolu 3 eşit simge kutusu",
      forkBad3: "Koyu modda sayfalar arasında gezinirken beyaz ekran parlaması",
      forkBad4: "390px mobilde yatay taşma + optimize edilmemiş 4MB görseller",
      forkBad5: "Eksik JSON-LD Şeması, OG kartları ve CSP başlıkları",
      forkWinPill: "Adım Adım Prodüksiyon İstemi",
      forkWinQuote: "\"Adım 1: 60-30-10 tokenlar + zero-FOUC head betiği. Adım 2: Atmosferik Hero + clamp(). Adım 3: 390px ve 44px dokunma hedefleri. Adım 4: LCP < 1.8s, WCAG AA, JSON-LD @graph ve CSP başlıkları.\"",
      forkWin1: "Galeri kalitesinde mineral veya obsidyen yüzey hiyerarşisi",
      forkWin2: "Eş merkezli çerçeveleme, ince film greni ve dokunsal 60fps tepki",
      forkWin3: "Zero-FOUC tema + Geri/İleri önbellek tutarlılığı",
      forkWin4: "1.1s LCP, 0.00 CLS, doğrulanmış WCAG 2.2 AA kontrastı",
      forkWin5: "Eksiksiz SEO/AIO/GEO + Vercel/Cloudflare güvenlik başlıkları",

      /* Disciplines */
      catAll: "Tümü (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Grafik Tasarım",
      catWeb: "Web ve Hareket",
      catUiux: "UI / UX ve CRO",
      catSeo: "Teknik SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Prodüksiyon ve Güvenlik",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografi, kerning, CMYK/RGB/Pantone, baskı taşma payı, vektör vs. raster, film greni ve optik çerçeveleme.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, kaydırma odaklı animasyonlar, View Transitions ve Zero-FOUC.",
      descUiux: "Gestalt psikolojisi, Fitts ve Hick yasaları, WCAG 2.2 AA, Optimistic UI, iskelet yükleyiciler ve yüksek dönüşümlü formlar.",
      descSeo: "Tarama/Dizin hijyeni, arama niyeti, konu kümeleri, bağlı Schema JSON-LD @graph ve Core Web Vitals.",
      descAiSearch: "AI Overviews, ChatGPT ve Perplexity alıntıları, OAI-SearchBot erişimi, varlık tutarlılığı, llms.txt ve SXO.",
      descAiWork: "CSP ve HSTS güvenlik başlıkları, Brotli/Edge CDN önbellekleme, Vercel/Cloudflare DNS, GDPR uyumlu analitik ve teslim.",

      /* 9 Visual Labs */
      labsTitle: "9 Etkileşimli Görsel Laboratuvar",
      labsSub: "Her diyagram web ve baskı standartlarına matematiksel olarak birebir sadıktır. Zanaatı canlı deneyimlemek için sürgüleri kaydırın ve ön ayarları değiştirin.",
      tab1: "Tipografi ve Baskı",
      tab2: "Box Model ve Izgara",
      tab3: "60-30-10 ve WCAG",
      tab4: "Gestalt ve Tokenlar",
      tab5: "Arama ve CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Hareket Eğrileri",
      tab8: "Hiyerarşi ve CRO",
      tab9: "OKLCH Üretici",
      lab1SampleHead: "Tipografi Zanaatı ve Ritim",
      lab1SampleBody: "İdeal gövde satır uzunluğu (Measure), 1.55 ile 1.65 satır yüksekliğiyle 55 ila 75 karakter (ch) arasında kalır. Büyük vitrin başlıkları -0.02em ile -0.04em harf aralığıyla derli toplu görünür.",
      lab1Size: "Başlık Boyutu",
      lab1Tracking: "Harf Aralığı (letter-spacing)",
      lab1Leading: "Satır Yüksekliği (line-height)",
      lab1Measure: "Satır Genişliği (Measure)",
      lab1Print1: "Logoları ve metni yeşil güvenli alanın içinde tutun.",
      lab1Print2: "Arka planları dış 3mm taşma payına (bleed) kadar uzatın.",
      lab2Sizing: "box-sizing (tam geometriyi karşılaştır)",
      lab2Width: "Tanımlanan genişlik",
      lab2Padding: "İç Boşluk (Padding)",
      lab2Border: "Kenarlık (Border)",
      lab2Margin: "Dış Boşluk (Margin)",
      lab3PreviewTitle: "60-30-10 Dengesi ve Canlı WCAG Kontrastı",
      lab3PreviewDesc: "Gövde metni (16px) >= 4.5:1 kontrast gerektirir (WCAG AA). Vurgu rengini yalnızca birincil CTA'lara ayırın.",
      lab3Cta: "%10 Vurgu CTA",
      lab3Ratio: "KONTRAST ORANI",
      lab3Presets: "60-30-10 Palet Ön Ayarları",
      lab3Preset1: "Mineral Kobalt",
      lab3Preset2: "Koyu Obsidyen",
      lab3Preset3: "Botanik",
      lab3Preset4: "Sinyal Mercan",
      lab3Ink: "Metin / Mürekkep HEX",
      lab3Bg: "Arka Plan HEX",
      lab4Prox: "Yakınlık",
      lab4ProxD: "Her şeyi ağır kutulara hapsetmeden yalnızca boşluk kullanımı öğeleri temiz biçimde gruplar.",
      lab4Sim: "Benzerlik",
      lab4SimD: "Eşleşen renk ve biçim, ortak işlevi veya durumu anında belli eder.",
      lab4Clos: "Tamamlama (Kanizsa)",
      lab4ClosD: "Beyin, kesintisiz bir dış çizgi çizilmemiş olsa bile bütün bir şekil algılar.",
      lab4Cont: "Süreklilik",
      lab4ContD: "Gözler, yerleşimler ve grafikler boyunca akıcı görsel akış çizgilerini doğal olarak izler.",
      lab4Fig: "Şekil / Zemin",
      lab4FigD: "Güçlü ton ayrımı, pencereleri ve birincil kartları net biçimde öne çıkarır.",
      lab4Com: "Ortak Bölge",
      lab4ComD: "Hafif bir arka plan tonu, öğeleri kalın kenarlıklardan daha hızlı gruplar.",
      lab4Tokens: "3 Katmanlı Design Token Kaskadı",
      lab4Fitts: "Fitts Yasası (Dokunma Hedefi)",
      lab5Info: "Bilgi Amaçlı Sorgu",
      lab5Comm: "Ticari Karşılaştırma",
      lab5Trans: "Yerel / Hemen Satın Al",
      lab5SeoH: "Organik Sıralama",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM Alıntıları",
      lab5CeoH: "UX ve Dönüşüm",
      lab5CwvTitle: "Core Web Vitals (Kesin Eşikler)",
      lab5Lcp: "LCP (Yükleme)",
      lab5Inp: "INP (Tepkisellik)",
      lab5Cls: "CLS (Görsel Kararlılık)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Tek eksenli çubuklar ve düğme satırları için Flexbox; 2D Bento yerleşimleri ve sayfa mimarisi için CSS Grid kullanın.",
      lab6Between: "Flex: Aralıklı",
      lab6Wrap: "Flex: Alt Satıra Geç",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Sütun",
      lab6Gap: "Kapsayıcı Boşluğu (Gap)",
      lab7Linear: "Doğrusal (Robotik: UI için kaçının)",
      lab7EaseIn: "Ease-In (Tıklamada ağır hissedilir)",
      lab7EaseOut: "Ease-Out (Keskin UI standardı)",
      lab7Spring: "Dokunsal Yay Aşımı",
      lab7Title: "Ease-Out'un Neden Her UI'da Kazandığını Hissedin",
      lab7Desc: "4 diskin tamamı aynı milisaniyede varışa ulaşır, ancak Ease-Out 1. karede tepki verdiği için anlık hissettirir.",
      lab7Dur: "Geçiş Süresi",
      lab7Btn: "Yarışı Başlat (Eğrileri Karşılaştır)",
      lab8BeforeBtn: "Önce: Eşit Ağırlıklı Karmaşa",
      lab8AfterBtn: "Sonra: Von Restorff Hiyerarşisi",
      lab8Sub: "Aynı metin ve fiyatlandırma: yalnızca görsel hiyerarşi değişir.",
      lab8Rec: "Önerilen",
      lab8NoteBefore: "ÖNCE: Eşit ağırlıklar, yarışan kenarlıklar, sıfır odak noktası: ziyaretçiler tereddüt eder (Hick Yasası) ve çıkar.",
      lab8NoteAfter: "SONRA: Net ölçek kontrastı, Von Restorff odak kademesi, 60-30-10 vurgu disiplini ve taranabilir sonuçlar.",
      lab9Title: "OKLCH Açık ve Koyu Token Üreticisi",
      lab9Desc: "Algısal olarak dengelenmiş Açık kağıt, Koyu obsidyen ve canlı vurgu CSS tokenlarını anında üretmek için tek bir Hue açısını kaydırın.",
      lab9Hue: "Marka Hue Açısı (0-360°)",
      lab9Chroma: "Vurgu Doygunluğu (Chroma)",
      lab9Copy: "Açık ve Koyu CSS Tokenlarını Kopyala",
      lab9Copied: "CSS Tokenları Kopyalandı!",

      /* Launch Gate */
      gateTitle: "Etkileşimli Prodüksiyon Launch Gate",
      gateSub: "Sitenizin halihazırda geçtiği her mühendislik kapısını işaretleyin. Ardından YALNIZCA kalan eksiklerinizi düzelten otomatik adım adım AI istemini kopyalayın.",
      gateScoreLabel: "YAYIN PUANI",
      gateCopyFix: "İşaretlenmemiş Kapılar İçin AI Düzeltme İstemi Kopyala",
      gateReset: "Listeyi Sıfırla",
      gateReadyAll: "16/16 Yayına Hazır!",
      gateCopiedPrefix: "Düzeltme İstemi Kopyalandı!",
      gateRemainingTpl: "{done}/{total} Geçti · {left} kaldı",
      gateTrackVisual: "Görsel ve Tema",
      gateTrackSpeed: "Hız ve Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Güvenlik ve Yayın",

      /* Prompts Studio */
      bpTitle: "30 Prodüksiyona Hazır Web Sitesi İstemi",
      bpSub: "Etkileyici siteler, Next.js + Tailwind v4, ücretsiz GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO ve güvenlik başlıkları için tasarlanmış net 5 adımlı istemler.",
      bpViewAll: "Prompt Studio'yu Aç (Tümü 30 + Canlı Özelleştirici)",
      promptsPageTitle: "30 Prodüksiyon Web Sitesi AI İstemi",
      promptsPageLead: "Aşağıya proje bilgilerinizi bir kez girin, tüm 30 adım adım plan canlı güncellensin. Etkileyici yapılar, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO ve Playwright CI kapsanır.",
      promptsSearchPh: "Adımlarda ara: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Ad",
      varNicheLabel: "[NICHE] Sektör",
      varAudienceLabel: "[AUDIENCE] Hedef Kitle",
      varMoodLabel: "[MOOD] Görsel Ton",
      varProjectPh: "örn. Atelier Solis",
      varNichePh: "örn. butik mimarlık stüdyosu",
      varAudiencePh: "örn. ev sahipleri ve kurucular",
      varMoodPh: "örn. mimari mineral kağıt + kobalt",
      pCatAll: "Tümü (30)",
      pCatBuild: "01. Etkileyici Kurulum",
      pCatCraft: "02. Etkileşim ve Hareket",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Hız ve Vitals",
      pCatUx: "05. Mobil ve WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Prodüksiyon ve Yayın",
      promptLangNote: "İngilizce İstem (AI İçin Optimize Edilmiş)",
      copyBtn: "İstemi Kopyala",
      copiedBtn: "Kopyalandı!",
      emptyPrompts: "Şununla eşleşen istem şablonu bulunamadı:",

      /* Gallery */
      gal1Title: "Grafik Zanaat ve Renk Sistemleri",
      gal1Sub: "CMYK, Pantone, Taşma Payı, Optik Hiyerarşi",
      gal2Title: "UI Sistemleri ve Etkileşimli Zanaat",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Boşluk, Izgaralar ve Hız",
      gal3Sub: "Subgrid, 60fps Hareket, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Modern Arama Matrisi: SEO, AIO, GEO, CEO ve SXO",
      matrixSub: "Arama ve dönüşüm disiplinleri arasındaki kesin farklar ve prodüksiyon sitelerde neleri optimize ettiğiniz.",
      thAcronym: "Kısaltma",
      thFullName: "Tam Adı",
      thSurface: "Yüzey",
      thOptimize: "Neyi Optimize Edersiniz",
      thKpi: "Temel KPI",
      mxSeoOpt: "Tarama/Dizin hijyeni, Core Web Vitals, sayfa içi hiyerarşi, Schema JSON-LD, konu kümeleri ve geri bağlantılar.",
      mxSeoKpi: "Sıralamalar, Tıklamalar, TO",
      mxAioOpt: "H2 başlıklarının hemen altında 40-60 kelimelik Answer-First özetleri, temiz HTML listeleri ve E-E-A-T kanıtları.",
      mxAioKpi: "AI Overview Alıntıları",
      mxGeoOpt: "Doğrulanabilir metrikler, HTML karşılaştırma tabloları, Entity Schema (sameAs), AI arama botları ve /llms.txt.",
      mxGeoKpi: "LLM Alıntı Payı",
      mxCeoOpt: "Hem SEO'yu hem GEO'yu besleyen sistematik uzman yayıncılık (Pillar + Cluster + etkileşimli araçlar).",
      mxCeoKpi: "Konusal Otorite",
      mxSxoOpt: "1.8s altı yükleme hızı, net mobil arayüz, sürtünmesiz formlar ve belirgin görsel hiyerarşi.",
      mxSxoKpi: "Dönüşüm Oranı (%)",

      /* Encyclopedia */
      glossaryTitle: "Eksiksiz Ansiklopedi: 660 Zanaat ve Teknoloji Terimi",
      glossarySub: "Grafik tasarım, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech tasarım sistemleri, Supabase RLS, Stripe ve SEO/AIO/GEO genelinde 660 gerçek kavramı arayın.",
      searchPlaceholder: "660 terim ara: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ÖĞRENİLDİ",
      loadMore: "Daha Fazla Terim Yükle",
      showAll: "Tüm 660 Terimi Göster",
      practiceTag: "PRATİKTE / AI:",
      emptyTerms: "Şunun için eşleşen terim bulunamadı:",

      /* FAQs */
      faqTitle: "Sıkça sorulan sorular",
      faq1Q: "Plinta'ı kullanmak için kod yazmam gerekir mi?",
      faq1A: "Hayır. Her terim, görsel laboratuvar ve 5 adımlı istem; elle kod yazmadan prodüksiyon web siteleri çıkarmak için AI araçlarını (Antigravity, Claude, Cursor, Lovable, Bolt) yöneten modern tasarımcılar için yazılmıştır.",
      faq2Q: "Plinta %100 ücretsiz ve açık kaynaklı mı?",
      faq2A: "Evet. Ödeme duvarı, giriş zorunluluğu veya API anahtarı olmadan MIT Lisansı ile yayınlanmıştır. Pahalı tasarım kurslarında öğretilen her şey burada açıkça belgelenmiştir.",
      faq3Q: "AI istemleri neden İngilizce kalıyor?",
      faq3A: "Arayüzü 14 dilden herhangi birinde kullansanız bile istem şablonlarını kesin teknik İngilizcede tutmak, AI kodlama modellerinin CSS, WCAG, SEO ve güvenlik şartnamelerini en yüksek doğrulukla uygulamasını sağlar.",
      faq4Q: "Prompt Studio özelleştiricisini nasıl kullanırım?",
      faq4A: "AI İstemleri sayfasını açın; Proje Adı, Sektör, Hedef Kitle ve Görsel Ton alanlarını bir kez doldurun; 30 prodüksiyon planının tamamı tek tıkla kopyalamak üzere canlı güncellensin.",
      faq5Q: "Launch Gate ilerlememi kaydediyor mu?",
      faq5A: "Evet. Kontrol listeniz, öğrendiğiniz terimler, yol haritası görevleriniz, tema seçiminiz ve diliniz hiçbir hesap takibi olmadan localStorage üzerinden tarayıcınızda yerel olarak saklanır.",
      faq6Q: "Bu istemleri React, Next.js veya düz HTML ile kullanabilir miyim?",
      faq6A: "Evet. Her adım; tokenlar, eş merkezli yerleşim, Core Web Vitals, erişilebilirlik, bağlı Schema ve HTTP güvenlik başlıkları gibi evrensel web mühendisliği zanaatına odaklanır.",

      /* Resources & Footer */
      resourcesTitle: "36 Resmi Dokümantasyon, Tasarım Sistemi ve Açık Standart",
      resourcesSub: "Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare ve W3C birincil kaynakları.",
      supportTitle: "Daha iyi siteleri ücretsiz kurun ve yayınlayın",
      supportDesc: "Modern AI web tasarımcıları için açık kaynaklı görsel zanaat eğitimi. 30 prodüksiyon istemini keşfedin, 7 aşamalı yol haritanızı izleyin veya GitHub'da yıldız verin.",
      btnGithubRepo: "GitHub Deposu",
      footerResources: "Kaynaklar",
      footerProject: "Proje",
      footerFaq: "Sıkça Sorulan Sorular",
      footerTag: "Modern AI Web Tasarımcıları İçin 14 Dilli Açık Görsel Başvuru Kaynağı",
      footerLegal: "MIT Lisansı · Sıfır Takip · Sıfır Ödeme Duvarı",

      /* Roadmap & 404 */
      roadmapTitle: "Adım Adım 7 Aşamalı Ustalık Müfredatı",
      roadmapLead: "Modern AI destekli tasarımcıların elle kodlama yapmadan eksiksiz prodüksiyon projeleri teslim etmesi için tasarlanmış kesin öğrenme sırasını izleyin.",
      progressPlan: "MÜFREDAT İLERLEMESİ",
      errTitle: "HTTP 404: Sayfa Izgara Dışında",
      errDesc: "Bu URL mevcut değil. Temiz bir prodüksiyon mimarisi anında tema uyumu ve siteye geri dönen net yollarla gerçek bir 404 durumu döndürür.",
      errBack: "Plinta'a Dön",

      nonBgNotice: "Arayüz, görsel laboratuvarlar, Launch Gate, SSS, istem başlıkları/açıklamaları ve yol haritası özeti Türkçeye çevrilmiştir. Teknik istem şablonları ve 660 terimin ayrıntılı tanımları, AI araçlarıyla en yüksek doğruluk için standart uluslararası İngilizce olarak kalır.",

      auditBefore: [
        { k: "theme-fouc", d: "Koyu modda sayfa değiştirirken beyaz parlama", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "390px genişlikte yatay kaydırma çubuğu (+28px)", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero görseli loading='lazy' kullanıyor (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Soluk altyazı kontrastı 3.2:1 (4.5:1 gerekir)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "CSP veya HSTS güvenlik başlığı yapılandırması yok", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Head başlangıç betiği + bfcache eşitlemesi etkin", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "1440 / 768 / 390 / 320px boyunca sıfır taşma", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tüm metinler ve koyu yüzeyler >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options ve nosniff hazır", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "<head> içinde Zero-FOUC Koyu/Açık başlangıç betiği + bfcache pageshow eşitlemesi",
        g2: "Disiplinli 60-30-10 renk tokenları ve eş merkezli köşe yarıçapları",
        g3: "390px ve 320px'te sıfır yatay taşma + 44px dokunma hedefleri",
        g4: "WCAG 2.2 AA kontrastı (>= 4.5:1) ve görünür :focus-visible halkaları",
        g5: "Hero LCP görselinde fetchpriority='high' var (asla lazy-load değil)",
        g6: "Tüm görsellerde açık width/height + metrik eşleşmeli font yedekleri (CLS 0)",
        g7: "Yalnızca GPU geçişleri (transform/opacity) + prefers-reduced-motion",
        g8: "Kendi sunucumuzdan alt kümeli WOFF2 fontlar + ertelenmiş (defer) JS betikleri",
        g9: "Benzersiz <title>, <meta description>, canonical ve 1200x630 Open Graph",
        g10: "Bağlı JSON-LD @graph şeması (Organization + WebSite + FAQ)",
        g11: "H2 altında 40-60 kelimelik Answer-First özetleri + semantik HTML karşılaştırma tabloları",
        g12: "robots.txt (AI arama botları ayarlı), sitemap.xml ve /llms.txt",
        g13: "HTTP Güvenlik Başlıkları (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Markalı 404 sayfası + honeypot spam korumalı test edilmiş iletişim formu",
        g15: "Açığa çıkmış API anahtarı/.env dosyası yok ve temiz .gitignore",
        g16: "HTTPS SSL doğrulandı, gizlilik odaklı analitik ve Search Console gönderildi"
      },

      prompts: {
        p01: {
          title: "Adım Adım Amiral Gemisi Web Sitesi Kurulumu (Ödül Kalitesinde)",
          why: "Herhangi bir AI kodlama ajanını boş bir klasörden sıfır sıradan şablon karmaşasıyla tutarlı, galeri kalitesinde bir web sitesine götüren net 5 adımlı plan."
        },
        p02: {
          title: "Çerçeveli Canlı Önizlemeli Atmosferik Hero Bölümü",
          why: "İnce dokulu ufuk gradyanı, dengeli anıtsal tipografi, yüzen cam gezinme çubuğu ve etkileşimli bir önizleme çerçevesini birleştiren unutulmaz bir ilk ekran tasarlar."
        },
        p03: {
          title: "Sıfır Hatalı Açık ve Koyu Tema Mimarisi (Sayfa Geçişinde Parlama Yok)",
          why: "Çok sayfalı gezinmede, tarayıcı Geri/İleri önbelleğinde (bfcache) ve uyumsuz SVG diyagramlarında tema titremesini kalıcı olarak ortadan kaldırır."
        },
        p04: {
          title: "Atmosferik Parıltılı İmza Niteliğinde Anıtsal Alt Bilgi (Footer)",
          why: "Sitenin alt kısmını net gezinme, dönüşüm çağrısı ve tam genişlikte marka yazı logosuyla ikonik bir editoryal kapanış bandına dönüştürür."
        },
        p05: {
          title: "Etkileşimli Görsellerle Dönüşümlü Kart-İçinde-Kart Hikaye Bölümleri",
          why: "Sıkıcı metin bloklarını, etkileşimli mini arayüzler, canlı anahtarlar ve eş merkezli donanım düzeyinde çerçeveleme barındıran 50/50 bölünmüş kartlarla değiştirir."
        },
        p06: {
          title: "Dokunsal 60fps Mikro Etkileşimler ve GPU Kaydırma Koreografisi",
          why: "Azaltılmış hareket güvenliğini tam koruyarak düğmelere, sekmelere, açılır pencerelere ve kaydırma açılışlarına GPU katmanlarında donanım benzeri tepki katar."
        },
        p07: {
          title: "Etkileşimli Önce ve Sonra Kanıt Karşılaştırma Modülü",
          why: "Tek bir istemden veya sorundan Amatör vs. Cilalanmış çıktıya dallanan, alıcıları anında ikna eden kristal netliğinde bir görsel karşılaştırma bloğu oluşturur."
        },
        p08: {
          title: "Kayıt Gerektirmeyen Etkileşimli Canlı Deneme Alanı / Mikro Araç",
          why: "Etkileşimi ve geri bağlantıları önemli ölçüde artıran, anında geri bildirim veren (hesaplayıcı, yapılandırıcı veya canlı görselleştirici) bir bileşen kurar."
        },
        p09: {
          title: "Core Web Vitals Revizyonu: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "95-100 Lighthouse Mobil puanlarına ulaşmak için yükleme hızını, etkileşimi ve düzen kararlılığını sistematik olarak optimize eder."
        },
        p10: {
          title: "Kendi Sunucumuzdan Alt Kümeli Tipografi ve Akışkan Ölçek Hattı",
          why: "Yerel alt kümeli WOFF2 fontlar, metrik eşleşmeli yedek fontlar ve zahmetsiz okuma ritmiyle keskin, akışkan tipografi yapılandırır."
        },
        p11: {
          title: "Duyarlı Medya Hattı (AVIF/WebP, srcset, Video Posterleri)",
          why: "Modern AVIF/WebP sunumu, duyarlı srcset genişlikleri ve hafif video posterleriyle çok megabaytlık aşırı medya yükünü ortadan kaldırır."
        },
        p12: {
          title: "Prodüksiyon Kod Diyeti ve Bağımlılık Temizliği",
          why: "Önyüzü yalın, hızlı ve bakımı kolay hale getirmek için kullanılmayan CSS'i, şişkin üçüncü taraf paketleri ve gereksiz DOM sarmalayıcılarını temizler."
        },
        p13: {
          title: "390px ve 320px Mobil Hassas Yerleşim Revizyonu",
          why: "Her bölümün, tablonun, üst bilginin ve pencerenin 390px ve 320px akıllı telefonlarda sıfır yatay kırpılmayla yerel gibi hissettirmesini sağlar."
        },
        p14: {
          title: "Eksiksiz WCAG 2.2 AA Erişilebilirlik ve Klavye Cilası",
          why: "WCAG 2.2 AA'yı sorunsuz geçmek için kontrastı, klavye gezinmesini, ARIA durumlarını, odak yönetimini ve semantik işaretleri güçlendirir."
        },
        p15: {
          title: "Yüksek Dönüşümlü Metin ve Sürtünmesiz Huni İyileştirmesi (CRO)",
          why: "Belirsiz AI klişelerini temizler, değer netliğini keskinleştirir, CTA hiyerarşisini optimize eder ve iletişim/kayıt formlarındaki sürtünmeyi kaldırır."
        },
        p16: {
          title: "Eksiksiz Uç Durumlar: Yükleme İskeletleri, Boş, Hata ve 404",
          why: "Ürünün asla yarım kalmış hissettirmemesi için yükleme iskeletleri, boş arama durumları, form hataları ve markalı bir 404 rotası dahil her uç durumu cilalar."
        },
        p17: {
          title: "Eksiksiz Teknik SEO, Meta Etiketleri, Open Graph ve Site Haritası Kurulumu",
          why: "Temiz teknik taranabilirlik, benzersiz başlık/açıklamalar, canonical bağlantılar, 1200x630 sosyal kartlar, robots.txt ve XML site haritalarını kurar."
        },
        p18: {
          title: "Bağlı Varlık JSON-LD Şeması (@graph) Mimarisi",
          why: "Marka varlığınızı, web sitenizi, hizmet/ürünlerinizi ve SSS'lerinizi sıfır doğrulama hatasıyla birbirine bağlayan temiz bir Schema.org JSON-LD @graph oluşturur."
        },
        p19: {
          title: "AI Arama Alıntıları İçin GEO ve AIO Mimarisi",
          why: "AI arama motorlarının markanızı doğru alıntılaması için başlıkları, Answer-First özetlerini, semantik tabloları, tarayıcı izinlerini ve /llms.txt dosyasını yapılandırır."
        },
        p20: {
          title: "Anında Geçişli Temiz Çok Dilli (i18n) Sistem",
          why: "Bayrak seçicili, kalıcı yerel ayarlı, anlık DOM güncellemeli ve sıfır yarım çevrilmiş kalıntıya sahip düzenli bir çok dilli arayüz sözlüğü kurar."
        },
        p21: {
          title: "Prodüksiyon Güvenlik Başlıkları ve Önbellekleme Ayarı (Vercel / Cloudflare)",
          why: "Vercel, Cloudflare Pages veya Netlify için kullanıma hazır prodüksiyon HTTP güvenlik başlıkları ve değişmez uç önbellek kuralları üretir."
        },
        p22: {
          title: "Prodüksiyon İletişim ve Talep Formu (Doğrulama, Spam Koruması, Teslimat)",
          why: "Statik veya tam yığın bir iletişim formunu erişilebilir doğrulama, honeypot spam savunması, sunucusuz e-posta teslimatı ve net kullanıcı bildirimiyle bağlar."
        },
        p23: {
          title: "Acımasız Yayın Öncesi Prodüksiyon Denetimi ve Anında Hata Düzeltme Turu",
          why: "AI'yı kibar övgüleri bırakmaya, her dosyayı gerçek prodüksiyon hataları için incelemeye, en kritik hataları sıralamaya ve tek temiz turda hepsini düzeltmeye zorlar."
        },
        p24: {
          title: "Canlı Yayın, Özel Alan Adı DNS, Analitik ve Müşteri Teslimi",
          why: "Git -> Vercel/Cloudflare dağıtımı, DNS/SSL kurulumu, gizlilik odaklı analitik ve müşteri teslim dokümantasyonunu kapsayan sağlam bir canlıya geçiş rehberi oluşturur."
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 Prodüksiyon Mimarisi",
          why: "Resmi Next.js 15/16 ve Tailwind v4 mimarisini izler: varsayılan RSC, minimal istemci yaprakları, next/font, next/image, Metadata API ve dinamik next/og kartları."
        },
        p26: {
          title: "Ücretsiz GSAP Paketi (ScrollTrigger + SplitText + Flip) ve Lenis Koreografisi",
          why: "gsap.context(), matchMedia() ve azaltılmış hareket güvenliğini uygularken Lenis ile eşzamanlı ajans kalitesinde ScrollTrigger, SplitText ve Flip animasyonlarını yönetir."
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 ve Sıfır VRAM Sızıntısı)",
          why: "Draco + KTX2 sıkıştırma, sınırlı piksel oranı, isteğe bağlı işleme, tam GPU temizliği ve anında WebP yedeğiyle akıcı, hafif bir etkileşimli 3D Hero sunar."
        },
        p28: {
          title: "Supabase Postgres RLS + İdempotent Stripe Webhook'ları ve Resend Hattı",
          why: "Tam yığın SaaS kimlik doğrulamasını, Postgres Satır Düzeyi Güvenliğini, doğrulanmış idempotent Stripe fatura webhook'larını ve kimlik doğrulamalı işlem e-postalarını sağlamlaştırır."
        },
        p29: {
          title: "Big-Tech ve Kıdemli Topluluk Zanaat Cilası (C.R.A.P., 8px Izgara ve Uç Durumlar)",
          why: "Apple HIG, Stripe, Linear ve önde gelen önyüz topluluklarının kıdemli standartlarını uygular: sıkı 4/8px boşluklar, C.R.A.P., çok katmanlı gölgeler ve uç durum testleri."
        },
        p30: {
          title: "Playwright E2E, Görsel Regresyon ve GitHub Actions CI/CD Hattı",
          why: "Prodüksiyon dağıtımlarından önce otomatik Playwright uçtan uca testleri, çoklu ekran görsel regresyon anlık görüntüleri ve bir GitHub Actions kalite kapısı kurar."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "1. - 2. Hafta",
          title: "Görsel Zanaat ve Grafik Tasarım Temelleri",
          summary: "Yazılım numaralarının veya görsel trendlerin peşinden koşmadan önce beş kalıcı sütunda ustalaşın: tipografi, hiyerarşi, ızgara sistemleri, renk ve negatif boşluk. Bunlar afişlere, marka kimliklerine, mobil uygulamalara ve web sitelerine aynı şekilde yön verir."
        },
        "phase-2": {
          weeks: "3. - 4. Hafta",
          title: "UI Zanaatı, Auto Layout, Bileşenler ve Tasarım Sistemleri",
          summary: "Statik resimlerden sistematik arayüz mühendisliğine geçin. 8px uzamsal ızgara, tasarım tokenları, etkileşimli bileşen durumları ve WCAG kontrast doğrulamasında ustalaşın."
        },
        "phase-3": {
          weeks: "5. - 6. Hafta",
          title: "UX Psikolojisi, Bilgi Mimarisi ve Kullanılabilirlik Testi",
          summary: "Görsel dekoratörleri yüksek değerli ürün tasarımcılarından ayıran şey budur. İnsan karar psikolojisini, sürtünmesiz akışları, sezgisel denetimleri ve gerçek kullanılabilirlik testlerini öğrenin."
        },
        "phase-4": {
          weeks: "7. - 8. Hafta",
          title: "Web Mimarisi, HTML/CSS Akıcılığı, Hareket ve Performans",
          summary: "Yalnızca tasarım alanında uzmanlaşsanız bile semantik HTML, CSS Box Model, Grid/Flexbox, akışkan clamp() tipografi ve Core Web Vitals hakimiyeti zanaatınızı ve piyasa değerinizi katlar."
        },
        "phase-5": {
          weeks: "9. - 10. Hafta",
          title: "Eksiksiz SEO Ustalığı: Teknik, Sayfa İçi ve Sayfa Dışı",
          summary: "Arama motorlarının sayfaları nasıl taradığını, işlediğini, dizine eklediğini ve sıraladığını kavrayın. Organik görünürlüğü olmayan muhteşem bir site çöldeki bir reklam panosudur."
        },
        "phase-6": {
          weeks: "11. - 12. Hafta",
          title: "AIO, GEO, CEO / SXO ve Kıdemli Müşteri Süreci",
          summary: "Tüm becerileri bugünün en yüksek kaldıraçlı yetkinliğinde birleştirin: Google'da sıralanan, ChatGPT/Perplexity/Gemini'de alıntılar kazanan ve ziyaretçileri gelire dönüştüren web siteleri ve içerik motorları kurun."
        },
        "phase-7": {
          weeks: "13. - 14. Hafta",
          title: "Modern AI Web Tasarımcısı (Kodsuz): Özetten Canlı Müşteri Yayınına",
          summary: "Elle kod yazmadan AI ajanlarıyla tek başınıza ajans kalitesinde eksiksiz siteler teslim etmek için gereken her şey: DESIGN.md şartnameleri, MCP iş akışları, Git geri dönüşleri, Vercel/Cloudflare yayını, DNS, formlar, GDPR analitiği ve müşteri teslimi."
        }
      }
    }
  });
})();

;
/* --- js/i18n-locales-c.js --- */
/* ==========================================================================
   CRAFT ATLAS — I18N LOCALES PACK C (EL, RO, UK, JA)
   Native translations for Greek, Romanian, Ukrainian, and Japanese.
   ========================================================================== */

(function () {
  window.CRAFT_I18N = window.CRAFT_I18N || {};
  Object.assign(window.CRAFT_I18N, {
    el: {
      /* Navigation & Common */
      skipLink: "Μετάβαση στο περιεχόμενο",
      navAtlas: "Plinta",
      navGodMode: "Οδηγός God-Mode",
      navTools: "Εργαλεία (47)",
      navArticles: "Άρθρα",
      navHistory: "Ιστορία",
      catArtSketch: "Τέχνη & Σκίτσο",
      catArch: "Αρχιτεκτονική & Ιστορία",
      catBackend: "Backend & Συστήματα",
      catDevops: "Ασφάλεια, Git & DevOps",
      catAiEng: "AI Eng & Senior",
      eli5Tag: "ΣΚΕΨΟΥ ΤΟ ΣΑΝ:",
      lvlLabel: "ΕΠΙΠΕΔΟ:",
      lvlAll: "Όλα τα επίπεδα",
      lvlNewbie: "Αρχάριος",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Εργαστήρια",
      navAiPrompts: "AI Prompts",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Γλωσσάρι (660)",
      navRoadmap: "Οδικός Χάρτης",
      themeTitle: "Εναλλαγή Σκοτεινού / Φωτεινού Θέματος",
      chooseLangLabel: "Επιλογή Γλώσσας",
      menuLabel: "Μενού",

      /* Hero */
      heroBadgeNew: "ΝΕΟ",
      heroPill: "30 Βήμα-προς-Βήμα Prompts Παραγωγής για Ιστοσελίδες ->",
      heroTitle: "Ο οπτικός άτλας δεξιοτεχνίας για AI web designers",
      heroLead: "Κατακτήστε 660 πραγματικούς όρους σε γραφιστική, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, ασφάλεια Supabase/Stripe και SEO/AIO/GEO χωρίς να γράφετε κώδικα χειροκίνητα.",
      heroCopyPill: "$ Αντιγραφή Προδιαγραφής Παραγωγής 1 Γραμμής",
      ctaLabs: "Άνοιγμα 9 Εργαστηρίων",
      ctaPrompts: "30 Prompts Παραγωγής",
      ctaRoadmap: "Πλάνο Βήμα-προς-Βήμα",
      ctaGlossary: "Επιστροφή στο Γλωσσάρι (660)",
      copiedShort: "Αντιγράφηκε!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokens",
      scTabChecks: "Αυτοέλεγχος Browser",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "ΕΤΟΙΜΟ ΓΙΑ ΠΑΡΑΓΩΓΗ",
      scTokTitle: "Ορυκτό Χαρτί + Ομόκεντρο Βάθος",
      scTokDesc: "Πειθαρχημένος καμβάς 60% ηρεμίας, 30% υπερυψωμένες επιφάνειες καρτών και 10% φωτεινή έμφαση κοβαλτίου χαρίζουν κύρος τόσο στο Φωτεινό όσο και στο Σκοτεινό θέμα.",
      sw60: "60% Φόντο",
      sw30: "30% Επιφάνεια",
      sw10: "10%",
      scKpiContrast: "Αντίθεση",
      scKpiRadii: "Ακτίνες",
      scKpiConcentric: "Ομόκεντρες",
      scKpiTheme: "Θέμα",
      scKpiZeroFouc: "Μηδέν FOUC",
      scChkTitle: "Ελέγξτε Κάθε Οθόνη Πριν τη Δημοσίευση",
      scChkDesc: "Η σωστή καθοδήγηση AI δεν σταματά στα 1440px desktop. Ελέγξτε tablet 768px, κινητό 390px, μέγεθος στόχων αφής, δακτυλίους εστίασης και διατήρηση θέματος στην πλοήγηση Πίσω/Εμπρός.",
      scChk1Desc: "0px οριζόντια κύλιση σε όλες τις ενότητες",
      scChk2Desc: "Όλα τα κουμπιά & σύνδεσμοι >= 44x44px",
      scChk3Desc: "Μηδενικό τρεμόπαιγμα σε ανανέωση ή Πίσω",
      scVitTitle: "Ταχύτητα κάτω από 2 Δευτερόλεπτα & Μηδενικό Άλμα Διάταξης",
      scVitDesc: "Προφορτώστε κρίσιμα υποσύνολα WOFF2, ορίστε fetchpriority=\"high\" στο μέσο LCP του hero, κλειδώστε ρητά width/height στις εικόνες και κινήστε αυστηρά ιδιότητες GPU compositor.",
      scVitClsNote: "Μηδέν Μετατόπιση",
      scGeoTitle: "Κατάταξη στο Google & Αναφορές σε AI Αναζήτηση",
      scGeoDesc: "Συνδυάστε περιλήψεις Answer-First 40-60 λέξεων κάτω από περιγραφικά H2 με σημασιολογικούς πίνακες σύγκρισης, συνδεδεμένες οντότητες JSON-LD @graph, κανόνες AI bots και /llms.txt.",
      scGeoSchema: "Σχήμα",
      scGeoConnected: "Συνδεδεμένο",
      scGeoBots: "GEO Bots",
      scGeoOpen: "Ανοιχτά",
      scGeoIndex: "Ευρετήριο",
      scGeoAiReady: "Έτοιμο για AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Κανόνας Ευανάγνωστου Κειμένου",
      cheat1Rule: "Ελάχιστο κείμενο 16px, ύψος γραμμής 1.55-1.65, μέγιστο 65 χαρακτήρες ανά γραμμή.",
      cheat2Label: "Κατώφλι Αντίθεσης WCAG",
      cheat2Rule: "Το κανονικό κείμενο καλύπτει 4.5:1 αντίθεση. Μεγάλοι τίτλοι και εικονίδια 3:1.",
      cheat3Label: "Στόχος Αφής Fitts",
      cheat3Rule: "Κάθε κουμπί αφής, chip και σύνδεσμος πλοήγησης έχει >= 44px ύψος σε κινητό.",
      cheat4Label: "Κίνηση GPU Ease-Out",
      cheat4Rule: "Κινήστε μόνο transform & opacity με ease-out. Απαγορεύονται μετατοπίσεις διάταξης.",
      cheat5Label: "Πήχης Ταχύτητας Παραγωγής",
      cheat5Rule: "Γρήγορη φόρτωση Hero (LCP), μηδέν μετατόπιση (CLS 0), άμεσο κλικ (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Δείτε το χάσμα ανάμεσα στο γενικό AI αποτέλεσμα και την παραγωγική τελειότητα",
      storiesSub: "Κάντε κλικ στους διαδραστικούς διακόπτες μέσα σε κάθε κάρτα για να δείτε πώς η πειθαρχημένη μηχανική μεταμορφώνει την όψη, την ταχύτητα και τις μετατροπές.",
      story1Title: "Εντοπίστε κρυφά σφάλματα όψης & θέματος πριν τους χρήστες",
      story1Desc: "Οι ωμές AI δημιουργίες αφήνουν συχνά λευκά φλας θέματος στην αλλαγή σελίδας, υπερχειλίσεις στα 390px, αργές εικόνες hero και χαμηλή αντίθεση. Κάντε κλικ για εναλλαγή μεταξύ 1ου Γύρου και Διόρθωσης Παραγωγής.",
      storyAuditHead: "Έλεγχοι Browser & Θέματος",
      storyAuditBtnFix: "Εκτέλεση Διόρθωσης Παραγωγής ->",
      storyAuditBtnRaw: "Εμφάνιση Θεμάτων 1ου Γύρου",
      storyAuditR1: "1ος Γύρος (Ωμό Αποτέλεσμα AI)",
      storyAuditR2: "2ος Γύρος (Διορθωμένο)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Η ταχύτητα και η οπτική ιεραρχία πολλαπλασιάζουν τις μετατροπές",
      story2Desc: "Κάθε δευτερόλεπτο που αφαιρείται από το Largest Contentful Paint και κάθε άλμα διάταξης που εξαλείφεται ανεβάζουν τη διατήρηση χρηστών στο κινητό. Συγκρίνετε ένα βαρύ πρότυπο με μια λιτή κατασκευή παραγωγής.",
      storyPerfBtnUnopt: "Σύγκριση Μη Βελτιστοποιημένου Προτύπου",
      storyPerfBtnOpt: "Εφαρμογή Βελτιστοποίησης Παραγωγής ->",
      storyPerfHead: "Τηλεμετρία Παραγωγής",
      storyPerfSub: "Δεδομένα Κινητού 7 Ημερών",
      kpiLcpSpeed: "Ταχύτητα LCP",
      kpiClsShift: "Μετατόπιση CLS",
      kpiConversion: "Μετατροπή",
      dayMon: "Δευ", dayTue: "Τρί", dayWed: "Τετ", dayThu: "Πέμ", dayFri: "Παρ", daySat: "Σάβ", daySun: "Κυρ",

      /* Prompt Fork Comparison */
      promptsTitle: "Ίδιο μοντέλο AI. Εντελώς διαφορετικό προϊόν.",
      promptsSub: "Το ακριβές λεξιλόγιο δεξιοτεχνίας και οι σαφείς οδηγίες βήμα-προς-βήμα εξαλείφουν τα ερασιτεχνικά πρότυπα από την πρώτη κιόλας δημιουργία.",
      forkSharedLabel: "ΚΟΙΝΟΣ ΣΤΟΧΟΣ",
      forkSharedGoal: "Κατασκευάστε ένα γρήγορο, υψηλής μετατροπής site SaaS ή στούντιο που ξεχωρίζει σε desktop και κινητό 390px, υποστηρίζει άψογο dark mode και κατατάσσεται σε Google και AI αναζήτηση.",
      forkBadPill: "Ασαφές Prompt 1 Γραμμής",
      forkBadQuote: "\"Φτιάξε μου ένα ωραίο μοντέρνο website με animations, dark mode και SEO.\"",
      forkBad1: "Προεπιλεγμένη μωβ διαβάθμιση πίσω από κεντραρισμένο γενικό κείμενο",
      forkBad2: "3 ίδια κουτιά εικονιδίων με κενά κλισέ",
      forkBad3: "Λευκό φλας οθόνης κατά την πλοήγηση σε σκοτεινή λειτουργία",
      forkBad4: "Υπερχείλιση κινητού 390px + ασυμπίεστες εικόνες 4MB",
      forkBad5: "Απουσία JSON-LD Schema, καρτών OG και κεφαλίδων CSP",
      forkWinPill: "Prompt Παραγωγής Βήμα-προς-Βήμα",
      forkWinQuote: "\"Βήμα 1: 60-30-10 tokens + zero-FOUC head boot. Βήμα 2: Ατμοσφαιρικό hero + τυπογραφία clamp(). Βήμα 3: 390px & στόχοι αφής 44px. Βήμα 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP headers.\"",
      forkWin1: "Ιεραρχία επιφανειών επιπέδου γκαλερί (ορυκτό χαρτί ή οψιδιανός)",
      forkWin2: "Ομόκεντρο κάδρο, διακριτικό κόκκο φιλμ, απτική απόκριση 60fps",
      forkWin3: "Zero-FOUC θέμα + συγχρονισμός μνήμης Πίσω/Εμπρός",
      forkWin4: "1.1s LCP, 0.00 CLS, επαληθευμένη αντίθεση WCAG 2.2 AA",
      forkWin5: "Πλήρες SEO/AIO/GEO + κεφαλίδες ασφαλείας Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Όλα (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Γραφιστική",
      catWeb: "Web & Κίνηση",
      catUiux: "UI / UX & CRO",
      catSeo: "Τεχνικό SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Παραγωγή & Ασφάλεια",
      catIcm: "Workspace / ICM",
      descGraphic: "Τυπογραφία, kerning, CMYK/RGB/Pantone, ξάκρισμα εκτύπωσης (bleed), διάνυσμα έναντι ράστερ, κόκκος φιλμ και οπτικό κάδρο.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions και Zero-FOUC.",
      descUiux: "Ψυχολογία Gestalt, νόμοι Fitts & Hick, WCAG 2.2 AA, Optimistic UI, Skeleton loaders και φόρμες υψηλής μετατροπής.",
      descSeo: "Υγιεινή ανίχνευσης/ευρετηρίασης, Search Intent, Θεματικά Clusters, συνδεδεμένο Schema JSON-LD @graph και Core Web Vitals.",
      descAiSearch: "AI Overviews, αναφορές ChatGPT & Perplexity, πρόσβαση OAI-SearchBot, συνέπεια οντοτήτων, llms.txt και SXO.",
      descAiWork: "Κεφαλίδες ασφαλείας CSP & HSTS, caching Brotli/Edge CDN, Vercel/Cloudflare DNS, αναλυτικά GDPR και παράδοση έργου.",

      /* 9 Visual Labs */
      labsTitle: "9 Διαδραστικά Οπτικά Εργαστήρια",
      labsSub: "Κάθε διάγραμμα είναι μαθηματικά πιστό στις προδιαγραφές web και εκτύπωσης. Σύρετε τα ρυθμιστικά και αλλάξτε προεπιλογές για να νιώσετε τη δεξιοτεχνία ζωντανά.",
      tab1: "Τυπογραφία & Εκτύπωση",
      tab2: "Box Model & Πλέγμα",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Αναζήτηση & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Καμπύλες Κίνησης",
      tab8: "Ιεραρχία & CRO",
      tab9: "Γεννήτρια OKLCH",
      lab1SampleHead: "Τυπογραφική Τέχνη & Ρυθμός",
      lab1SampleBody: "Το βέλτιστο μήκος γραμμής σώματος (Measure) παραμένει μεταξύ 55 και 75 χαρακτήρων (ch) με διάστιχο 1.55 έως 1.65. Οι μεγάλοι τίτλοι σφίγγουν καθαρά με letter-spacing -0.02em έως -0.04em.",
      lab1Size: "Μέγεθος Τίτλου",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Διάστιχο (line-height)",
      lab1Measure: "Μήκος Γραμμής (Measure)",
      lab1Print1: "Κρατήστε λογότυπα & κείμενο εντός της πράσινης ασφαλούς ζώνης.",
      lab1Print2: "Επεκτείνετε τα φόντα έως το περιθώριο κοπής (bleed) των 3mm.",
      lab2Sizing: "box-sizing (σύγκριση ακριβούς γεωμετρίας)",
      lab2Width: "Δηλωμένο πλάτος",
      lab2Padding: "Εσωτερικό περιθώριο (Padding)",
      lab2Border: "Περίγραμμα (Border)",
      lab2Margin: "Εξωτερικό περιθώριο (Margin)",
      lab3PreviewTitle: "Ισορροπία 60-30-10 & Ζωντανή Αντίθεση WCAG",
      lab3PreviewDesc: "Το κυρίως κείμενο (16px) απαιτεί αντίθεση >= 4.5:1 (WCAG AA). Κρατήστε την έμφαση αυστηρά για τα κύρια CTAs.",
      lab3Cta: "10% Έμφαση CTA",
      lab3Ratio: "ΛΟΓΟΣ ΑΝΤΙΘΕΣΗΣ",
      lab3Presets: "Έτοιμες Παλέτες 60-30-10",
      lab3Preset1: "Ορυκτό Κοβάλτιο",
      lab3Preset2: "Σκοτεινός Οψιδιανός",
      lab3Preset3: "Βοτανικό",
      lab3Preset4: "Κοραλλί Σήματος",
      lab3Ink: "Χρώμα Κειμένου HEX",
      lab3Bg: "Χρώμα Φόντου HEX",
      lab4Prox: "Εγγύτητα",
      lab4ProxD: "Μόνο η απόσταση ομαδοποιεί στοιχεία καθαρά, χωρίς βαριά κουτιά γύρω από τα πάντα.",
      lab4Sim: "Ομοιότητα",
      lab4SimD: "Το ίδιο χρώμα και σχήμα δηλώνουν αμέσως κοινή λειτουργία ή κατάσταση.",
      lab4Clos: "Κλειστότητα (Kanizsa)",
      lab4ClosD: "Ο εγκέφαλος αντιλαμβάνεται πλήρες σχήμα ακόμη κι όταν δεν σχεδιάζεται περίγραμμα.",
      lab4Cont: "Συνέχεια",
      lab4ContD: "Το μάτι ακολουθεί φυσικά ομαλές γραμμές ροής σε διατάξεις και γραφήματα.",
      lab4Fig: "Μορφή / Φόντο",
      lab4FigD: "Ο ισχυρός τονικός διαχωρισμός φέρνει καθαρά μπροστά τους διαλόγους και τις κάρτες.",
      lab4Com: "Κοινή Περιοχή",
      lab4ComD: "Μια διακριτική απόχρωση φόντου ομαδοποιεί στοιχεία ταχύτερα από έντονα περιγράμματα.",
      lab4Tokens: "Καταρράκτης Design Tokens 3 Επιπέδων",
      lab4Fitts: "Νόμος του Fitts (Στόχος Αφής)",
      lab5Info: "Ενημερωτικό Ερώτημα",
      lab5Comm: "Εμπορική Σύγκριση",
      lab5Trans: "Τοπικό / Αγορά Τώρα",
      lab5SeoH: "Οργανική Κατάταξη",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Αναφορές LLM",
      lab5CeoH: "UX & Μετατροπή",
      lab5CwvTitle: "Core Web Vitals (Ακριβή Όρια)",
      lab5Lcp: "LCP (Φόρτωση)",
      lab5Inp: "INP (Απόκριση)",
      lab5Cls: "CLS (Οπτική Σταθερότητα)",
      lab6Title: "1D Flexbox έναντι 2D CSS Grid",
      lab6Desc: "Χρησιμοποιήστε Flexbox για γραμμές ενός άξονα και σειρές κουμπιών· CSS Grid για 2D Bento διατάξεις και αρχιτεκτονική σελίδας.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Στήλες",
      lab6Gap: "Απόσταση Πλαισίου (Gap)",
      lab7Linear: "Linear (Ρομποτική: αποφύγετε στο UI)",
      lab7EaseIn: "Ease-In (Αισθάνεται νωθρή στο κλικ)",
      lab7EaseOut: "Ease-Out (Καθαρό πρότυπο UI)",
      lab7Spring: "Απτική Ελαστική Υπέρβαση",
      lab7Title: "Δείτε Γιατί το Ease-Out Κερδίζει σε Κάθε UI",
      lab7Desc: "Και οι 4 δίσκοι τερματίζουν ακριβώς στο ίδιο χιλιοστό του δευτερολέπτου, όμως το Ease-Out μοιάζει ακαριαίο επειδή αντιδρά από το 1ο καρέ.",
      lab7Dur: "Διάρκεια Μετάβασης",
      lab7Btn: "Εκκίνηση Αγώνα (Σύγκριση Καμπυλών)",
      lab8BeforeBtn: "Πριν: Ισοβαρής Ακαταστασία",
      lab8AfterBtn: "Μετά: Ιεραρχία Von Restorff",
      lab8Sub: "Ίδιο κείμενο & τιμές: αλλάζει μόνο η οπτική ιεραρχία.",
      lab8Rec: "Προτεινόμενο",
      lab8NoteBefore: "ΠΡΙΝ: Ίσα βάρη, ανταγωνιστικά περιγράμματα, μηδενικό σημείο εστίασης: οι επισκέπτες διστάζουν (Νόμος του Hick) και φεύγουν.",
      lab8NoteAfter: "ΜΕΤΑ: Καθαρή αντίθεση κλίμακας, εστίαση Von Restorff, εγκράτεια έμφασης 60-30-10 και ευανάγνωστα αποτελέσματα.",
      lab9Title: "Γεννήτρια Φωτεινών & Σκοτεινών Tokens OKLCH",
      lab9Desc: "Σύρετε μία γωνία Απόχρωσης (Hue) για να παράγετε αμέσως αντιληπτικά ισορροπημένα CSS tokens για Φωτεινό χαρτί, Σκοτεινό οψιδιανό και ζωηρή έμφαση.",
      lab9Hue: "Γωνία Απόχρωσης Brand (0-360°)",
      lab9Chroma: "Χρωματικότητα Έμφασης (Chroma)",
      lab9Copy: "Αντιγραφή Light & Dark CSS Tokens",
      lab9Copied: "Αντιγράφηκαν τα CSS Tokens!",

      /* Launch Gate */
      gateTitle: "Διαδραστικό Production Launch Gate",
      gateSub: "Τσεκάρετε κάθε τεχνική πύλη που ήδη περνά το site σας. Έπειτα αντιγράψτε ένα αυτόματο AI prompt βήμα-προς-βήμα που διορθώνει ΜΟΝΟ όσα απομένουν.",
      gateScoreLabel: "ΒΑΘΜΟΣ ΕΤΟΙΜΟΤΗΤΑΣ",
      gateCopyFix: "Αντιγραφή AI Fix Prompt για Ανεξέλεγκτες Πύλες",
      gateReset: "Επαναφορά Λίστας",
      gateReadyAll: "16/16 Έτοιμο για Δημοσίευση!",
      gateCopiedPrefix: "Αντιγράφηκε το Fix Prompt!",
      gateRemainingTpl: "{done}/{total} Πέρασαν — απομένουν {left}",
      gateTrackVisual: "Όψη & Θέμα",
      gateTrackSpeed: "Ταχύτητα & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Ασφάλεια & Λανσάρισμα",

      /* Prompts Studio */
      bpTitle: "30 Prompts Παραγωγής για Ιστοσελίδες",
      bpSub: "Καθαρά prompts 5 βημάτων σχεδιασμένα για εντυπωσιακά sites, Next.js + Tailwind v4, δωρεάν GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO και κεφαλίδες ασφαλείας.",
      bpViewAll: "Άνοιγμα Prompt Studio (Όλα τα 30 + Ζωντανή Προσαρμογή)",
      promptsPageTitle: "30 AI Prompts Παραγωγής Ιστοσελίδων",
      promptsPageLead: "Συμπληρώστε τα στοιχεία του έργου σας μία φορά παρακάτω και κάθε πλάνο ενημερώνεται ζωντανά. Καλύπτει εντυπωσιακές κατασκευές, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO και Playwright CI.",
      promptsSearchPh: "Αναζήτηση βημάτων: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Όνομα",
      varNicheLabel: "[NICHE] Κλάδος",
      varAudienceLabel: "[AUDIENCE] Κοινό",
      varMoodLabel: "[MOOD] Οπτικός Τόνος",
      varProjectPh: "π.χ. Atelier Solis",
      varNichePh: "π.χ. αρχιτεκτονικό στούντιο",
      varAudiencePh: "π.χ. ιδιοκτήτες & ιδρυτές",
      varMoodPh: "π.χ. αρχιτεκτονικό ορυκτό χαρτί + κοβάλτιο",
      pCatAll: "Όλα (30)",
      pCatBuild: "01. Εντυπωσιακή Κατασκευή",
      pCatCraft: "02. Διαδραστικότητα & Κίνηση",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Ταχύτητα & Vitals",
      pCatUx: "05. Κινητά & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Παραγωγή & Λανσάρισμα",
      promptLangNote: "Αγγλικό Prompt (Βελτιστοποιημένο για AI)",
      copyBtn: "Αντιγραφή Prompt",
      copiedBtn: "Αντιγράφηκε!",
      emptyPrompts: "Δεν βρέθηκαν prompts για",

      /* Gallery */
      gal1Title: "Γραφιστική Τέχνη & Συστήματα Χρώματος",
      gal1Sub: "CMYK, Pantone, Bleed, Οπτική Ιεραρχία",
      gal2Title: "Συστήματα UI & Διαδραστική Τέχνη",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Χώρος, Πλέγματα & Ταχύτητα",
      gal3Sub: "Subgrid, Κίνηση 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Μήτρα Σύγχρονης Αναζήτησης: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Ακριβείς διαφορές μεταξύ των κλάδων αναζήτησης και μετατροπής και τι βελτιστοποιείτε σε πραγματικά sites.",
      thAcronym: "Ακρωνύμιο",
      thFullName: "Πλήρες Όνομα",
      thSurface: "Επιφάνεια",
      thOptimize: "Τι Βελτιστοποιείτε",
      thKpi: "Βασικός Δείκτης KPI",
      mxSeoOpt: "Υγιεινή Crawl/Index, Core Web Vitals, ιεραρχία On-Page, Schema JSON-LD, Θεματικά Clusters και backlinks.",
      mxSeoKpi: "Κατατάξεις, Κλικ, CTR",
      mxAioOpt: "Περιλήψεις Answer-First 40 έως 60 λέξεων αμέσως κάτω από H2, καθαρές λίστες HTML και τεκμηρίωση E-E-A-T.",
      mxAioKpi: "Αναφορές σε AI Overview",
      mxGeoOpt: "Επαληθεύσιμα μεγέθη, πίνακες σύγκρισης HTML, Entity Schema (sameAs), AI retrieval bots και /llms.txt.",
      mxGeoKpi: "Μερίδιο Αναφορών LLM",
      mxCeoOpt: "Συστηματικές εξειδικευμένες δημοσιεύσεις (Pillar + Cluster + διαδραστικά εργαλεία) που τροφοδοτούν SEO και GEO.",
      mxCeoKpi: "Θεματικό Κύρος",
      mxSxoOpt: "Ταχύτητα φόρτωσης < 1.8s, καθαρό mobile UI, φόρμες χωρίς τριβή και ξεκάθαρη οπτική ιεραρχία.",
      mxSxoKpi: "Ποσοστό Μετατροπής (%)",

      /* Encyclopedia */
      glossaryTitle: "Πλήρης Εγκυκλοπαίδεια: 660 Όροι Δεξιοτεχνίας & Τεχνολογίας",
      glossarySub: "Αναζητήστε 660 πραγματικές έννοιες σε γραφιστική, Next.js App Router, GSAP, Tailwind v4, Three.js, συστήματα Big-Tech, Supabase RLS, Stripe και SEO/AIO/GEO.",
      searchPlaceholder: "Αναζήτηση 660 όρων: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ΚΑΤΑΚΤΗΜΕΝΟΙ",
      loadMore: "Φόρτωση Περισσότερων Όρων",
      showAll: "Εμφάνιση Όλων (660)",
      practiceTag: "ΣΤΗΝ ΠΡΑΞΗ / AI:",
      emptyTerms: "Δεν βρέθηκαν όροι για",

      /* FAQs */
      faqTitle: "Συχνές ερωτήσεις",
      faq1Q: "Χρειάζεται να γράφω κώδικα για να χρησιμοποιήσω το Plinta;",
      faq1A: "Όχι. Κάθε όρος, εργαστήριο και prompt 5 βημάτων είναι γραμμένο για σύγχρονους σχεδιαστές που καθοδηγούν εργαλεία AI (Antigravity, Claude, Cursor, Lovable, Bolt) χωρίς χειροκίνητο κώδικα.",
      faq2Q: "Είναι το Plinta 100% δωρεάν και ανοιχτού κώδικα;",
      faq2A: "Ναι. Διατίθεται υπό άδεια MIT χωρίς paywalls, χωρίς εγγραφές και χωρίς API keys. Όλα όσα διδάσκονται σε ακριβά μαθήματα σχεδιασμού τεκμηριώνονται ανοιχτά εδώ.",
      faq3Q: "Γιατί τα ίδια τα AI prompts παραμένουν στα Αγγλικά;",
      faq3A: "Ακόμη και όταν περιηγείστε σε οποιαδήποτε από τις 14 γλώσσες, τα αγγλικά πρότυπα prompts διασφαλίζουν ότι τα μοντέλα AI ακολουθούν προδιαγραφές CSS, WCAG, SEO και ασφάλειας με μέγιστη ακρίβεια.",
      faq4Q: "Πώς χρησιμοποιώ τον προσαρμογέα του Prompt Studio;",
      faq4A: "Ανοίξτε τη σελίδα AI Prompts, συμπληρώστε μία φορά Όνομα Έργου, Κλάδο, Κοινό και Οπτικό Τόνο, και και τα 30 πλάνα παραγωγής ενημερώνονται ζωντανά για αντιγραφή με 1 κλικ.",
      faq5Q: "Αποθηκεύει το Launch Gate την πρόοδό μου;",
      faq5A: "Ναι. Η λίστα ελέγχου, οι κατακτημένοι όροι, ο οδικός χάρτης, το θέμα και η γλώσσα παραμένουν αποθηκευμένα τοπικά στον browser μέσω localStorage χωρίς καμία παρακολούθηση.",
      faq6Q: "Μπορώ να χρησιμοποιήσω αυτά τα prompts με React, Next.js ή απλή HTML;",
      faq6A: "Ναι. Κάθε βήμα εστιάζει σε καθολικά πρότυπα web μηχανικής: tokens, ομόκεντρη διάταξη, Core Web Vitals, προσβασιμότητα, συνδεδεμένο Schema και κεφαλίδες ασφαλείας HTTP σε κάθε stack.",

      /* Resources & Footer */
      resourcesTitle: "36 Επίσημες Τεκμηριώσεις, Συστήματα Σχεδιασμού & Ανοιχτά Πρότυπα",
      resourcesSub: "Πρωτογενής τεκμηρίωση από Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare και W3C.",
      supportTitle: "Δημιουργήστε & δημοσιεύστε καλύτερα sites δωρεάν",
      supportDesc: "Ανοιχτή εκπαίδευση οπτικής δεξιοτεχνίας για σύγχρονους AI web designers. Εξερευνήστε τα 30 prompts παραγωγής, ακολουθήστε το πλάνο 7 φάσεων ή δώστε αστέρι στο GitHub.",
      btnGithubRepo: "Αποθετήριο GitHub",
      footerResources: "Πόροι",
      footerProject: "Έργο",
      footerFaq: "Συχνές Ερωτήσεις",
      footerTag: "Ανοιχτός Οπτικός Οδηγός 14 Γλωσσών για Σύγχρονους AI Web Designers",
      footerLegal: "Άδεια MIT · Μηδενική Παρακολούθηση · Χωρίς Paywalls",

      /* Roadmap & 404 */
      roadmapTitle: "Οδικός Χάρτης Εξειδίκευσης 7 Φάσεων Βήμα-προς-Βήμα",
      roadmapLead: "Ακολουθήστε την ακριβή μαθησιακή ακολουθία για σύγχρονους AI σχεδιαστές που παραδίδουν ολοκληρωμένα έργα παραγωγής χωρίς χειροκίνητο προγραμματισμό.",
      progressPlan: "ΠΡΟΟΔΟΣ ΠΡΟΓΡΑΜΜΑΤΟΣ",
      errTitle: "HTTP 404: Σελίδα Εκτός Πλέγματος",
      errDesc: "Αυτή η διεύθυνση URL δεν υπάρχει. Η καθαρή αρχιτεκτονική παραγωγής επιστρέφει αληθή κατάσταση 404 με άμεση ισοτιμία θέματος και καθαρές διαδρομές επιστροφής.",
      errBack: "Επιστροφή στο Plinta",

      nonBgNotice: "Το περιβάλλον, τα 9 εργαστήρια, το Launch Gate, οι συχνές ερωτήσεις, οι τίτλοι/εξηγήσεις των prompts και η επισκόπηση του οδικού χάρτη έχουν μεταφραστεί στα Ελληνικά, ενώ τα τεχνικά πρότυπα AI prompts και οι αναλυτικοί ορισμοί των 660 όρων παραμένουν στα διεθνή Αγγλικά για μέγιστη ακρίβεια.",

      auditBefore: [
        { k: "theme-fouc", d: "Λευκό φλας κατά την αλλαγή σελίδας σε dark mode", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Οριζόντια μπάρα κύλισης (+28px) σε πλάτος 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Η εικόνα Hero χρησιμοποιεί loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Η αντίθεση δευτερεύοντος κειμένου είναι 3.2:1 (απαιτείται 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Λείπει ρύθμιση κεφαλίδων ασφαλείας CSP ή HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Ενεργό script εκκίνησης στο head + συγχρονισμός bfcache", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Μηδενική υπερχείλιση σε 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + προφόρτωση WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Όλα τα κείμενα & σκοτεινές επιφάνειες >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff έτοιμα", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC script εκκίνησης Dark/Light στο <head> + συγχρονισμός bfcache pageshow",
        g2: "Πειθαρχημένα χρωματικά tokens 60-30-10 & ομόκεντρες ακτίνες περιγράμματος",
        g3: "Μηδενική οριζόντια υπερχείλιση στα 390px και 320px + στόχοι αφής 44px",
        g4: "Αντίθεση WCAG 2.2 AA (>= 4.5:1) & ορατοί δακτύλιοι :focus-visible",
        g5: "Η εικόνα Hero LCP έχει fetchpriority='high' (ποτέ lazy-load)",
        g6: "Ρητά width/height σε όλες τις εικόνες & μετρικά ευθυγραμμισμένες γραμματοσειρές (CLS 0)",
        g7: "Μεταβάσεις μόνο σε GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Αυτοφιλοξενούμενα υποσύνολα γραμματοσειρών WOFF2 + αναβεβλημένα (defer) JS scripts",
        g9: "Μοναδικό <title>, <meta description>, canonical & 1200x630 Open Graph",
        g10: "Συνδεδεμένο σχήμα JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Περιλήψεις H2 Answer-First 40-60 λέξεων + σημασιολογικοί πίνακες σύγκρισης HTML",
        g12: "robots.txt (ρυθμισμένα AI bots), sitemap.xml & /llms.txt",
        g13: "Κεφαλίδες Ασφαλείας HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Επώνυμη σελίδα 404 + ελεγμένη φόρμα επικοινωνίας με honeypot anti-spam",
        g15: "Μηδέν εκτεθειμένα API keys/.env αρχεία & καθαρό .gitignore",
        g16: "Επαληθευμένο HTTPS SSL, αναλυτικά με σεβασμό απορρήτου & υποβολή στο Search Console"
      },

      prompts: {
        p01: {
          title: "Κατασκευή Εμβληματικού Website Βήμα-προς-Βήμα (Επιπέδου Βραβείων)",
          why: "Ένα σαφές σχέδιο 5 βημάτων που καθοδηγεί κάθε AI coding agent από λευκό φάκελο σε ένα συνεκτικό website επιπέδου γκαλερί χωρίς γενικά πρότυπα."
        },
        p02: {
          title: "Ατμοσφαιρική Ενότητα Hero με Πλαισιωμένη Ζωντανή Προεπισκόπηση",
          why: "Σχεδιάζει μια αξέχαστη πρώτη οθόνη συνδυάζοντας διακριτική υφή ορίζοντα, μνημειώδη τυπογραφία, αιωρούμενη γυάλινη πλοήγηση και διαδραστικό πλαίσιο προεπισκόπησης."
        },
        p03: {
          title: "Αρχιτεκτονική Φωτεινού & Σκοτεινού Θέματος Χωρίς Σφάλματα (Zero-FOUC)",
          why: "Εξαλείφει μόνιμα το τρεμόπαιγμα θέματος στην πλοήγηση πολλών σελίδων, στη μνήμη Πίσω/Εμπρός (bfcache) και στα ασύμβατα διαγράμματα SVG."
        },
        p04: {
          title: "Χαρακτηριστικό Μνημειώδες Footer με Ατμοσφαιρική Λάμψη",
          why: "Μετατρέπει το κάτω μέρος του site σε μια εμβληματική τελική ζώνη με καθαρή πλοήγηση, προτροπή μετατροπής και λογότυπο πλήρους πλάτους."
        },
        p05: {
          title: "Εναλλασσόμενες Ενότητες Ιστορίας Κάρτα-σε-Κάρτα με Διαδραστικά Οπτικά",
          why: "Αντικαθιστά τα βαρετά κείμενα με εναλλασσόμενες διαιρέσεις 50/50 που φιλοξενούν διαδραστικά mini-UI, ζωντανούς διακόπτες και ομόκεντρο κάδρο."
        },
        p06: {
          title: "Απτικές Μικρο-Αλληλεπιδράσεις 60fps & GPU Χορογραφία Κύλισης",
          why: "Προσθέτει απόκριση επιπέδου hardware σε κουμπιά, καρτέλες, αναδυόμενα παράθυρα και αποκαλύψεις κύλισης αυστηρά σε επίπεδα GPU με ασφάλεια reduced-motion."
        },
        p07: {
          title: "Διαδραστική Ενότητα Σύγκρισης Πριν vs. Μετά",
          why: "Δημιουργεί ένα κρυστάλλινο μπλοκ σύγκρισης (διακλάδωση από 1 prompt σε Ερασιτεχνικό έναντι Βελτιωμένου αποτελέσματος) που πείθει αμέσως."
        },
        p08: {
          title: "Διαδραστικό Ζωντανό Εργαλείο / Μικρο-Εφαρμογή (Χωρίς Εγγραφή)",
          why: "Δημιουργεί ένα διαδραστικό widget άμεσης απόκρισης (υπολογιστή, παραμετροποιητή ή οπτικοποιητή) που αυξάνει θεαματικά τη συμμετοχή και τα backlinks."
        },
        p09: {
          title: "Αναβάθμιση Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Βελτιστοποιεί συστηματικά την ταχύτητα φόρτωσης, την απόκριση και τη σταθερότητα διάταξης για σκορ 95-100 στο Lighthouse Mobile."
        },
        p10: {
          title: "Αυτοφιλοξενούμενη Τυπογραφία WOFF2 & Ρευστή Κλίμακα (Fluid Scale)",
          why: "Ρυθμίζει κοφτερή ρευστή τυπογραφία με τοπικές περικομμένες γραμματοσειρές WOFF2, μετρικά εναλλακτικά fallbacks και άψογο ρυθμό ανάγνωσης."
        },
        p11: {
          title: "Αγωγός Προσαρμοστικών Μέσων (AVIF/WebP, srcset, Αφίσες Βίντεο)",
          why: "Εξαλείφει τα υπερμεγέθη αρχεία πολυμέσων με παράδοση AVIF/WebP, πλάτη srcset και ελαφριές αφίσες βίντεο."
        },
        p12: {
          title: "Δίαιτα Κώδικα Παραγωγής & Εκκαθάριση Εξαρτήσεων",
          why: "Αφαιρεί αχρησιμοποίητο CSS, βαριά πακέτα τρίτων και περιττά DOM wrappers ώστε το frontend να γίνει ελαφρύ, γρήγορο και συντηρήσιμο."
        },
        p13: {
          title: "Επανασχεδιασμός Ακριβείας για Κινητά 390px & 320px",
          why: "Εγγυάται ότι κάθε ενότητα, πίνακας, header και modal λειτουργεί φυσικά σε οθόνες 390px και 320px χωρίς καμία οριζόντια περικοπή."
        },
        p14: {
          title: "Πλήρης Προσβασιμότητα WCAG 2.2 AA & Πλοήγηση Πληκτρολογίου",
          why: "Θωρακίζει την αντίθεση, την πλοήγηση πληκτρολογίου, τις καταστάσεις ARIA, τη διαχείριση εστίασης και τα σημασιολογικά ορόσημα για WCAG 2.2 AA."
        },
        p15: {
          title: "Κείμενα Υψηλής Μετατροπής & Αναβάθμιση Ροής Χωρίς Τριβή (CRO)",
          why: "Εξαλείφει τις ασαφείς AI εκφράσεις, οξύνει τη σαφήνεια αξίας, βελτιστοποιεί την ιεραρχία CTA και αφαιρεί εμπόδια από τις φόρμες."
        },
        p16: {
          title: "Πλήρεις Οριακές Καταστάσεις: Skeletons Φόρτωσης, Κενό, Σφάλμα & 404",
          why: "Τελειοποιεί κάθε πραγματική οριακή κατάσταση—skeletons, κενή αναζήτηση, σφάλματα φόρμας και επώνυμη σελίδα 404—ώστε το προϊόν να δείχνει ολοκληρωμένο."
        },
        p17: {
          title: "Πλήρες Τεχνικό SEO, Meta Tags, Open Graph & Ρύθμιση Sitemap",
          why: "Οργανώνει καθαρή τεχνική ανίχνευση, μοναδικούς τίτλους/περιγραφές, canonicals, κάρτες 1200x630, robots.txt και XML sitemaps."
        },
        p18: {
          title: "Αρχιτεκτονική Συνδεδεμένου Schema JSON-LD (@graph) Οντοτήτων",
          why: "Δημιουργεί ένα καθαρό, διασυνδεδεμένο Schema.org JSON-LD @graph που συνδέει το brand, τον ιστότοπο, τις υπηρεσίες και τις FAQ χωρίς σφάλματα."
        },
        p19: {
          title: "Αρχιτεκτονική GEO & AIO για Αναφορές σε AI Αναζήτηση",
          why: "Δομεί επικεφαλίδες, περιλήψεις Answer-First, πίνακες σύγκρισης, δικαιώματα crawlers και /llms.txt ώστε οι μηχανές AI να αναφέρουν το brand σας."
        },
        p20: {
          title: "Καθαρό Πολυγλωσσικό Σύστημα (i18n) με Άμεση Εναλλαγή",
          why: "Συνδέει ένα καθαρό λεξικό UI με επιλογέα σημαιών, αποθηκευμένη προτίμηση γλώσσας, άμεσες ενημερώσεις DOM και μηδέν αμετάφραστα υπολείμματα."
        },
        p21: {
          title: "Κεφαλίδες Ασφαλείας Παραγωγής & Κανόνες Caching (Vercel / Cloudflare)",
          why: "Παράγει έτοιμες κεφαλίδες ασφαλείας HTTP και αμετάβλητους κανόνες edge caching για Vercel, Cloudflare Pages ή Netlify."
        },
        p22: {
          title: "Φόρμα Επικοινωνίας Παραγωγής (Επικύρωση, Anti-Spam, Παράδοση)",
          why: "Συνδέει μια φόρμα επικοινωνίας με προσβάσιμη επικύρωση, προστασία honeypot, serverless αποστολή email και σαφή ανατροφοδότηση χρήστη."
        },
        p23: {
          title: "Αμείλικτος Έλεγχος Πριν τη Δημοσίευση & Άμεση Διόρθωση Σφαλμάτων",
          why: "Υποχρεώνει το AI να εγκαταλείψει τις φιλοφρονήσεις, να ελέγξει κάθε αρχείο για πραγματικά σφάλματα, να τα ιεραρχήσει και να τα διορθώσει όλα μαζί."
        },
        p24: {
          title: "Ζωντανή Δημοσίευση, Προσαρμοσμένο DNS, Αναλυτικά & Παράδοση Πελάτη",
          why: "Δημιουργεί έναν αδιάβροχο οδηγό κυκλοφορίας από Git -> Vercel/Cloudflare, ρυθμίσεις DNS/SSL, αναλυτικά απορρήτου και τεκμηρίωση παράδοσης."
        },
        p25: {
          title: "Αρχιτεκτονική Παραγωγής Next.js App Router + Tailwind CSS v4",
          why: "Ακολουθεί την επίσημη τεκμηρίωση Next.js 15/16 και Tailwind v4: RSC εξ ορισμού, ελάχιστο client JS, next/font, next/image και δυναμικές OG κάρτες."
        },
        p26: {
          title: "Δωρεάν Σουίτα GSAP (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Χορογραφεί animations επιπέδου πρακτορείου συγχρονισμένα με το Lenis, επιβάλλοντας gsap.context(), matchMedia() και ασφάλεια reduced-motion."
        },
        p27: {
          title: "3D Hero Three.js / React Three Fiber (Draco, KTX2 & Μηδέν VRAM Leaks)",
          why: "Παραδίδει ένα ομαλό, ελαφρύ διαδραστικό 3D hero με συμπίεση Draco + KTX2, όριο dpr, rendering κατ' απαίτηση, πλήρες dispose() και WebP fallback."
        },
        p28: {
          title: "Supabase Postgres RLS + Ιδοδύναμα Stripe Webhooks & Resend",
          why: "Θωρακίζει την αυθεντικοποίηση SaaS, το Postgres Row Level Security, τα επαληθευμένα Stripe billing webhooks και τα email συναλλαγών."
        },
        p29: {
          title: "Φινίρισμα Big-Tech & Senior Κοινότητας (C.R.A.P., Πλέγμα 8px & Edge Cases)",
          why: "Εφαρμόζει πρότυπα τελειοποίησης από Apple HIG, Stripe και Linear: αυστηρό διάστημα 4/8px, C.R.A.P., πολυεπίπεδες σκιές και ακραία edge cases."
        },
        p30: {
          title: "Playwright E2E, Οπτική Παλινδρόμηση & GitHub Actions CI/CD",
          why: "Ρυθμίζει αυτοματοποιημένους ελέγχους Playwright, στιγμιότυπα πολλαπλών οθονών και πύλη ποιότητας GitHub Actions πριν την παραγωγή."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Εβδομάδες 1 έως 2",
          title: "Θεμέλια Οπτικής Δεξιοτεχνίας & Γραφιστικής",
          summary: "Πριν κυνηγήσετε κόλπα λογισμικού ή οπτικές τάσεις, κατακτήστε τους πέντε διαχρονικούς πυλώνες: τυπογραφία, ιεραρχία, συστήματα πλέγματος, χρώμα και αρνητικό χώρο. Διέπουν εξίσου αφίσες, ταυτότητες, εφαρμογές και ιστοσελίδες."
        },
        "phase-2": {
          weeks: "Εβδομάδες 3 έως 4",
          title: "UI Τέχνη, Auto Layout, Στοιχεία & Design Systems",
          summary: "Μεταβείτε από στατικές εικόνες στη συστηματική μηχανική διεπαφών. Κατακτήστε το χωρικό πλέγμα 8px, τα design tokens, τις διαδραστικές καταστάσεις στοιχείων και τον έλεγχο αντίθεσης WCAG."
        },
        "phase-3": {
          weeks: "Εβδομάδες 5 έως 6",
          title: "Ψυχολογία UX, Αρχιτεκτονική Πληροφορίας & Δοκιμές Χρηστικότητας",
          summary: "Αυτό ξεχωρίζει τους διακοσμητές από τους υψηλής αξίας product designers. Μάθετε την ψυχολογία αποφάσεων, τις ροές χωρίς τριβή, τους ευριστικούς ελέγχους και τις πραγματικές δοκιμές χρηστικότητας."
        },
        "phase-4": {
          weeks: "Εβδομάδες 7 έως 8",
          title: "Αρχιτεκτονική Web, Ευχέρεια HTML/CSS, Κίνηση & Απόδοση",
          summary: "Ακόμη κι αν ειδικεύεστε στο design, η κατάκτηση του Semantic HTML, του CSS Box Model, των Grid/Flexbox, της ρευστής τυπογραφίας clamp() και των Core Web Vitals πολλαπλασιάζει την αξία σας."
        },
        "phase-5": {
          weeks: "Εβδομάδες 9 έως 10",
          title: "Πλήρης Κατάκτηση SEO: Τεχνικό, On-Page & Off-Page",
          summary: "Κατανοήστε πώς οι μηχανές αναζήτησης ανιχνεύουν, αποδίδουν, ευρετηριάζουν και κατατάσσουν σελίδες. Ένα πανέμορφο site χωρίς οργανική ορατότητα είναι μια πινακίδα στην έρημο."
        },
        "phase-6": {
          weeks: "Εβδομάδες 11 έως 12",
          title: "AIO, GEO, CEO / SXO & Ανώτερη Διαδικασία Πελατών",
          summary: "Ενώστε κάθε δεξιότητα στην πιο περιζήτητη ικανότητα σήμερα: κατασκευή sites και μηχανών περιεχομένου που κατατάσσονται στο Google, αναφέρονται από ChatGPT/Perplexity/Gemini και μετατρέπουν επισκέπτες σε έσοδα."
        },
        "phase-7": {
          weeks: "Εβδομάδες 13 έως 14",
          title: "Σύγχρονος AI Web Designer (Χωρίς Κώδικα): Από το Brief στο Ζωντανό Site",
          summary: "Όλα όσα χρειάζεστε για να παραδίδετε αυτόνομα ολοκληρωμένα websites επιπέδου πρακτορείου με AI agents χωρίς χειροκίνητο κώδικα: προδιαγραφές DESIGN.md, ροές MCP, Git, Vercel/Cloudflare, DNS, φόρμες, αναλυτικά GDPR και παράδοση."
        }
      }
    },

    ro: {
      /* Navigation & Common */
      skipLink: "Sari la conținut",
      navAtlas: "Plinta",
      navGodMode: "Ghid God-Mode",
      navTools: "Unelte (47)",
      navArticles: "Articole",
      navHistory: "Istorie",
      catArtSketch: "Artă și Schiță",
      catArch: "Arhitectură și Istorie",
      catBackend: "Backend și Sisteme",
      catDevops: "Securitate, Git și DevOps",
      catAiEng: "AI Eng și Senior",
      eli5Tag: "GÂNDEȘTE-TE LA EL CA LA:",
      lvlLabel: "NIVEL:",
      lvlAll: "Toate nivelurile",
      lvlNewbie: "Începător",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratoare",
      navAiPrompts: "Prompturi AI",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glosar (660)",
      navRoadmap: "Plan de studiu",
      themeTitle: "Comută tema Întunecată / Luminoasă",
      chooseLangLabel: "Alege limba",
      menuLabel: "Meniu",

      /* Hero */
      heroBadgeNew: "NOU",
      heroPill: "30 de Prompturi Pas-cu-Pas pentru Site-uri de Producție ->",
      heroTitle: "Atlasul vizual de măiestrie pentru web designeri AI",
      heroLead: "Stăpânește 660 de termeni reali din design grafic, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, securitate Supabase/Stripe și SEO/AIO/GEO fără să scrii cod manual.",
      heroCopyPill: "$ Copiază Specificația de Producție pe 1 Linie",
      ctaLabs: "Deschide 9 Laboratoare",
      ctaPrompts: "30 Prompturi Producție",
      ctaRoadmap: "Plan Pas-cu-Pas",
      ctaGlossary: "Înapoi la Glosar (660)",
      copiedShort: "Copiat!",

      /* Hero Showcase */
      scTabTokens: "Tokeni 60-30-10",
      scTabChecks: "Autoverificare Browser",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "GATA DE PRODUCȚIE",
      scTokTitle: "Hârtie Minerală + Profunzime Concentrică",
      scTokDesc: "Un echilibru disciplinat de 60% pânză calmă, 30% suprafețe elevate de card și 10% accent cobalt luminos oferă autoritate vizuală atât în tema Luminoasă, cât și în cea Întunecată.",
      sw60: "60% Fundal",
      sw30: "30% Suprafață",
      sw10: "10%",
      scKpiContrast: "Contrast",
      scKpiRadii: "Raze",
      scKpiConcentric: "Concentrice",
      scKpiTheme: "Temă",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Verifică Fiecare Ecran Înainte de Lansare",
      scChkDesc: "Direcționarea AI de calitate nu se oprește la desktop 1440px. Inspectează tableta 768px, mobilul 390px, dimensiunea zonelor tactile, inelele de focus și persistența temei la navigarea Înapoi/Înainte.",
      scChk1Desc: "0px derulare orizontală în toate secțiunile",
      scChk2Desc: "Toate butoanele și linkurile >= 44x44px",
      scChk3Desc: "Zero clipire la reîncărcare sau butonul Înapoi",
      scVitTitle: "Viteză sub 2 Secunde & Zero Salt de Layout",
      scVitDesc: "Preîncarcă subseturile critice WOFF2, setează fetchpriority=\"high\" pe imaginea LCP din hero, blochează explicit width/height pe imagini și animează strict proprietăți GPU compositor.",
      scVitClsNote: "Zero Deplasare",
      scGeoTitle: "Clasează-te în Google & Obține Citări în Căutarea AI",
      scGeoDesc: "Combină rezumate Answer-First de 40-60 de cuvinte sub titluri H2 descriptive cu tabele semantice de comparație, entități conectate JSON-LD @graph, reguli pentru boți AI și /llms.txt.",
      scGeoSchema: "Schemă",
      scGeoConnected: "Conectată",
      scGeoBots: "Boți GEO",
      scGeoOpen: "Deschiși",
      scGeoIndex: "Index",
      scGeoAiReady: "Gata pentru AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regula Textului Lizibil",
      cheat1Rule: "Text de minimum 16px, înălțime de linie 1.55-1.65, max. 65 caractere pe rând.",
      cheat2Label: "Pragul de Contrast WCAG",
      cheat2Rule: "Textul normal atinge 4.5:1 contrast; titlurile mari și pictogramele ating 3:1.",
      cheat3Label: "Țintă Tactilă Fitts (Mobil)",
      cheat3Rule: "Fiecare buton, chip și link de navigare are cel puțin 44px înălțime pe mobil.",
      cheat4Label: "Mișcare GPU Ease-Out",
      cheat4Rule: "Animează doar transform și opacity cu ease-out; interzice salturile de layout.",
      cheat5Label: "Standard Viteză Producție",
      cheat5Rule: "Hero rapid (LCP), zero deplasare (CLS 0), răspuns instantaneu la clic (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Vezi diferența dintre rezultatul AI generic și măiestria de producție",
      storiesSub: "Apasă comutatoarele interactive din fiecare card pentru a vedea cum ingineria disciplinată transformă aspectul, viteza și conversia.",
      story1Title: "Prinde erorile ascunse de aspect și temă înaintea utilizatorilor",
      story1Desc: "Generările AI brute lasă adesea flash-uri albe la schimbarea paginii, depășiri subtile la 390px, imagini hero leneșe și contrast slab. Comută mai jos între Runda 1 și Pasul de Corecție.",
      storyAuditHead: "Verificări Browser & Temă",
      storyAuditBtnFix: "Rulează Corecția de Producție ->",
      storyAuditBtnRaw: "Arată Problemele din Runda 1",
      storyAuditR1: "Runda 1 (Rezultat AI Brut)",
      storyAuditR2: "Runda 2 (Corectat)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Viteza și ierarhia vizuală multiplică conversiile reale",
      story2Desc: "Fiecare secundă tăiată din Largest Contentful Paint și fiecare salt de layout eliminat cresc retenția pe mobil. Compară un șablon greu cu o construcție suplă de producție.",
      storyPerfBtnUnopt: "Compară Șablonul Neoptimizat",
      storyPerfBtnOpt: "Aplică Optimizarea de Producție ->",
      storyPerfHead: "Telemetrie de Producție",
      storyPerfSub: "Date Mobile pe 7 Zile",
      kpiLcpSpeed: "Viteză LCP",
      kpiClsShift: "Deplasare CLS",
      kpiConversion: "Conversie",
      dayMon: "Lun", dayTue: "Mar", dayWed: "Mie", dayThu: "Joi", dayFri: "Vin", daySat: "Sâm", daySun: "Dum",

      /* Prompt Fork Comparison */
      promptsTitle: "Același model AI. Un produs complet diferit.",
      promptsSub: "Vocabularul precis de design și instrucțiunile clare pas-cu-pas elimină șabloanele de amatori chiar de la prima generare.",
      forkSharedLabel: "OBIECTIV COMUN",
      forkSharedGoal: "Construiește un site SaaS sau de studio rapid, cu conversie ridicată, care arată inconfundabil pe desktop și mobil 390px, are dark mode impecabil și urcă atât în Google, cât și în căutarea AI.",
      forkBadPill: "Prompt Vag de 1 Linie",
      forkBadQuote: "\"Fă-mi un site modern cool cu animații, dark mode și SEO.\"",
      forkBad1: "Gradient mov-indigo implicit sub text generic centrat",
      forkBad2: "3 casete identice cu pictograme și clișee goale",
      forkBad3: "Flash alb de ecran la navigarea în modul întunecat",
      forkBad4: "Depășire pe mobil 390px + imagini neoptimizate de 4MB",
      forkBad5: "Lipsesc JSON-LD Schema, cardurile OG și anteturile CSP",
      forkWinPill: "Prompt de Producție Pas-cu-Pas",
      forkWinQuote: "\"Pasul 1: tokeni 60-30-10 + boot zero-FOUC în head. Pasul 2: hero atmosferic + tipografie clamp(). Pasul 3: 390px & ținte tactile 44px. Pasul 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & anteturi CSP.\"",
      forkWin1: "Ierarhie de suprafețe la nivel de galerie (mineral sau obsidian)",
      forkWin2: "Încadrare concentrică, granulație fină de film, feedback tactil 60fps",
      forkWin3: "Temă Zero-FOUC + persistență în cache Înapoi/Înainte",
      forkWin4: "LCP 1.1s, CLS 0.00, contrast WCAG 2.2 AA verificat",
      forkWin5: "SEO/AIO/GEO complet + anteturi de securitate Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Toate (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Design Grafic",
      catWeb: "Web & Mișcare",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Tehnic",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Producție & Securitate",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografie, kerning, CMYK/RGB/Pantone, bleed pentru tipar, vector vs. raster, granulație film și încadrare optică.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions și Zero-FOUC.",
      descUiux: "Psihologia Gestalt, legile Fitts și Hick, WCAG 2.2 AA, Optimistic UI, Skeleton loaders și formulare cu conversie mare.",
      descSeo: "Igienă Crawl/Index, Search Intent, Topic Clusters, Schema JSON-LD @graph conectată și Core Web Vitals.",
      descAiSearch: "AI Overviews, citări în ChatGPT și Perplexity, acces OAI-SearchBot, consistență Entity, llms.txt și SXO.",
      descAiWork: "Anteturi de securitate CSP & HSTS, caching Brotli/Edge CDN, DNS Vercel/Cloudflare, analiză GDPR și predare client.",

      /* 9 Visual Labs */
      labsTitle: "9 Laboratoare Vizuale Interactive",
      labsSub: "Fiecare diagramă respectă matematic specificațiile reale web și tipografice. Trage sliderele și schimbă presetările pentru a simți meșteșugul în timp real.",
      tab1: "Tipografie & Tipar",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokeni",
      tab5: "Căutare & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "Curbe de Mișcare",
      tab8: "Ierarhie & CRO",
      tab9: "Generator OKLCH",
      lab1SampleHead: "Măiestrie Tipografică & Ritm",
      lab1SampleBody: "Lungimea optimă a rândului de text (Measure) rămâne între 55 și 75 de caractere (ch), cu line-height 1.55 până la 1.65. Titlurile mari se strâng curat cu letter-spacing între -0.02em și -0.04em.",
      lab1Size: "Mărime Titlu",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Interlinie (line-height)",
      lab1Measure: "Lățime Rând (Measure)",
      lab1Print1: "Păstrează siglele și textul în interiorul zonei sigure verzi.",
      lab1Print2: "Extinde fundalurile până la marginea de tăiere (bleed) de 3mm.",
      lab2Sizing: "box-sizing (compară geometria exactă)",
      lab2Width: "Lățime declarată",
      lab2Padding: "Padding interior",
      lab2Border: "Chenar (Border)",
      lab2Margin: "Margine exterioară (Margin)",
      lab3PreviewTitle: "Echilibru 60-30-10 & Contrast WCAG în Timp Real",
      lab3PreviewDesc: "Textul de corp (16px) necesită contrast >= 4.5:1 (WCAG AA). Rezervă accentul strict pentru CTA-urile principale.",
      lab3Cta: "10% Accent CTA",
      lab3Ratio: "RAPORT CONTRAST",
      lab3Presets: "Presetări Paletă 60-30-10",
      lab3Preset1: "Cobalt Mineral",
      lab3Preset2: "Obsidian Întunecat",
      lab3Preset3: "Botanic",
      lab3Preset4: "Coral de Semnal",
      lab3Ink: "HEX Text / Cerneală",
      lab3Bg: "HEX Fundal",
      lab4Prox: "Proximitate",
      lab4ProxD: "Doar spațierea grupează elementele curat, fără a închide totul în chenare grele.",
      lab4Sim: "Similaritate",
      lab4SimD: "Culoarea și forma potrivite semnalează instantaneu funcția sau starea comună.",
      lab4Clos: "Închidere (Kanizsa)",
      lab4ClosD: "Creierul percepe o formă completă chiar și când nu este trasat un contur.",
      lab4Cont: "Continuitate",
      lab4ContD: "Privirea urmărește natural linii fluide de flux prin layout-uri și grafice.",
      lab4Fig: "Figură / Fundal",
      lab4FigD: "Separarea tonală puternică aduce dialogurile și cardurile principale clar în față.",
      lab4Com: "Regiune Comună",
      lab4ComD: "O nuanță subtilă de fundal grupează elementele mai rapid decât chenarele groase.",
      lab4Tokens: "Cascadă Design Tokens pe 3 Niveluri",
      lab4Fitts: "Legea lui Fitts (Țintă Tactilă)",
      lab5Info: "Interogare Informativă",
      lab5Comm: "Comparație Comercială",
      lab5Trans: "Local / Cumpără Acum",
      lab5SeoH: "Clasare Organică",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citări LLM",
      lab5CeoH: "UX & Conversie",
      lab5CwvTitle: "Core Web Vitals (Praguri Exacte)",
      lab5Lcp: "LCP (Încărcare)",
      lab5Inp: "INP (Reactivitate)",
      lab5Cls: "CLS (Stabilitate Vizuală)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Folosește Flexbox pentru bare pe o singură axă și rânduri de butoane; folosește CSS Grid pentru layout-uri 2D Bento și arhitectura paginii.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Coloane",
      lab6Gap: "Spațiu între Elemente (Gap)",
      lab7Linear: "Linear (Robotic: evită în UI)",
      lab7EaseIn: "Ease-In (Pare lent la clic)",
      lab7EaseOut: "Ease-Out (Standard UI clar)",
      lab7Spring: "Revenire Elastică Tactilă",
      lab7Title: "Simte De Ce Ease-Out Câștigă în Orice UI",
      lab7Desc: "Toate cele 4 discuri ajung la final în aceeași milisecundă, însă Ease-Out pare instantaneu deoarece reacționează imediat din cadrul 1.",
      lab7Dur: "Durata Tranziției",
      lab7Btn: "Pornește Cursa (Compară Curbele)",
      lab8BeforeBtn: "Înainte: Dezordine cu Greutate Egală",
      lab8AfterBtn: "După: Ierarhie Von Restorff",
      lab8Sub: "Text și prețuri identice: doar ierarhia vizuală se schimbă.",
      lab8Rec: "Recomandat",
      lab8NoteBefore: "ÎNAINTE: Greutăți egale, chenare concurente, zero punct focal: vizitatorii ezită (Legea lui Hick) și pleacă.",
      lab8NoteAfter: "DUPĂ: Contrast clar de scară, nivel focal Von Restorff, reținere 60-30-10 pe accent și rezultate scanabile.",
      lab9Title: "Generator OKLCH pentru Temă Luminoasă & Întunecată",
      lab9Desc: "Glisează un singur unghi de nuanță (Hue) pentru a genera instantaneu tokeni CSS echilibrați perceptiv pentru hârtie luminoasă, obsidian întunecat și accent vibrant.",
      lab9Hue: "Unghi Nuanță Brand (0-360°)",
      lab9Chroma: "Intensitate Accent (Chroma)",
      lab9Copy: "Copiază Tokenii CSS Light & Dark",
      lab9Copied: "Tokenii CSS au fost copiați!",

      /* Launch Gate */
      gateTitle: "Production Launch Gate Interactiv",
      gateSub: "Bifează fiecare criteriu tehnic pe care site-ul tău îl respectă deja. Apoi copiază un prompt AI pas-cu-pas generat automat care rezolvă DOAR golurile rămase.",
      gateScoreLabel: "SCOR DE LANSARE",
      gateCopyFix: "Copiază Promptul de Corecție AI pentru Criteriile Nebifate",
      gateReset: "Resetează Lista",
      gateReadyAll: "16/16 Gata de Lansare!",
      gateCopiedPrefix: "Promptul de Corecție a fost copiat!",
      gateRemainingTpl: "{done}/{total} Trecute — mai sunt {left}",
      gateTrackVisual: "Vizual & Temă",
      gateTrackSpeed: "Viteză & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Securitate & Lansare",

      /* Prompts Studio */
      bpTitle: "30 de Prompturi Gata de Producție pentru Site-uri",
      bpSub: "Prompturi clare în 5 pași, concepute pentru site-uri memorabile, Next.js + Tailwind v4, GSAP + Lenis gratuit, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO și anteturi de securitate.",
      bpViewAll: "Deschide Prompt Studio (Toate 30 + Personalizare Live)",
      promptsPageTitle: "30 de Prompturi AI pentru Site-uri de Producție",
      promptsPageLead: "Completează o singură dată detaliile proiectului mai jos și toate cele 30 de planuri pas-cu-pas se actualizează live. Acoperă construcții memorabile, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO și Playwright CI.",
      promptsSearchPh: "Caută pași: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nume",
      varNicheLabel: "[NICHE] Industrie",
      varAudienceLabel: "[AUDIENCE] Cumpărători",
      varMoodLabel: "[MOOD] Ton Vizual",
      varProjectPh: "ex. Atelier Solis",
      varNichePh: "ex. studio de arhitectură boutique",
      varAudiencePh: "ex. proprietari & fondatori",
      varMoodPh: "ex. hârtie minerală arhitecturală + cobalt",
      pCatAll: "Toate (30)",
      pCatBuild: "01. Construcție Memorabilă",
      pCatCraft: "02. Interactiv & Mișcare",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Viteză & Vitals",
      pCatUx: "05. Mobil & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Producție & Lansare",
      promptLangNote: "Prompt în Engleză (Optimizat pentru AI)",
      copyBtn: "Copiază Promptul",
      copiedBtn: "Copiat!",
      emptyPrompts: "Niciun prompt nu s-a potrivit pentru",

      /* Gallery */
      gal1Title: "Design Grafic & Sisteme de Culoare",
      gal1Sub: "CMYK, Pantone, Bleed, Ierarhie Optică",
      gal2Title: "Sisteme UI & Măiestrie Interactivă",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Spațiu, Grile & Viteză",
      gal3Sub: "Subgrid, Mișcare 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matricea Căutării Moderne: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Diferențele exacte între disciplinele de căutare și conversie și ce optimizezi pe site-urile de producție.",
      thAcronym: "Acronim",
      thFullName: "Denumire Completă",
      thSurface: "Suprafață",
      thOptimize: "Ce Optimizezi",
      thKpi: "KPI Principal",
      mxSeoOpt: "Igienă Crawl/Index, Core Web Vitals, ierarhie On-Page, Schema JSON-LD, Topic Clusters și backlinkuri.",
      mxSeoKpi: "Clasamente, Clicuri, CTR",
      mxAioOpt: "Rezumate Answer-First de 40-60 cuvinte imediat sub titluri H2, liste HTML curate și dovezi E-E-A-T.",
      mxAioKpi: "Citări în AI Overview",
      mxGeoOpt: "Metrici verificabile, tabele HTML de comparație, Entity Schema (sameAs), boți AI de regăsire și /llms.txt.",
      mxGeoKpi: "Cotă de Citare LLM",
      mxCeoOpt: "Publicare sistematică de expertiză (Pillar + Cluster + instrumente interactive) pentru SEO și GEO.",
      mxCeoKpi: "Autoritate Tematică",
      mxSxoOpt: "Încărcare sub 1.8s, UI mobil clar, formulare fără fricțiune și ierarhie vizuală limpede.",
      mxSxoKpi: "Rata de Conversie (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopedie Completă: 660 de Termeni de Măiestrie & Stack",
      glossarySub: "Caută printre 660 de concepte reale din design grafic, Next.js App Router, GSAP, Tailwind v4, Three.js, sisteme Big-Tech, Supabase RLS, Stripe și SEO/AIO/GEO.",
      searchPlaceholder: "Caută 660 de termeni: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "STĂPÂNIȚI",
      loadMore: "Încarcă Mai Mulți Termeni",
      showAll: "Arată Toți 660",
      practiceTag: "ÎN PRACTICĂ / AI:",
      emptyTerms: "Nu s-au găsit termeni pentru",

      /* FAQs */
      faqTitle: "Întrebări frecvente",
      faq1Q: "Trebuie să știu să scriu cod pentru a folosi Plinta?",
      faq1A: "Nu. Fiecare termen, laborator vizual și prompt în 5 pași este scris pentru designeri moderni care ghidează instrumente AI (Antigravity, Claude, Cursor, Lovable, Bolt) pentru a livra site-uri de producție fără programare manuală.",
      faq2Q: "Este Plinta 100% gratuit și open source?",
      faq2A: "Da. Este publicat sub licența MIT, fără abonamente, fără conturi obligatorii și fără chei API. Tot ce se predă în cursuri scumpe de design este documentat deschis aici.",
      faq3Q: "De ce rămân prompturile AI în limba engleză?",
      faq3A: "Chiar și când navighezi în oricare dintre cele 14 limbi, păstrarea șabloanelor de prompt în engleză precisă asigură că modelele AI respectă specificațiile CSS, WCAG, SEO și de securitate la acuratețe maximă.",
      faq4Q: "Cum folosesc personalizatorul din Prompt Studio?",
      faq4A: "Deschide pagina Prompturi AI, completează o singură dată Numele Proiectului, Nișa, Publicul Țintă și Tonul Vizual, iar toate cele 30 de planuri se actualizează live pentru copiere cu 1 clic.",
      faq5Q: "Îmi salvează Launch Gate progresul?",
      faq5A: "Da. Lista de verificare, termenii stăpâniți, sarcinile din plan, tema aleasă și limba rămân salvate local în browser prin localStorage, fără nicio urmărire.",
      faq6Q: "Pot folosi aceste prompturi cu React, Next.js sau HTML simplu?",
      faq6A: "Da. Fiecare pas vizează inginerie web universală: tokeni, încadrare concentrică, Core Web Vitals, accesibilitate, Schema conectată și anteturi de securitate HTTP pe orice stack.",

      /* Resources & Footer */
      resourcesTitle: "36 de Documentații Oficiale, Sisteme de Design & Standarde Deschise",
      resourcesSub: "Documentație primară de la Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare și W3C.",
      supportTitle: "Construiește și lansează site-uri mai bune gratuit",
      supportDesc: "Educație vizuală open-source pentru web designeri AI moderni. Explorează toate cele 30 de prompturi de producție, urmărește planul în 7 faze sau oferă o stea pe GitHub.",
      btnGithubRepo: "Depozit GitHub",
      footerResources: "Resurse",
      footerProject: "Proiect",
      footerFaq: "Întrebări Frecvente",
      footerTag: "Referință Vizuală Deschisă în 14 Limbi pentru Web Designeri AI Moderni",
      footerLegal: "Licență MIT · Zero Urmărire · Zero Paywall",

      /* Roadmap & 404 */
      roadmapTitle: "Program de Măiestrie în 7 Faze Pas-cu-Pas",
      roadmapLead: "Urmează secvența exactă de învățare concepută pentru designerii AI moderni care livrează proiecte complete de producție fără cod scris manual.",
      progressPlan: "PROGRESUL PROGRAMEI",
      errTitle: "HTTP 404: Pagină în Afara Grilei",
      errDesc: "Această adresă URL nu există. O arhitectură curată de producție returnează un status 404 real, cu paritate instantanee de temă și căi clare înapoi în site.",
      errBack: "Înapoi la Plinta",

      nonBgNotice: "Interfața, cele 9 laboratoare, Launch Gate, întrebările frecvente, titlurile/explicațiile prompturilor și rezumatul planului de studiu sunt traduse nativ în română, în timp ce șabloanele tehnice de prompturi și definițiile detaliate ale celor 660 de termeni rămân în engleza tehnică internațională.",

      auditBefore: [
        { k: "theme-fouc", d: "Flash alb la schimbarea paginii în modul întunecat", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Bară de derulare orizontală (+28px) la lățime 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Imaginea Hero folosește loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contrastul textului secundar este 3.2:1 (necesită 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Lipsește configurarea anteturilor de securitate CSP sau HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script de pornire în head + sincronizare bfcache active", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero depășiri pe 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preîncărcare WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tot textul și suprafețele întunecate >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff pregătite", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Script Zero-FOUC Dark/Light în <head> + sincronizare bfcache pageshow",
        g2: "Tokeni de culoare disciplinați 60-30-10 & raze concentrice de chenar",
        g3: "Zero depășire orizontală la 390px și 320px + ținte tactile 44px",
        g4: "Contrast WCAG 2.2 AA (>= 4.5:1) & inele vizibile :focus-visible",
        g5: "Imaginea Hero LCP are fetchpriority='high' (niciodată lazy-load)",
        g6: "Atribute width/height explicite pe toate imaginile & fonturi de rezervă calibrate metric (CLS 0)",
        g7: "Tranziții strict GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Fonturi WOFF2 subsetate găzduite local + scripturi JS amânate (defer)",
        g9: "Tag <title> unic, <meta description>, canonical & Open Graph 1200x630",
        g10: "Schemă JSON-LD @graph conectată (Organization + WebSite + FAQ)",
        g11: "Rezumate H2 Answer-First 40-60 cuvinte + tabele HTML de comparație semantice",
        g12: "robots.txt (boți de căutare AI configurați), sitemap.xml & /llms.txt",
        g13: "Anteturi de Securitate HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Pagină 404 personalizată + formular de contact testat cu honeypot anti-spam",
        g15: "Zero chei API/fișiere .env expuse & .gitignore curat",
        g16: "SSL HTTPS verificat, analiză axată pe confidențialitate & trimitere în Search Console"
      },

      prompts: {
        p01: {
          title: "Construcție Site Emblematic Pas-cu-Pas (Calibru de Premii)",
          why: "Un plan clar în 5 pași care ghidează orice agent AI de la un folder gol la un site coerent, de nivelul unei galerii, fără clișee de șabloane."
        },
        p02: {
          title: "Secțiune Hero Atmosferică cu Previzualizare Live Încadrată",
          why: "Proiectează un prim ecran de neuitat combinând un gradient texturat la orizont, tipografie monumentală, navigare flotantă și un cadru interactiv."
        },
        p03: {
          title: "Arhitectură Temă Luminoasă & Întunecată Fără Erori (Zero-FOUC)",
          why: "Elimină definitiv clipirea temei la navigarea între pagini, în cache-ul Înapoi/Înainte (bfcache) și în diagramele SVG nepotrivite."
        },
        p04: {
          title: "Footer Monumental Semnătură cu Strălucire Atmosferică",
          why: "Transformă partea de jos a site-ului într-o bandă editorială iconică de încheiere, cu navigare clară, îndemn la conversie și logotip pe toată lățimea."
        },
        p05: {
          title: "Secțiuni Narative Card-în-Card Alternante cu Elemente Interactive",
          why: "Înlocuiește blocurile plictisitoare de text cu carduri 50/50 alternante ce găzduiesc mini-UI-uri interactive, comutatoare live și încadrare concentrică."
        },
        p06: {
          title: "Micro-Interacțiuni Tactile 60fps & Coregrafie Scroll pe GPU",
          why: "Adaugă reactivitate de nivel hardware butoanelor, taburilor, ferestrelor și animațiilor la scroll strict pe straturi GPU, cu siguranță reduced-motion."
        },
        p07: {
          title: "Modul Interactiv de Comparație Înainte vs. După",
          why: "Construiește un bloc vizual clar de comparație (ramificat dintr-un prompt spre rezultat Amator vs. Finisat) care convinge cumpărătorii instantaneu."
        },
        p08: {
          title: "Componentă Interactivă Live Playground / Micro-Unealtă",
          why: "Creează un widget interactiv fără înregistrare, cu răspuns instantaneu (calculator, configurator sau vizualizator), ce crește dramatic implicarea și backlinkurile."
        },
        p09: {
          title: "Optimizare Completă Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimizează sistematic viteza de încărcare, interactivitatea și stabilitatea layout-ului pentru scoruri 95-100 în Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline de Tipografie WOFF2 Găzduită Local & Scară Fluidă",
          why: "Configurează tipografie fluidă clară cu fonturi WOFF2 subsetate local, fallback-uri calibrate metric și ritm de lectură fără efort."
        },
        p11: {
          title: "Pipeline Media Responsiv (AVIF/WebP, srcset, Postere Video)",
          why: "Elimină încărcăturile media uriașe de câțiva megabytes prin livrare AVIF/WebP, lățimi srcset responsive și postere video ușoare."
        },
        p12: {
          title: "Dietă de Cod de Producție & Eliminarea Dependențelor Inutile",
          why: "Înlătură CSS-ul nefolosit, pachetele terțe grele și învelișurile DOM redundante pentru un frontend suplu, rapid și ușor de întreținut."
        },
        p13: {
          title: "Refacere de Precizie a Layout-ului Mobil 390px & 320px",
          why: "Garantează că fiecare secțiune, tabel, antet și modal se simte nativ pe smartphone-uri de 390px și 320px fără nicio tăiere orizontală."
        },
        p14: {
          title: "Finisare Completă Accesibilitate WCAG 2.2 AA & Tastatură",
          why: "Întărește contrastul, navigarea din tastatură, stările ARIA, gestionarea focusului și reperele semantice pentru a trece curat WCAG 2.2 AA."
        },
        p15: {
          title: "Texte cu Conversie Mare & Optimizare Funnel Fără Fricțiune (CRO)",
          why: "Elimină expresiile AI vagi, ascute claritatea valorii, optimizează ierarhia CTA și înlătură fricțiunea din formularele de contact și înscriere."
        },
        p16: {
          title: "Stări Limită Complete: Skeletons de Încărcare, Gol, Eroare & 404",
          why: "Finisează fiecare stare reală—skeletons, căutări fără rezultate, erori de formular și o rută 404 personalizată—ca produsul să pară complet."
        },
        p17: {
          title: "Configurare Completă SEO Tehnic, Meta Tag-uri, Open Graph & Sitemap",
          why: "Configurează indexarea tehnică curată, titluri/descrieri unice, canonice, carduri sociale 1200x630, robots.txt și sitemap-uri XML."
        },
        p18: {
          title: "Arhitectură JSON-LD Schema Conectată (@graph) pe Entități",
          why: "Construiește un grafic Schema.org JSON-LD @graph curat și interconectat care leagă entitatea brandului, site-ul, serviciile și FAQ fără erori."
        },
        p19: {
          title: "Arhitectură GEO & AIO pentru Citări în Căutarea AI",
          why: "Structurează titlurile, rezumatele Answer-First, tabelele de comparație semantice, permisiunile crawlerilor și /llms.txt pentru citări AI precise."
        },
        p20: {
          title: "Sistem Multilingv (i18n) Curat cu Comutare Instantanee",
          why: "Conectează un dicționar UI curat cu selector de steaguri, preferință de limbă salvată, actualizări DOM instantanee și zero resturi netraduse."
        },
        p21: {
          title: "Anteturi de Securitate & Reguli Caching de Producție (Vercel / Cloudflare)",
          why: "Generează anteturi HTTP de securitate gata de utilizare și reguli de caching imuabile la margine pentru Vercel, Cloudflare Pages sau Netlify."
        },
        p22: {
          title: "Formular de Contact & Lead-uri de Producție (Validare, Anti-Spam, Livrare)",
          why: "Conectează un formular cu validare accesibilă, protecție honeypot anti-spam, trimitere serverless de email și feedback clar pentru utilizator."
        },
        p23: {
          title: "Audit Necruțător Pre-Lansare & Pas Instantaneu de Corecție",
          why: "Obligă AI-ul să renunțe la complimente, să inspecteze fiecare fișier pentru defecte reale, să le ordoneze și să le repare într-un singur pas curat."
        },
        p24: {
          title: "Lansare Live, DNS Domeniu Propriu, Analiză & Predare către Client",
          why: "Creează un ghid complet de lansare de la Git -> Vercel/Cloudflare, configurare DNS/SSL, analiză orientată spre confidențialitate și documentație de predare."
        },
        p25: {
          title: "Arhitectură de Producție Next.js App Router + Tailwind CSS v4",
          why: "Urmează arhitectura oficială Next.js 15/16 și Tailwind v4: RSC implicit, componente client minime, next/font, next/image, Metadata API și carduri next/og."
        },
        p26: {
          title: "Suită GSAP Gratuită (ScrollTrigger + SplitText + Flip) & Lenis",
          why: "Coregrafiază animații de nivel agenție sincronizate cu Lenis, impunând gsap.context(), matchMedia() și siguranța pentru mișcare redusă."
        },
        p27: {
          title: "Hero 3D Three.js / React Three Fiber (Draco, KTX2 & Zero Scurgeri VRAM)",
          why: "Livrează un hero 3D interactiv ușor și fluid cu compresie Draco + KTX2, dpr limitat, randare la cerere, eliberare GPU completă și fallback WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + Webhook-uri Stripe Idempotente & Resend",
          why: "Securizează autentificarea SaaS, Postgres Row Level Security, webhook-urile de facturare Stripe verificate și emailurile tranzacționale autentificate."
        },
        p29: {
          title: "Finisare la Standard Big-Tech & Senior (C.R.A.P., Grid 8px & Cazuri Limită)",
          why: "Aplică standardele de măiestrie de la Apple HIG, Stripe și Linear: spațiere strictă 4/8px, C.R.A.P., umbre stratificate și testare extremă a cazurilor limită."
        },
        p30: {
          title: "Playwright E2E, Regresie Vizuală & Pipeline GitHub Actions CI/CD",
          why: "Configurează teste Playwright automate, capturi de regresie vizuală pe mai multe rezoluții și o poartă de calitate GitHub Actions înainte de producție."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Săptămânile 1 până la 2",
          title: "Bazele Măiestriei Vizuale & Designului Grafic",
          summary: "Înainte să urmărești trucuri software sau tendințe vizuale, stăpânește cei cinci piloni permanenți: tipografia, ierarhia, sistemele de grile, culoarea și spațiul negativ. Aceștia guvernează deopotrivă afișe, identități, aplicații mobile și site-uri."
        },
        "phase-2": {
          weeks: "Săptămânile 3 până la 4",
          title: "Măiestrie UI, Auto Layout, Componente & Design Systems",
          summary: "Treci de la imagini statice la ingineria sistematică a interfețelor. Stăpânește grila spațială de 8px, tokenii de design, stările interactive ale componentelor și verificarea contrastului WCAG."
        },
        "phase-3": {
          weeks: "Săptămânile 5 până la 6",
          title: "Psihologia UX, Arhitectura Informației & Testarea Uzabilității",
          summary: "Aceasta separă decoratorii vizuali de designerii de produs valoroși. Învață psihologia deciziei umane, fluxurile fără fricțiune, auditurile euristice și testarea reală a uzabilității."
        },
        "phase-4": {
          weeks: "Săptămânile 7 până la 8",
          title: "Arhitectură Web, Fluență HTML/CSS, Mișcare & Performanță",
          summary: "Chiar dacă te specializezi în design, stăpânirea HTML-ului semantic, a modelului CSS Box, Grid/Flexbox, tipografiei fluide clamp() și Core Web Vitals îți multiplică valoarea."
        },
        "phase-5": {
          weeks: "Săptămânile 9 până la 10",
          title: "Stăpânire Completă SEO: Tehnic, On-Page & Off-Page",
          summary: "Înțelege cum motoarele de căutare parcurg, randează, indexează și clasează paginile. Un site superb fără vizibilitate organică este un panou publicitar în deșert."
        },
        "phase-6": {
          weeks: "Săptămânile 11 până la 12",
          title: "AIO, GEO, CEO / SXO & Flux de Lucru Senior cu Clienții",
          summary: "Unește toate abilitățile în cea mai căutată competență de astăzi: construirea de site-uri și motoare de conținut care urcă în Google, obțin citări în ChatGPT/Perplexity/Gemini și transformă vizitatorii în venituri."
        },
        "phase-7": {
          weeks: "Săptămânile 13 până la 14",
          title: "Web Designer AI Modern (Fără Cod): De la Brief la Lansarea Live",
          summary: "Tot ce ai nevoie pentru a livra singur site-uri complete la nivel de agenție cu agenți AI, fără cod scris manual: specificații DESIGN.md, fluxuri MCP, Git, Vercel/Cloudflare, DNS, formulare, analiză GDPR și predare către client."
        }
      }
    },

    uk: {
      /* Navigation & Common */
      skipLink: "Перейти до вмісту",
      navAtlas: "Plinta",
      navGodMode: "Гід God-Mode",
      navTools: "Інструменти (47)",
      navArticles: "Статті",
      navHistory: "Історія",
      catArtSketch: "Мистецтво та Ескізи",
      catArch: "Архітектура та Історія",
      catBackend: "Бекенд і Системи",
      catDevops: "Безпека, Git і DevOps",
      catAiEng: "AI Інженерія та Senior",
      eli5Tag: "УЯВИ ЦЕ ЯК:",
      lvlLabel: "РІВЕНЬ:",
      lvlAll: "Усі рівні",
      lvlNewbie: "Новачок",
      lvlJunior: "Джуніор",
      lvlSenior: "Сіньйор",
      navLabs: "Лабораторії",
      navAiPrompts: "AI-промпти",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Словник (660)",
      navRoadmap: "Дорожня карта",
      themeTitle: "Перемкнути темну / світлу тему",
      chooseLangLabel: "Обрати мову",
      menuLabel: "Меню",

      /* Hero */
      heroBadgeNew: "НОВЕ",
      heroPill: "30 покрокових промптів для продакшн-сайтів ->",
      heroTitle: "Візуальний атлас майстерності для AI веб-дизайнерів",
      heroLead: "Опануйте 660 реальних термінів із графічного дизайну, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, безпеки Supabase/Stripe та SEO/AIO/GEO без ручного написання коду.",
      heroCopyPill: "$ Скопіювати 1-рядкову продакшн-специфікацію",
      ctaLabs: "Відкрити 9 лабораторій",
      ctaPrompts: "30 продакшн-промптів",
      ctaRoadmap: "Покроковий план",
      ctaGlossary: "Назад до словника (660)",
      copiedShort: "Скопійовано!",

      /* Hero Showcase */
      scTabTokens: "Токени 60-30-10",
      scTabChecks: "Самоперевірка",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "ГОТОВО ДО ПРОДАКШНУ",
      scTokTitle: "Мінеральний папір + концентрична глибина",
      scTokDesc: "Дисципліноване співвідношення 60% спокійного полотна, 30% піднятих карток і 10% яскравого кобальтового акценту надає сайтам впевненості у світлій та темній темах.",
      sw60: "60% Фон",
      sw30: "30% Поверхня",
      sw10: "10%",
      scKpiContrast: "Контраст",
      scKpiRadii: "Радіуси",
      scKpiConcentric: "Концентричні",
      scKpiTheme: "Тема",
      scKpiZeroFouc: "Нуль FOUC",
      scChkTitle: "Перевіряйте кожен екран перед релізом",
      scChkDesc: "Якісне керування AI не закінчується на десктопі 1440px. Перевіряйте планшет 768px, смартфон 390px, розмір сенсорних кнопок, рамки фокусу та збереження теми під час навігації Назад/Вперед.",
      scChk1Desc: "0px горизонтального скролу в усіх секціях",
      scChk2Desc: "Усі кнопки та посилання >= 44x44px",
      scChk3Desc: "Жодного блимання при оновленні чи кнопці Назад",
      scVitTitle: "Швидкість до 2 секунд і нульовий стрибок макета",
      scVitDesc: "Попередньо завантажуйте критичні WOFF2-підмножини, задавайте fetchpriority=\"high\" для LCP-медіа, фіксуйте width/height зображень і анімуйте лише GPU-властивості.",
      scVitClsNote: "Нуль зсуву",
      scGeoTitle: "Топ у Google та цитування в AI-пошуку",
      scGeoDesc: "Поєднуйте Answer-First резюме на 40-60 слів під описовими H2 із семантичними таблицями порівняння, пов’язаними сутностями JSON-LD @graph, правилами для AI-ботів і /llms.txt.",
      scGeoSchema: "Схема",
      scGeoConnected: "Зв’язана",
      scGeoBots: "GEO-боти",
      scGeoOpen: "Відкриті",
      scGeoIndex: "Індекс",
      scGeoAiReady: "Готово для AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Правило читабельного тексту",
      cheat1Rule: "Мінімум 16px шрифт, міжрядковий інтервал 1.55-1.65, до 65 символів у рядку.",
      cheat2Label: "Поріг контрасту WCAG",
      cheat2Rule: "Звичайний текст >= 4.5:1 контрасту; великі заголовки та іконки >= 3:1.",
      cheat3Label: "Мобільна ціль за Фіттсом",
      cheat3Rule: "Кожна сенсорна кнопка, чип і пункт меню має висоту >= 44px на смартфоні.",
      cheat4Label: "GPU-анімація Ease-Out",
      cheat4Rule: "Анімуйте лише transform та opacity з ease-out; забороніть зсуви макета.",
      cheat5Label: "Стандарт продакшн-швидкості",
      cheat5Rule: "Швидкий Hero (LCP), нуль зсуву (CLS 0), миттєвий відгук кліку (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Побачте прірву між шаблонним AI та продакшн-майстерністю",
      storiesSub: "Натискайте інтерактивні перемикачі всередині кожної картки, щоб побачити, як інженерна дисципліна змінює візуал, швидкість і конверсію.",
      story1Title: "Виявляйте приховані візуальні та темні баги до користувачів",
      story1Desc: "Сирі AI-генерації часто залишають білі спалахи при переходах, переповнення на 390px, повільні hero-зображення та слабкий контраст. Перемикайтеся між Раундом 1 та фінальним виправленням.",
      storyAuditHead: "Перевірки браузера й теми",
      storyAuditBtnFix: "Запустити продакшн-фікс ->",
      storyAuditBtnRaw: "Показати проблеми Раунду 1",
      storyAuditR1: "Раунд 1 (Сирий результат AI)",
      storyAuditR2: "Раунд 2 (Виправлено)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Швидкість і візуальна ієрархія примножують конверсію",
      story2Desc: "Кожна заощаджена секунда Largest Contentful Paint і кожен усунений стрибок макета підвищують утримання на мобільних. Порівняйте важкий шаблон із легкою продакшн-збіркою.",
      storyPerfBtnUnopt: "Порівняти неоптимізований шаблон",
      storyPerfBtnOpt: "Застосувати продакшн-оптимізацію ->",
      storyPerfHead: "Продакшн-телеметрія",
      storyPerfSub: "Мобільні дані за 7 днів",
      kpiLcpSpeed: "Швидкість LCP",
      kpiClsShift: "Зсув CLS",
      kpiConversion: "Конверсія",
      dayMon: "Пн", dayTue: "Вт", dayWed: "Ср", dayThu: "Чт", dayFri: "Пт", daySat: "Сб", daySun: "Нд",

      /* Prompt Fork Comparison */
      promptsTitle: "Та сама AI-модель. Зовсім інший продукт.",
      promptsSub: "Точна професійна термінологія та чіткі покрокові інструкції прибирають аматорські шаблони вже з першої генерації.",
      forkSharedLabel: "СПІЛЬНА МЕТА",
      forkSharedGoal: "Створити швидкий висококонверсійний SaaS- або студійний сайт, який бездоганно виглядає на десктопі та смартфоні 390px, підтримує ідеальну темну тему й ранжується в Google та AI-пошуку.",
      forkBadPill: "Нечіткий 1-рядковий промпт",
      forkBadQuote: "\"Зроби мені крутий сучасний сайт з анімаціями, темною темою і SEO.\"",
      forkBad1: "Стандартний фіолетовий градієнт під центрованим шаблонним текстом",
      forkBad2: "3 однакові блоки з іконками та порожніми кліше",
      forkBad3: "Білий спалах екрана при навігації в темному режимі",
      forkBad4: "Горизонтальний скрол на 390px + важкі 4MB зображення",
      forkBad5: "Відсутні JSON-LD Schema, OG-картки та CSP-заголовки",
      forkWinPill: "Покроковий продакшн-промпт",
      forkWinQuote: "\"Крок 1: 60-30-10 токени + zero-FOUC head boot. Крок 2: атмосферний hero + clamp(). Крок 3: 390px і кнопки 44px. Крок 4: LCP < 1.8s, WCAG AA, JSON-LD @graph і CSP-заголовки.\"",
      forkWin1: "Ієрархія поверхонь рівня галереї (мінеральний папір або обсидіан)",
      forkWin2: "Концентричне обрамлення, тонке зерно плівки, тактильний відгук 60fps",
      forkWin3: "Zero-FOUC тема + синхронізація кешу Назад/Вперед",
      forkWin4: "1.1s LCP, 0.00 CLS, перевірений контраст WCAG 2.2 AA",
      forkWin5: "Повне SEO/AIO/GEO + заголовки безпеки Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Усі (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Графічний дизайн",
      catWeb: "Веб та анімація",
      catUiux: "UI / UX та CRO",
      catSeo: "Технічне SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Продакшн та безпека",
      catIcm: "Workspace / ICM",
      descGraphic: "Типографіка, кернінг, CMYK/RGB/Pantone, вильоти під друк (bleed), вектор і растр, зерно плівки та оптичне кадрування.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, Scroll-Driven Animations, View Transitions та Zero-FOUC.",
      descUiux: "Гештальт-психологія, закони Фіттса й Хіка, WCAG 2.2 AA, Optimistic UI, Skeleton-завантажувачі та конверсійні форми.",
      descSeo: "Гігієна сканування/індексації, Search Intent, тематичні кластери, зв’язана Schema JSON-LD @graph та Core Web Vitals.",
      descAiSearch: "AI Overviews, цитування в ChatGPT та Perplexity, доступ OAI-SearchBot, узгодженість сутностей, llms.txt та SXO.",
      descAiWork: "Заголовки безпеки CSP та HSTS, кешування Brotli/Edge CDN, DNS Vercel/Cloudflare, GDPR-аналітика та передача клієнту.",

      /* 9 Visual Labs */
      labsTitle: "9 інтерактивних візуальних лабораторій",
      labsSub: "Кожна діаграма математично точна до реальних стандартів вебу й друку. Рухайте повзунки та перемикайте пресети, щоб відчути майстерність наживо.",
      tab1: "Типографіка і друк",
      tab2: "Box Model і сітка",
      tab3: "60-30-10 і WCAG",
      tab4: "Гештальт і токени",
      tab5: "Пошук і CWV",
      tab6: "Flexbox проти Grid",
      tab7: "Криві руху",
      tab8: "Ієрархія і CRO",
      tab9: "Генератор OKLCH",
      lab1SampleHead: "Типографічна майстерність і ритм",
      lab1SampleBody: "Оптимальна довжина рядка (Measure) тримається між 55 і 75 символами (ch) з інтерліньяжем 1.55–1.65. Великі заголовки охайно ущільнюються трекінгом від -0.02em до -0.04em.",
      lab1Size: "Розмір заголовка",
      lab1Tracking: "Трекінг (letter-spacing)",
      lab1Leading: "Інтерліньяж (line-height)",
      lab1Measure: "Ширина рядка (Measure)",
      lab1Print1: "Тримайте логотипи й текст усередині зеленої безпечної зони.",
      lab1Print2: "Розширюйте фон аж до зовнішнього вильоту (bleed) 3mm.",
      lab2Sizing: "box-sizing (порівняння точної геометрії)",
      lab2Width: "Задана ширина",
      lab2Padding: "Внутрішній відступ (Padding)",
      lab2Border: "Рамка (Border)",
      lab2Margin: "Зовнішній відступ (Margin)",
      lab3PreviewTitle: "Баланс 60-30-10 і живий контраст WCAG",
      lab3PreviewDesc: "Основний текст (16px) вимагає контрасту >= 4.5:1 (WCAG AA). Залишайте акцент лише для головних CTA.",
      lab3Cta: "10% Акцентний CTA",
      lab3Ratio: "КОЕФІЦІЄНТ КОНТРАСТУ",
      lab3Presets: "Готові палітри 60-30-10",
      lab3Preset1: "Мінеральний кобальт",
      lab3Preset2: "Темний обсидіан",
      lab3Preset3: "Ботанічна",
      lab3Preset4: "Сигнальний корал",
      lab3Ink: "Колір тексту HEX",
      lab3Bg: "Колір фону HEX",
      lab4Prox: "Близькість",
      lab4ProxD: "Самий лише відступ чисто групує елементи без обгортання всього у важкі рамки.",
      lab4Sim: "Подібність",
      lab4SimD: "Спільні колір і форма миттєво сигналізують про спільну функцію або статус.",
      lab4Clos: "Замкненість (Каніжа)",
      lab4ClosD: "Мозок сприймає цілісну фігуру, навіть якщо контур не промальовано повністю.",
      lab4Cont: "Неперервність",
      lab4ContD: "Погляд природно слідує за плавними лініями потоку через макети й графіки.",
      lab4Fig: "Фігура / Фон",
      lab4FigD: "Сильний тональний поділ виразно висуває діалоги й головні картки наперед.",
      lab4Com: "Спільна область",
      lab4ComD: "Легкий відтінок фону групує елементи швидше, ніж товсті рамки.",
      lab4Tokens: "3-рівневий каскад Design Tokens",
      lab4Fitts: "Закон Фіттса (сенсорна ціль)",
      lab5Info: "Інформаційний запит",
      lab5Comm: "Комерційне порівняння",
      lab5Trans: "Локально / Купити зараз",
      lab5SeoH: "Органічне ранжування",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Цитування LLM",
      lab5CeoH: "UX і конверсія",
      lab5CwvTitle: "Core Web Vitals (Точні пороги)",
      lab5Lcp: "LCP (Завантаження)",
      lab5Inp: "INP (Чуйність)",
      lab5Cls: "CLS (Візуальна стабільність)",
      lab6Title: "1D Flexbox проти 2D CSS Grid",
      lab6Desc: "Використовуйте Flexbox для одновісних панелей і рядків кнопок; CSS Grid — для 2D Bento-сіток та архітектури сторінки.",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 колонки",
      lab6Gap: "Проміжок контейнера (Gap)",
      lab7Linear: "Лінійна (роботизована: уникайте в UI)",
      lab7EaseIn: "Ease-In (відчувається мляво при кліку)",
      lab7EaseOut: "Ease-Out (чіткий стандарт UI)",
      lab7Spring: "Тактильна пружина з перельотом",
      lab7Title: "Відчуйте, чому Ease-Out перемагає в кожному UI",
      lab7Desc: "Усі 4 шайби фінішують в одну й ту саму мілісекунду, проте Ease-Out здається миттєвою, бо реагує вже на 1-му кадрі.",
      lab7Dur: "Тривалість переходу",
      lab7Btn: "Запустити забіг (порівняти криві)",
      lab8BeforeBtn: "До: Рівноважний безлад",
      lab8AfterBtn: "Після: Ієрархія фон Ресторфф",
      lab8Sub: "Ідентичні текст і ціни: змінюється лише візуальна ієрархія.",
      lab8Rec: "Рекомендовано",
      lab8NoteBefore: "ДО: Рівна вага, конкуруючі рамки, нуль фокусу — відвідувач завмирає (закон Хіка) і йде.",
      lab8NoteAfter: "ПІСЛЯ: Чіткий контраст масштабу, фокусний тариф фон Ресторфф, стриманий акцент 60-30-10 і легке сканування.",
      lab9Title: "OKLCH-генератор світлих і темних токенів",
      lab9Desc: "Змістіть один кут відтінку (Hue), щоб миттєво згенерувати перцептивно збалансовані CSS-токени для світлого паперу, темного обсидіану та яскравого акценту.",
      lab9Hue: "Кут відтінку бренду (0-360°)",
      lab9Chroma: "Насиченість акценту (Chroma)",
      lab9Copy: "Скопіювати CSS-токени Light & Dark",
      lab9Copied: "CSS-токени скопійовано!",

      /* Launch Gate */
      gateTitle: "Інтерактивний Production Launch Gate",
      gateSub: "Позначте кожен інженерний критерій, який ваш сайт уже проходить. Потім скопіюйте автоматично згенерований покроковий AI-промпт, що виправляє ЛИШЕ прогалини, які залишилися.",
      gateScoreLabel: "ОЦІНКА ГОТОВНОСТІ",
      gateCopyFix: "Скопіювати AI-промпт для невідмічених пунктів",
      gateReset: "Скинути чеклист",
      gateReadyAll: "16/16 Готово до релізу!",
      gateCopiedPrefix: "Промпт виправлення скопійовано!",
      gateRemainingTpl: "{done}/{total} пройдено — залишилося {left}",
      gateTrackVisual: "Візуал і тема",
      gateTrackSpeed: "Швидкість і Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Безпека і запуск",

      /* Prompts Studio */
      bpTitle: "30 продакшн-промптів для створення сайтів",
      bpSub: "Чіткі 5-крокові промпти для вражаючих сайтів, Next.js + Tailwind v4, безкоштовного GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO та заголовків безпеки.",
      bpViewAll: "Відкрити Prompt Studio (Усі 30 + жива підстановка)",
      promptsPageTitle: "30 продакшн AI-промптів для сайтів",
      promptsPageLead: "Заповніть дані свого проєкту один раз нижче, і кожен покроковий план оновиться наживо. Охоплює вражаючі збірки, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO та Playwright CI.",
      promptsSearchPh: "Шукати кроки: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Назва",
      varNicheLabel: "[NICHE] Ніша",
      varAudienceLabel: "[AUDIENCE] Аудиторія",
      varMoodLabel: "[MOOD] Візуальний тон",
      varProjectPh: "напр. Atelier Solis",
      varNichePh: "напр. бутикова архітектурна студія",
      varAudiencePh: "напр. власники будинків і засновники",
      varMoodPh: "напр. архітектурний мінеральний папір + кобальт",
      pCatAll: "Усі (30)",
      pCatBuild: "01. Вражаюча збірка",
      pCatCraft: "02. Інтерактив і рух",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Швидкість і Vitals",
      pCatUx: "05. Мобільні та WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Продакшн і запуск",
      promptLangNote: "Англійський промпт (оптимізовано для AI)",
      copyBtn: "Копіювати промпт",
      copiedBtn: "Скопійовано!",
      emptyPrompts: "Не знайдено промптів за запитом",

      /* Gallery */
      gal1Title: "Графічна майстерність і системи кольору",
      gal1Sub: "CMYK, Pantone, Bleed, оптична ієрархія",
      gal2Title: "UI-системи та інтерактивна майстерність",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Простір, сітки та швидкість",
      gal3Sub: "Subgrid, анімація 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Матриця сучасного пошуку: SEO, AIO, GEO, CEO та SXO",
      matrixSub: "Точні відмінності між дисциплінами пошуку й конверсії та що саме потрібно оптимізувати на продакшн-сайтах.",
      thAcronym: "Акронім",
      thFullName: "Повна назва",
      thSurface: "Платформа",
      thOptimize: "Що оптимізувати",
      thKpi: "Ключовий KPI",
      mxSeoOpt: "Гігієна Crawl/Index, Core Web Vitals, On-Page ієрархія, Schema JSON-LD, тематичні кластери та зворотні посилання.",
      mxSeoKpi: "Позиції, кліки, CTR",
      mxAioOpt: "Answer-First резюме на 40–60 слів одразу під H2, чисті HTML-списки та докази E-E-A-T.",
      mxAioKpi: "Цитування в AI Overview",
      mxGeoOpt: "Перевірювані метрики, HTML-таблиці порівняння, Entity Schema (sameAs), AI-краулери та /llms.txt.",
      mxGeoKpi: "Частка згадок у LLM",
      mxCeoOpt: "Системна експертна публікація (Pillar + Cluster + інтерактивні інструменти), що живить SEO і GEO.",
      mxCeoKpi: "Тематичний авторитет",
      mxSxoOpt: "Завантаження до 1.8s, чіткий мобільний UI, легкі форми без тертя та ясна візуальна ієрархія.",
      mxSxoKpi: "Коефіцієнт конверсії (%)",

      /* Encyclopedia */
      glossaryTitle: "Повна енциклопедія: 660 термінів майстерності та стеку",
      glossarySub: "Шукайте серед 660 реальних понять із графічного дизайну, Next.js App Router, GSAP, Tailwind v4, Three.js, систем Big-Tech, Supabase RLS, Stripe та SEO/AIO/GEO.",
      searchPlaceholder: "Пошук серед 660 термінів: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ЗАСВОЄНО",
      loadMore: "Завантажити ще терміни",
      showAll: "Показати всі 660",
      practiceTag: "НА ПРАКТИЦІ / AI:",
      emptyTerms: "Не знайдено термінів за запитом",

      /* FAQs */
      faqTitle: "Поширені запитання",
      faq1Q: "Чи потрібно вміти програмувати, щоб користуватися Plinta?",
      faq1A: "Ні. Кожен термін, візуальна лабораторія та 5-кроковий промпт створені для сучасних дизайнерів, які керують AI-інструментами (Antigravity, Claude, Cursor, Lovable, Bolt) без ручного кодування.",
      faq2Q: "Чи є Plinta на 100% безкоштовним і відкритим?",
      faq2A: "Так. Проєкт випущено під ліцензією MIT без платних підписок, реєстрацій та API-ключів. Усе, чого навчають на дорогих дизайн-курсах, відкрито задокументовано тут.",
      faq3Q: "Чому самі AI-промпти залишаються англійською мовою?",
      faq3A: "Навіть коли ви переглядаєте інтерфейс будь-якою з 14 мов, збереження шаблонів промптів точною англійською гарантує максимальну точність роботи AI-моделей зі стандартами CSS, WCAG, SEO та безпеки.",
      faq4Q: "Як користуватися конструктором у Prompt Studio?",
      faq4A: "Відкрийте сторінку AI-промптів, один раз заповніть Назву проєкту, Нішу, Цільову аудиторію та Візуальний тон — і всі 30 продакшн-шаблонів оновляться наживо для копіювання в 1 клік.",
      faq5Q: "Чи зберігає Launch Gate мій прогрес?",
      faq5A: "Так. Ваш чеклист, засвоєні терміни, завдання дорожньої карти, вибір теми та мова зберігаються локально в браузері через localStorage без жодного стеження.",
      faq6Q: "Чи підходять ці промпти для React, Next.js або звичайного HTML?",
      faq6A: "Так. Кожен крок фокусується на універсальній веб-інженерії: токенах, концентричній верстці, Core Web Vitals, доступності, зв’язаній Schema та заголовках безпеки HTTP для будь-якого стеку.",

      /* Resources & Footer */
      resourcesTitle: "36 офіційні документації, дизайн-системи та відкриті стандарти",
      resourcesSub: "Першоджерела документації від Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare та W3C.",
      supportTitle: "Створюйте й запускайте кращі сайти безкоштовно",
      supportDesc: "Відкрита візуальна освіта для сучасних AI веб-дизайнерів. Досліджуйте всі 30 продакшн-промптів, проходьте 7-фазну дорожню карту або поставте зірку на GitHub.",
      btnGithubRepo: "Репозиторій GitHub",
      footerResources: "Ресурси",
      footerProject: "Проєкт",
      footerFaq: "Поширені запитання",
      footerTag: "Відкритий 14-мовний візуальний довідник для сучасних AI веб-дизайнерів",
      footerLegal: "Ліцензія MIT · Нуль стеження · Без платних стін",

      /* Roadmap & 404 */
      roadmapTitle: "Покрокова 7-фазна програма майстерності",
      roadmapLead: "Дотримуйтеся точної послідовності навчання, розробленої для сучасних AI-дизайнерів, які запускають повноцінні продакшн-проєкти без ручного програмування.",
      progressPlan: "ПРОГРЕС ПРОГРАМИ",
      errTitle: "HTTP 404: Сторінка поза сіткою",
      errDesc: "Цієї URL-адреси не існує. Чиста продакшн-архітектура повертає чесний статус 404 із миттєвою відповідністю теми та зрозумілим шляхом назад.",
      errBack: "Назад до Plinta",

      nonBgNotice: "Інтерфейс, 9 лабораторій, Launch Gate, поширені запитання, заголовки/пояснення промптів та огляд дорожньої карти перекладено українською мовою, тоді як технічні шаблони AI-промптів і докладні визначення 660 термінів залишаються міжнародною англійською для максимальної точності.",

      auditBefore: [
        { k: "theme-fouc", d: "Білий спалах при переході між сторінками в темній темі", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Горизонтальна смуга прокрутки (+28px) при ширині 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero-зображення використовує loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Контраст другорядного тексту 3.2:1 (потрібно 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Відсутня конфігурація заголовків безпеки CSP або HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Скрипт запуску в head + синхронізація bfcache активні", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Нуль переповнень на 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + попереднє завантаження WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Усі тексти й темні поверхні >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff готові", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC скрипт теми Dark/Light у <head> + синхронізація bfcache pageshow",
        g2: "Дисципліновані колірні токени 60-30-10 та концентричні радіуси рамки",
        g3: "Нульове горизонтальне переповнення на 390px і 320px + сенсорні зони 44px",
        g4: "Контраст WCAG 2.2 AA (>= 4.5:1) та видимі кільця :focus-visible",
        g5: "Hero LCP-зображення має fetchpriority='high' (ніколи не lazy-load)",
        g6: "Явні width/height на всіх зображеннях і метрично узгоджені fallback-шрифти (CLS 0)",
        g7: "Тільки GPU-переходи (transform/opacity) + prefers-reduced-motion",
        g8: "Локальні підмножини шрифтів WOFF2 + відкладені (defer) JS-скрипти",
        g9: "Унікальний <title>, <meta description>, canonical та Open Graph 1200x630",
        g10: "Зв’язана схема JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Answer-First H2-резюме на 40–60 слів + семантичні HTML-таблиці порівняння",
        g12: "robots.txt (налаштовані AI-боти), sitemap.xml та /llms.txt",
        g13: "HTTP-заголовки безпеки (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Брендована сторінка 404 + перевірена контактна форма з honeypot анти-спамом",
        g15: "Нуль відкритих API-ключів/файлів .env та чистий .gitignore",
        g16: "Підтверджений HTTPS SSL, приватна аналітика та подання в Search Console"
      },

      prompts: {
        p01: {
          title: "Покрокова побудова флагманського сайту (рівень нагород)",
          why: "Чіткий 5-кроковий план, що веде будь-якого AI-агента від порожньої папки до цілісного сайту рівня галереї без шаблонного шуму."
        },
        p02: {
          title: "Атмосферна секція Hero з обрамленим живим прев’ю",
          why: "Проєктує незабутній перший екран, поєднуючи текстурований градієнт горизонту, монументальну типографіку, плаваючу навігацію та інтерактивне вікно."
        },
        p03: {
          title: "Безпомилкова архітектура світлої та темної тем (Zero-FOUC)",
          why: "Назавжди усуває блимання теми при переходах між сторінками, у кеші Назад/Вперед (bfcache) та в невідповідних SVG-діаграмах."
        },
        p04: {
          title: "Фірмовий монументальний Footer з атмосферним сяйвом",
          why: "Перетворює низ сайту на виразну фінальну смугу з чіткою навігацією, закликом до дії та логотипом на всю ширину."
        },
        p05: {
          title: "Черговані історії «картка-в-картці» з інтерактивним візуалом",
          why: "Замінює нудні блоки тексту на секції 50/50 з інтерактивними міні-інтерфейсами, живими перемикачами та концентричним обрамленням."
        },
        p06: {
          title: "Тактильні мікро-взаємодії 60fps та GPU-хореографія скролу",
          why: "Додає апаратної чуйності кнопкам, вкладкам, підказкам і появам при скролі суворо на рівні GPU з підтримкою reduced-motion."
        },
        p07: {
          title: "Інтерактивний модуль порівняння «До і Після»",
          why: "Будує кришталево зрозумілий блок порівняння (розгалуження з 1 запиту на аматорський і відшліфований результат), що переконує миттєво."
        },
        p08: {
          title: "Інтерактивний живий плейграунд / мікро-інструмент",
          why: "Створює інтерактивний віджет без реєстрації з миттєвим зворотним зв’язком (калькулятор, конфігуратор або візуалізатор), що різко підвищує залученість."
        },
        p09: {
          title: "Повне налаштування Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Систематично оптимізує швидкість завантаження, інтерактивність і стабільність макета для 95–100 балів у Lighthouse Mobile."
        },
        p10: {
          title: "Локальна підмножена типографіка WOFF2 та плинна шкала",
          why: "Налаштовує чітку плинну типографіку з локальними WOFF2-шрифтами, метрично вирівняними fallback-ами та легким ритмом читання."
        },
        p11: {
          title: "Адаптивний медіа-пайплайн (AVIF/WebP, srcset, відеопостери)",
          why: "Прибирає багатомегабайтні зображення завдяки сучасному AVIF/WebP, адаптивним ширинам srcset і легким постерам для відео."
        },
        p12: {
          title: "Продакшн-дієта коду та очищення зайвих залежностей",
          why: "Видаляє невикористаний CSS, важкі сторонні бібліотеки та зайві DOM-обгортки, роблячи фронтенд легким, швидким і чистим."
        },
        p13: {
          title: "Точне доведення мобільної верстки для 390px і 320px",
          why: "Гарантує, що кожна секція, таблиця, шапка та модальне вікно відчуваються нативно на смартфонах 390px і 320px без жодного обрізання."
        },
        p14: {
          title: "Повне доведення доступності WCAG 2.2 AA та клавіатури",
          why: "Посилює контраст, клавіатурну навігацію, ARIA-стани, керування фокусом і семантичні орієнтири для впевненого проходження WCAG 2.2 AA."
        },
        p15: {
          title: "Висококонверсійні тексти та воронка без тертя (CRO)",
          why: "Прибирає порожні AI-кліше, загострює ціннісну пропозицію, оптимізує ієрархію CTA та усуває зайві бар’єри у формах заявок."
        },
        p16: {
          title: "Усі крайові стани: скелетони завантаження, порожньо, помилка та 404",
          why: "Шліфує кожен реальний крайовий стан — скелетони, порожній пошук, помилки форм і брендовану сторінку 404, щоб продукт виглядав завершеним."
        },
        p17: {
          title: "Повне технічне SEO, мета-теги, Open Graph і Sitemap",
          why: "Налаштовує чисту індексацію, унікальні title/description, canonical, картки соцмереж 1200x630, robots.txt та XML-мапи сайту."
        },
        p18: {
          title: "Архітектура зв’язаних сутностей JSON-LD Schema (@graph)",
          why: "Будує єдиний взаємопов’язаний Schema.org JSON-LD @graph, що об’єднує бренд, сайт, послуги й FAQ без жодних помилок валідації."
        },
        p19: {
          title: "Архітектура GEO та AIO для цитування в AI-пошуку",
          why: "Структурує заголовки, Answer-First резюме, семантичні таблиці порівняння, доступи ботів та /llms.txt для точного цитування в LLM."
        },
        p20: {
          title: "Чиста багатомовна система (i18n) з миттєвим перемиканням",
          why: "Підключає єдиний UI-словник із меню прапорів, збереженням мови, миттєвим оновленням DOM і нулем неперекладених залишків."
        },
        p21: {
          title: "Продакшн-заголовки безпеки та кешування (Vercel / Cloudflare)",
          why: "Генерує готові HTTP-заголовки безпеки та правила незмінного edge-кешування для Vercel, Cloudflare Pages або Netlify."
        },
        p22: {
          title: "Продакшн-форма контактів і заявок (валідація, анти-спам, доставка)",
          why: "Налаштовує форму з доступною валідацією, захистом honeypot, serverless-доставкою листів і зрозумілим відгуком для користувача."
        },
        p23: {
          title: "Безжальний аудит перед запуском і миттєвий фікс-прохід",
          why: "Змушує AI відмовитися від лестощів, перевірити кожен файл на реальні дефекти, проранжувати їх і виправити все за один чистий прохід."
        },
        p24: {
          title: "Живий деплой, власний DNS, аналітика та передача клієнту",
          why: "Створює надійний чеклист запуску від Git -> Vercel/Cloudflare, DNS/SSL, приватної аналітики та документації для передачі проєкту."
        },
        p25: {
          title: "Продакшн-архітектура Next.js App Router + Tailwind CSS v4",
          why: "Слідує офіційній архітектурі Next.js 15/16 та Tailwind v4: RSC за замовчуванням, мінімум клієнтського JS, next/font, next/image та динамічні next/og."
        },
        p26: {
          title: "Безкоштовний набір GSAP (ScrollTrigger + SplitText + Flip) та Lenis",
          why: "Створює агентську скрол-хореографію в парі з Lenis, дотримуючись gsap.context(), matchMedia() та безпеки reduced-motion."
        },
        p27: {
          title: "3D Hero на Three.js / React Three Fiber (Draco, KTX2, нуль витоків VRAM)",
          why: "Запускає плавний інтерактивний 3D hero зі стисненням Draco + KTX2, обмеженим dpr, рендером за вимогою, повним dispose() і WebP-запасним кадром."
        },
        p28: {
          title: "Supabase Postgres RLS + ідемпотентні Stripe Webhooks і Resend",
          why: "Захищає SaaS-автентифікацію, Postgres Row Level Security, перевірені вебхуки оплат Stripe та автентифіковані транзакційні листи."
        },
        p29: {
          title: "Шліфування рівня Big-Tech та Senior (C.R.A.P., сітка 8px і крайні випадки)",
          why: "Застосовує стандарти Apple HIG, Stripe і Linear: суворі відступи 4/8px, C.R.A.P., багатошарові тіні та перевірку екстремальних текстів."
        },
        p30: {
          title: "Playwright E2E, візуальна регресія та GitHub Actions CI/CD",
          why: "Налаштовує автоматичні E2E-тести Playwright, візуальні знімки на кількох екранах і ворота якості GitHub Actions перед деплоєм."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Тижні 1–2",
          title: "Основи візуальної майстерності та графічного дизайну",
          summary: "Перш ніж гнатися за фішками програм чи трендами, опануйте п’ять вічних стовпів: типографіку, ієрархію, модульні сітки, колір і негативний простір. Вони однаково керують постерами, айдентикою, мобільними застосунками й сайтами."
        },
        "phase-2": {
          weeks: "Тижні 3–4",
          title: "UI-майстерність, Auto Layout, компоненти та дизайн-системи",
          summary: "Перейдіть від статичних картинок до системного проєктування інтерфейсів. Опануйте просторову сітку 8px, дизайн-токени, інтерактивні стани компонентів і перевірку контрасту WCAG."
        },
        "phase-3": {
          weeks: "Тижні 5–6",
          title: "UX-психологія, інформаційна архітектура та юзабіліті-тестування",
          summary: "Саме це відрізняє декоратора від високооплачуваного продуктового дизайнера. Вивчіть психологію рішень користувача, сценарії без тертя, евристичний аудит і реальні тести зручності."
        },
        "phase-4": {
          weeks: "Тижні 7–8",
          title: "Веб-архітектура, впевненість у HTML/CSS, рух і продуктивність",
          summary: "Навіть якщо ви спеціалізуєтеся на дизайні, розуміння семантичного HTML, CSS Box Model, Grid/Flexbox, плинної типографіки clamp() та Core Web Vitals помножує вашу цінність на ринку."
        },
        "phase-5": {
          weeks: "Тижні 9–10",
          title: "Повне опанування SEO: технічне, On-Page та Off-Page",
          summary: "Зрозумійте, як пошукові системи сканують, рендерять, індексують і ранжують сторінки. Розкішний сайт без органічної видимості — це білборд посеред пустелі."
        },
        "phase-6": {
          weeks: "Тижні 11–12",
          title: "AIO, GEO, CEO / SXO та старший клієнтський процес",
          summary: "Об’єднайте всі навички в найзатребуванішу сьогодні компетенцію: створення сайтів і систем контенту, що перемагають у Google, отримують цитування в ChatGPT/Perplexity/Gemini й перетворюють трафік на дохід."
        },
        "phase-7": {
          weeks: "Тижні 13–14",
          title: "Сучасний AI веб-дизайнер (без коду): від брифу до запуску",
          summary: "Усе необхідне, щоб самостійно здавати повноцінні сайти агентського рівня за допомогою AI-агентів без ручного кодування: специфікації DESIGN.md, MCP-воркфлоу, Git, Vercel/Cloudflare, DNS, форми, GDPR-аналітика та передача клієнту."
        }
      }
    },

    ja: {
      /* Navigation & Common */
      skipLink: "コンテンツへ移動",
      navAtlas: "Plinta",
      navGodMode: "God-Modeガイド",
      navTools: "ツール (47)",
      navArticles: "記事",
      navHistory: "歴史",
      catArtSketch: "美術＆スケッチ",
      catArch: "建築＆デザイン史",
      catBackend: "バックエンド＆システム",
      catDevops: "セキュリティ・Git・DevOps",
      catAiEng: "AI開発＆シニア思考",
      eli5Tag: "例えるなら：",
      lvlLabel: "レベル：",
      lvlAll: "全レベル",
      lvlNewbie: "入門",
      lvlJunior: "ジュニア",
      lvlSenior: "シニア",
      navLabs: "ビジュアル実験室",
      navAiPrompts: "AIプロンプト",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "用語集 (660)",
      navRoadmap: "ロードマップ",
      themeTitle: "ダーク / ライトテーマを切り替え",
      chooseLangLabel: "言語を選択",
      menuLabel: "メニュー",

      /* Hero */
      heroBadgeNew: "NEW",
      heroPill: "30の実践的ステップバイステップWeb制作プロンプト ->",
      heroTitle: "AI Webデザイナーのためのビジュアル・クラフト・アトラス",
      heroLead: "コードを手書きすることなく、グラフィックデザイン、Next.js、GSAP、Tailwind v4、Three.js、UI/UX、Core Web Vitals、Supabase/Stripeのセキュリティ、SEO/AIO/GEOにわたる660の実務用語を体系的に習得。",
      heroCopyPill: "$ 1行の本番用マスター仕様をコピー",
      ctaLabs: "9つの実験室を開く",
      ctaPrompts: "30の実践プロンプト",
      ctaRoadmap: "ステップ別学習計画",
      ctaGlossary: "用語集 (660) へ戻る",
      copiedShort: "コピーしました！",

      /* Hero Showcase */
      scTabTokens: "60-30-10 トークン",
      scTabChecks: "ブラウザ自己診断",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "本番公開レディ",
      scTokTitle: "ミネラルペーパー + 同心円の奥行き",
      scTokDesc: "落ち着いた背景60%、一段浮き上がったカード面30%、鮮やかなコバルトのアクセント10%という規律ある配色が、ライトテーマとダークテーマの双方に静かな品格を与えます。",
      sw60: "60% 背景",
      sw30: "30% カード面",
      sw10: "10%",
      scKpiContrast: "コントラスト",
      scKpiRadii: "角丸設計",
      scKpiConcentric: "同心円",
      scKpiTheme: "テーマ",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "公開前にあらゆる画面幅を検証",
      scChkDesc: "優れたAIディレクションはデスクトップ1440pxで終わりません。タブレット768px、モバイル390px、タップ領域のサイズ、フォーカスリング、戻る/進む操作時のテーマ保持まで検証します。",
      scChk1Desc: "全セクションで横スクロール 0px",
      scChk2Desc: "すべてのボタン・リンクが >= 44x44px",
      scChk3Desc: "リロードや戻る操作でもチラつきゼロ",
      scVitTitle: "2秒未満の表示速度 & レイアウトずれゼロ",
      scVitDesc: "重要なWOFF2サブセットをプリロードし、LCP対象メディアに fetchpriority=\"high\" を設定。画像の width/height を明示し、アニメーションはGPUコンポジタ属性のみに限定します。",
      scVitClsNote: "ずれゼロ",
      scGeoTitle: "Google順位向上 & AI検索での引用獲得",
      scGeoDesc: "説明的なH2見出し直下に40〜60語のAnswer-First要約を配置し、意味的な比較HTMLテーブル、連結された JSON-LD @graph、AIクローラー許可設定、/llms.txt を組み合わせます。",
      scGeoSchema: "構造化データ",
      scGeoConnected: "連結済み",
      scGeoBots: "GEOボット",
      scGeoOpen: "許可",
      scGeoIndex: "インデックス",
      scGeoAiReady: "AI対応済み",

      /* 5-Number Cheat Sheet */
      cheat1Label: "読みやすい本文ルール",
      cheat1Rule: "本文サイズは最低16px、行間 1.55-1.65、1行あたり最大65文字相当。",
      cheat2Label: "WCAGコントラスト基準",
      cheat2Rule: "通常テキストは 4.5:1 以上、大きな見出しとアイコンは 3:1 以上を確保。",
      cheat3Label: "フィッツの法則・タップ目標",
      cheat3Rule: "モバイルのすべてのボタン、チップ、ナビゲーションリンクは高さ 44px 以上。",
      cheat4Label: "GPU Ease-Outモーション",
      cheat4Rule: "transform と opacity のみを ease-out で動かし、レイアウト移動を禁止。",
      cheat5Label: "本番スピード基準",
      cheat5Rule: "高速なHero表示 (LCP)、ずれゼロ (CLS 0)、即座のクリック応答 (INP <= 200ms)。",

      /* Craft Stories */
      storiesTitle: "汎用AI出力と本番クオリティの決定的な差を見る",
      storiesSub: "各カード内のインタラクティブスイッチをクリックして、規律ある設計がビジュアル、速度、コンバージョンをどう変えるか確認してください。",
      story1Title: "ユーザーより先に、隠れた表示・テーマの不具合を発見",
      story1Desc: "無調整のAI出力では、ページ遷移時の白いフラッシュ、390pxでのわずかな横はみ出し、遅延読み込みされたHero画像、弱いコントラストが残りがちです。下のスイッチでRound 1と修正後を比較できます。",
      storyAuditHead: "ブラウザ & テーマ検証",
      storyAuditBtnFix: "本番修正パスを実行 ->",
      storyAuditBtnRaw: "Round 1 の問題を表示",
      storyAuditR1: "Round 1 (無調整のAI出力)",
      storyAuditR2: "Round 2 (修正済み)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "表示速度と視覚的階層が実際のコンバージョンを伸ばす",
      story2Desc: "Largest Contentful Paintを1秒縮め、レイアウトのガタつきをなくすたびにモバイルの定着率が上がります。重い汎用テンプレートと無駄のない本番ビルドを比較してください。",
      storyPerfBtnUnopt: "未最適化テンプレートと比較",
      storyPerfBtnOpt: "本番最適化を適用 ->",
      storyPerfHead: "本番テレメトリ",
      storyPerfSub: "7日間のモバイル実測データ",
      kpiLcpSpeed: "LCP 速度",
      kpiClsShift: "CLS ずれ",
      kpiConversion: "コンバージョン",
      dayMon: "月", dayTue: "火", dayWed: "水", dayThu: "木", dayFri: "金", daySat: "土", daySun: "日",

      /* Prompt Fork Comparison */
      promptsTitle: "同じAIモデルでも、生まれるプロダクトは別物。",
      promptsSub: "正確なデザインの語彙と明確なステップ指示が、最初の生成から素人っぽいテンプレート感を排除します。",
      forkSharedLabel: "共通のゴール",
      forkSharedGoal: "デスクトップと390pxモバイルの双方で際立つ外観、完璧なダークモード、高いコンバージョンを備え、Google検索とAI検索の両方で評価される高速なSaaS／スタジオサイトを構築する。",
      forkBadPill: "曖昧な1行プロンプト",
      forkBadQuote: "「アニメーションとダークモードとSEOが入った、かっこいいモダンなWebサイトを作って。」",
      forkBad1: "中央寄せの汎用テキストの背後に定番の紫グラデーション",
      forkBad2: "中身のないバズワードが並ぶ3つの均等アイコンカード",
      forkBad3: "ダークモードでのページ遷移時に画面が一瞬白く光る",
      forkBad4: "390pxモバイルでの横はみ出し + 未圧縮の4MB画像",
      forkBad5: "JSON-LD Schema、OGカード、CSPヘッダーがすべて欠落",
      forkWinPill: "ステップバイステップ本番プロンプト",
      forkWinQuote: "「Step 1: 60-30-10トークン + zero-FOUC head起動。Step 2: 雰囲気のあるHero + clamp()タイポ。Step 3: 390px対応 & 44pxタップ領域。Step 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSPヘッダー。」",
      forkWin1: "ギャラリー品質のミネラル／オブシディアン階層サーフェス",
      forkWin2: "同心円のフレーミング、繊細なフィルム粒子感、60fpsの触覚応答",
      forkWin3: "Zero-FOUCテーマ + 戻る/進むキャッシュ完全同期",
      forkWin4: "1.1s LCP、0.00 CLS、WCAG 2.2 AAコントラスト検証済み",
      forkWin5: "完全なSEO/AIO/GEO + Vercel/Cloudflareセキュリティヘッダー",

      /* Disciplines */
      catAll: "すべて (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "グラフィックデザイン",
      catWeb: "Web & モーション",
      catUiux: "UI / UX & CRO",
      catSeo: "テクニカルSEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "本番運用 & セキュリティ",
      catIcm: "Workspace / ICM",
      descGraphic: "タイポグラフィ、カーニング、CMYK/RGB/Pantone、塗り足し(Bleed)、ベクター対ラスター、フィルム粒子、光学的フレーミング。",
      descWeb: "Box Model、Subgrid、Container Queries、OKLCH、Scroll-Driven Animations、View Transitions、Zero-FOUC。",
      descUiux: "ゲシュタルト心理学、フィッツとヒックの法則、WCAG 2.2 AA、Optimistic UI、スケルトンローダー、高CVフォーム。",
      descSeo: "クロール/インデックス衛生、検索意図、トピッククラスター、連結 Schema JSON-LD @graph、Core Web Vitals。",
      descAiSearch: "AI Overviews、ChatGPT/Perplexityでの引用、OAI-SearchBot許可、エンティティ一貫性、llms.txt、SXO。",
      descAiWork: "CSP & HSTSセキュリティヘッダー、Brotli/Edge CDNキャッシュ、Vercel/Cloudflare DNS、GDPR解析、納品手順。",

      /* 9 Visual Labs */
      labsTitle: "9つのインタラクティブ・ビジュアル実験室",
      labsSub: "すべての図解がWebと印刷の厳密な仕様に数学的に準拠しています。スライダーやプリセットを動かして、デザインの原則を体感してください。",
      tab1: "タイポ & 印刷",
      tab2: "Box Model & グリッド",
      tab3: "60-30-10 & WCAG",
      tab4: "ゲシュタルト & トークン",
      tab5: "検索 & CWV",
      tab6: "Flexbox vs Grid",
      tab7: "モーション曲線",
      tab8: "階層構造 & CRO",
      tab9: "OKLCH 生成ツール",
      lab1SampleHead: "文字組みの技とリズム",
      lab1SampleBody: "本文の最適な1行の長さ (Measure) は欧文55〜75文字 (ch)、行間 1.55〜1.65 が基準です。大きなディスプレイ見出しは letter-spacing を -0.02em〜-0.04em に詰めると引き締まります。",
      lab1Size: "見出しサイズ",
      lab1Tracking: "トラッキング (letter-spacing)",
      lab1Leading: "行間 (line-height)",
      lab1Measure: "行長 (Measure)",
      lab1Print1: "ロゴと文字は緑のセーフゾーンの内側に収めます。",
      lab1Print2: "背景は外側の3mm塗り足し(Bleed)までしっかり伸ばします。",
      lab2Sizing: "box-sizing (正確な寸法を比較)",
      lab2Width: "指定幅 (width)",
      lab2Padding: "内側余白 (Padding)",
      lab2Border: "枠線 (Border)",
      lab2Margin: "外側余白 (Margin)",
      lab3PreviewTitle: "60-30-10 配分 & リアルタイム WCAG コントラスト",
      lab3PreviewDesc: "本文テキスト (16px) には >= 4.5:1 のコントラスト比 (WCAG AA) が必要です。アクセントカラーは主要なCTAのみに限定します。",
      lab3Cta: "10% アクセント CTA",
      lab3Ratio: "コントラスト比",
      lab3Presets: "60-30-10 パレットプリセット",
      lab3Preset1: "ミネラルコバルト",
      lab3Preset2: "オブシディアン・ダーク",
      lab3Preset3: "ボタニカル",
      lab3Preset4: "シグナルコーラル",
      lab3Ink: "文字色 HEX",
      lab3Bg: "背景色 HEX",
      lab4Prox: "近接",
      lab4ProxD: "すべてを重い枠線で囲わなくても、余白の間隔だけで要素を明快にグループ化できます。",
      lab4Sim: "類同",
      lab4SimD: "色と形を揃えることで、同じ役割やステータスであることを瞬時に伝えられます。",
      lab4Clos: "閉合 (カニッツァの三角形)",
      lab4ClosD: "輪郭線が描かれていなくても、脳は欠けた部分を補ってひとつの図形として認識します。",
      lab4Cont: "連続",
      lab4ContD: "視線はレイアウトやチャート上の滑らかな流れのラインを自然に追いかけます。",
      lab4Fig: "図と地",
      lab4FigD: "明確な明度差によって、ダイアログや主要カードを背景からくっきり手前に浮かび上がらせます。",
      lab4Com: "共通領域",
      lab4ComD: "ほのかな背景色の面を使うと、太い枠線よりも素早く要素のまとまりを示せます。",
      lab4Tokens: "3層構造のデザイン・トークン・カスケード",
      lab4Fitts: "フィッツの法則 (タップ領域)",
      lab5Info: "情報収集クエリ",
      lab5Comm: "比較・検討クエリ",
      lab5Trans: "地域 / 今すぐ購入",
      lab5SeoH: "オーガニック順位",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM 引用",
      lab5CeoH: "UX & コンバージョン",
      lab5CwvTitle: "Core Web Vitals (厳密なしきい値)",
      lab5Lcp: "LCP (読み込み速度)",
      lab5Inp: "INP (応答性)",
      lab5Cls: "CLS (視覚的安定性)",
      lab6Title: "1次元 Flexbox vs. 2次元 CSS Grid",
      lab6Desc: "1軸のバーやボタン列には Flexbox を、2次元のBentoレイアウトやページ全体の骨格には CSS Grid を使い分けます。",
      lab6Between: "Flex: Between",
      lab6Wrap: "Flex: Wrap",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3カラム",
      lab6Gap: "コンテナ間隔 (Gap)",
      lab7Linear: "Linear (機械的: UIでは避ける)",
      lab7EaseIn: "Ease-In (クリック直後が重く感じる)",
      lab7EaseOut: "Ease-Out (キレのあるUI標準)",
      lab7Spring: "触覚的なスプリング・オーバーシュート",
      lab7Title: "すべてのUIで Ease-Out が選ばれる理由を体感",
      lab7Desc: "4つのパックはまったく同じミリ秒でゴールしますが、Ease-Outは1フレーム目から即座に動き出すため圧倒的に俊敏に感じられます。",
      lab7Dur: "トランジション時間",
      lab7Btn: "レース開始 (曲線を比較)",
      lab8BeforeBtn: "改善前: 全要素が同じ強さで雑然",
      lab8AfterBtn: "改善後: フォン・レストルフ効果の階層",
      lab8Sub: "文章も価格も同一のまま、視覚的ヒエラルキーだけを変えています。",
      lab8Rec: "おすすめ",
      lab8NoteBefore: "改善前: 同じ太さ、競合する枠線、焦点ゼロのため、訪問者は迷って(ヒックの法則)離脱します。",
      lab8NoteAfter: "改善後: 明確なサイズ対比、推奨プランへの集中、60-30-10の節度あるアクセントで瞬時に判断できます。",
      lab9Title: "OKLCH ライト & ダーク・トークン生成器",
      lab9Desc: "色相(Hue)の角度を1つ動かすだけで、知覚的に調和したライトペーパー背景、ダークオブシディアン背景、鮮やかなアクセントのCSSトークンを即時生成します。",
      lab9Hue: "ブランド色相角 (0-360°)",
      lab9Chroma: "アクセント彩度 (Chroma)",
      lab9Copy: "Light & Dark CSSトークンをコピー",
      lab9Copied: "CSSトークンをコピーしました！",

      /* Launch Gate */
      gateTitle: "インタラクティブ本番 Launch Gate",
      gateSub: "すでにクリアしている技術項目にチェックを入れてください。未達成のギャップだけを修正するステップバイステップのAIプロンプトを自動生成してコピーできます。",
      gateScoreLabel: "公開スコア",
      gateCopyFix: "未チェック項目用のAI修正プロンプトをコピー",
      gateReset: "チェックをリセット",
      gateReadyAll: "16/16 公開準備完了！",
      gateCopiedPrefix: "修正プロンプトをコピーしました！",
      gateRemainingTpl: "{done}/{total} 合格 — 残り {left} 項目",
      gateTrackVisual: "視覚 & テーマ",
      gateTrackSpeed: "速度 & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "セキュリティ & 公開",

      /* Prompts Studio */
      bpTitle: "30の本番レベルWeb制作プロンプト",
      bpSub: "魅せるWebサイト、Next.js + Tailwind v4、無料版GSAP + Lenis、Three.js 3D、Supabase RLS + Stripe、WCAG AA、GEO、セキュリティヘッダーに対応した明快な5ステッププロンプト。",
      bpViewAll: "Prompt Studio を開く (全30種 + ライブ変数置換)",
      promptsPageTitle: "30の本番Web制作AIプロンプト",
      promptsPageLead: "下の欄にプロジェクト情報を一度入力するだけで、全30種類の設計図がリアルタイムに書き換わります。高品質な構築、Next.js、GSAP、Three.js 3D、Supabase/Stripe、SEO/GEO、Playwright CIまで網羅。",
      promptsSearchPh: "ステップ検索: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] プロジェクト名",
      varNicheLabel: "[NICHE] 業界・領域",
      varAudienceLabel: "[AUDIENCE] ターゲット顧客",
      varMoodLabel: "[MOOD] ビジュアルトーン",
      varProjectPh: "例: Atelier Solis",
      varNichePh: "例: ブティック建築スタジオ",
      varAudiencePh: "例: 住宅オーナー・起業家",
      varMoodPh: "例: 建築的ミネラルペーパー + コバルト",
      pCatAll: "すべて (30)",
      pCatBuild: "01. 魅せる基盤構築",
      pCatCraft: "02. インタラクティブ & モーション",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. 速度 & Vitals",
      pCatUx: "05. モバイル & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. 本番運用 & 公開",
      promptLangNote: "英語プロンプト (AI精度最適化)",
      copyBtn: "プロンプトをコピー",
      copiedBtn: "コピーしました！",
      emptyPrompts: "一致するプロンプトが見つかりませんでした:",

      /* Gallery */
      gal1Title: "グラフィックの技 & 色彩システム",
      gal1Sub: "CMYK、Pantone、Bleed、視覚的階層",
      gal2Title: "UIシステム & インタラクティブ設計",
      gal2Sub: "デザイン・トークン、OKLCH、WCAG AA",
      gal3Title: "余白、グリッド & 表示速度",
      gal3Sub: "Subgrid、60fpsモーション、Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "現代の検索マトリクス: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "検索およびコンバージョン各領域の正確な違いと、本番サイトで最適化すべきポイントを整理。",
      thAcronym: "略称",
      thFullName: "正式名称",
      thSurface: "対象領域",
      thOptimize: "最適化する要素",
      thKpi: "主要 KPI",
      mxSeoOpt: "クロール/インデックス衛生、Core Web Vitals、On-Page階層、Schema JSON-LD、トピッククラスター、被リンク。",
      mxSeoKpi: "検索順位、クリック数、CTR",
      mxAioOpt: "H2直下の40〜60語 Answer-First要約、クリーンなHTMLリスト、E-E-A-Tの根拠提示。",
      mxAioKpi: "AI Overview での引用数",
      mxGeoOpt: "検証可能な数値、HTML比較テーブル、Entity Schema (sameAs)、AI検索ボット許可、/llms.txt。",
      mxGeoKpi: "LLMでの引用シェア",
      mxCeoOpt: "SEOとGEOの双方を支える体系的な専門コンテンツ発信 (ピラー + クラスター + インタラクティブツール)。",
      mxCeoKpi: "トピック権威性",
      mxSxoOpt: "1.8秒未満の高速読み込み、明快なモバイルUI、摩擦のないフォーム、わかりやすい視覚的階層。",
      mxSxoKpi: "コンバージョン率 (%)",

      /* Encyclopedia */
      glossaryTitle: "完全百科事典: クラフト & スタック 660用語",
      glossarySub: "グラフィックデザイン、Next.js App Router、GSAP、Tailwind v4、Three.js、Big-Techデザインシステム、Supabase RLS、Stripe、SEO/AIO/GEOの実務概念660語を検索。",
      searchPlaceholder: "660用語を検索: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "習得済み",
      loadMore: "さらに用語を読み込む",
      showAll: "660語すべて表示",
      practiceTag: "実務 / AIでの活用:",
      emptyTerms: "該当する用語が見つかりませんでした:",

      /* FAQs */
      faqTitle: "よくある質問",
      faq1Q: "Plinta を使うのにコードを書ける必要がありますか？",
      faq1A: "いいえ。すべての用語、ビジュアル実験室、5ステッププロンプトは、コードを手書きせずにAIツール (Antigravity, Claude, Cursor, Lovable, Bolt) を指揮して本番サイトを出荷する現代のデザイナー向けに書かれています。",
      faq2Q: "Plinta は完全に無料でオープンソースですか？",
      faq2A: "はい。MITライセンスのもと公開されており、課金壁、ログイン登録、APIキーは一切不要です。高額なデザイン講座で教えられる知識をここにオープンにまとめています。",
      faq3Q: "なぜAIプロンプトの本文自体は英語のままなのですか？",
      faq3A: "14言語のどれでサイトを閲覧していても、プロンプトのテンプレートを厳密な英語に保つことで、AIコーディングモデルがCSS、WCAG、SEO、セキュリティ仕様を最高精度で遵守できるようになります。",
      faq4Q: "Prompt Studio のカスタマイズ機能はどう使いますか？",
      faq4A: "AIプロンプトページを開き、プロジェクト名・業界・ターゲット・ビジュアルトーンを一度入力するだけで、全30種類の本番設計図がリアルタイムに書き換わり、ワンクリックでコピーできます。",
      faq5Q: "Launch Gate のチェック進捗は保存されますか？",
      faq5A: "はい。チェックリスト、習得済み用語、ロードマップのタスク、テーマ選択、言語設定はすべてブラウザの localStorage にローカル保存され、トラッキングは一切行われません。",
      faq6Q: "これらのプロンプトは React、Next.js、素の HTML のどれでも使えますか？",
      faq6A: "はい。各ステップはトークン、同心円レイアウト、Core Web Vitals、アクセシビリティ、連結Schema、HTTPセキュリティヘッダーなど、あらゆる技術スタックに共通するWeb工学の基本に基づいています。",

      /* Resources & Footer */
      resourcesTitle: "36の公式ドキュメント・デザインシステム・公開標準",
      resourcesSub: "Apple、Google、Stripe、Shopify、Next.js、GSAP、Tailwind CSS、Three.js、Supabase、Vercel、Cloudflare、W3C の一次ドキュメント。",
      supportTitle: "より優れたサイトを無料で設計・公開しよう",
      supportDesc: "現代のAI Webデザイナーのためのオープンソース・ビジュアル教材。30の本番プロンプトや7フェーズのロードマップを活用し、気に入ったらGitHubでスターをお願いします。",
      btnGithubRepo: "GitHub リポジトリ",
      footerResources: "リソース",
      footerProject: "プロジェクト",
      footerFaq: "よくある質問",
      footerTag: "現代のAI Webデザイナーのための14言語オープン・ビジュアルリファレンス",
      footerLegal: "MITライセンス · トラッキングなし · 課金壁なし",

      /* Roadmap & 404 */
      roadmapTitle: "ステップバイステップ 7フェーズ習得カリキュラム",
      roadmapLead: "手動コーディングなしで本番品質のプロジェクトを完成させる現代のAIデザイナー向けに設計された、最適な学習順序に沿って進めましょう。",
      progressPlan: "カリキュラム進捗",
      errTitle: "HTTP 404: グリッド外のページです",
      errDesc: "このURLは存在しません。クリーンな本番アーキテクチャでは、テーマ状態を即座に維持したまま正しい404ステータスと明確な戻り導線を返します。",
      errBack: "Plinta トップへ戻る",

      nonBgNotice: "UI、9つの実験室、Launch Gate、FAQ、プロンプトのタイトルと解説、ロードマップ概要は自然な日本語に翻訳されています。AIコーディングモデル向けのプロンプト本文テンプレートと660用語の詳細定義は、最高の技術精度を保つため国際標準の英語で提供しています。",

      auditBefore: [
        { k: "theme-fouc", d: "ダークモードでのページ遷移時に一瞬白く点滅する", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "画面幅390pxで横スクロールバー (+28px) が発生", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero画像に loading='lazy' が指定されている (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "補助テキストのコントラスト比が 3.2:1 (4.5:1 以上が必要)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "CSP または HSTS セキュリティヘッダー設定が未実装", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "head起動スクリプト + bfcache同期が有効", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "1440 / 768 / 390 / 320px すべてではみ出しゼロ", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2プリロード済み (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "すべての文字・ダークサーフェスが >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options, nosniff 設定済み", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "<head>内の Zero-FOUC ダーク/ライト起動スクリプト + bfcache pageshow 同期",
        g2: "規律ある 60-30-10 カラートークン & 同心円の角丸 (border-radius) 設計",
        g3: "390px と 320px での横スクロールゼロ + 44px 以上のタップ領域",
        g4: "WCAG 2.2 AA コントラスト (>= 4.5:1) & 視認できる :focus-visible リング",
        g5: "Hero の LCP 画像に fetchpriority='high' を設定 (lazy-load 禁止)",
        g6: "全画像の明示的 width/height & メトリクス整合済みフォールバックフォント (CLS 0)",
        g7: "GPU専用トランジション (transform/opacity) + prefers-reduced-motion 対応",
        g8: "セルフホストのサブセット化 WOFF2 フォント + defer 指定の JS スクリプト",
        g9: "ページ固有の <title>、<meta description>、canonical & 1200x630 Open Graph",
        g10: "連結された JSON-LD @graph スキーマ (Organization + WebSite + FAQ)",
        g11: "Answer-First 40〜60語 H2 要約 + セマンティックな比較 HTML テーブル",
        g12: "robots.txt (AI検索ボット設定済み)、sitemap.xml & /llms.txt",
        g13: "HTTP セキュリティヘッダー (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "ブランド統一 404 ページ + ハニーポットスパム対策済みお問い合わせフォーム",
        g15: "APIキー/.envファイルの露出ゼロ & クリーンな .gitignore",
        g16: "HTTPS SSL 検証済み、プライバシー配慮型アナリティクス & Search Console 登録"
      },

      prompts: {
        p01: {
          title: "ステップ別フラッグシップWebサイト構築 (アワード水準)",
          why: "白紙のフォルダからテンプレート臭ゼロのギャラリー品質Webサイトまで、あらゆるAIコーディングエージェントを導く明快な5ステップ設計図。"
        },
        p02: {
          title: "フレーム付きライブプレビューを備えた雰囲気あるHeroセクション",
          why: "質感ある地平線グラデーション、均衡の取れた大見出し、フローティングガラスナビ、インタラクティブなプレビュー枠を組み合わせ、忘れられない第一印象を構築。"
        },
        p03: {
          title: "バグゼロのライト & ダークテーマ設計 (ページ遷移のチラつき解消)",
          why: "複数ページ遷移やブラウザの戻る/進むキャッシュ(bfcache)、SVG図解の配色不一致によるテーマの点滅を恒久的に根絶します。"
        },
        p04: {
          title: "環境光をまとったシグネチャー・モニュメンタルFooter",
          why: "サイト最下部を、明快な導線・コンバージョン促進・全幅ブランドワードマークを備えた象徴的なエディトリアル締めくくり帯へと変えます。"
        },
        p05: {
          title: "インタラクティブ図解を組み込んだ交互配置カード・イン・カード",
          why: "退屈な文章の塊を、ミニUIやライブトグル、同心円ハードウェア品質のフレーミングを備えた50/50交互カードへと置き換えます。"
        },
        p06: {
          title: "60fpsの触覚マイクロインタラクション & GPUスクロール演出",
          why: "reduced-motionに完全配慮しつつ、ボタンやタブ、ポップオーバー、スクロール表示にハードウェアのようなキレのある応答性を与えます。"
        },
        p07: {
          title: "インタラクティブ Before vs. After 比較証明モジュール",
          why: "1つの課題から「素人出力 vs. 完成品」へ分岐する明快な比較ブロックを構築し、違いと価値を一瞬で納得させます。"
        },
        p08: {
          title: "インタラクティブ・ライブプレイグラウンド / マイクロツール",
          why: "登録不要で即座に反応するウィジェット（計算機、コンフィギュレーター、可視化ツール）を組み込み、滞在時間と自然な被リンクを伸ばします。"
        },
        p09: {
          title: "Core Web Vitals 徹底改善: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "読み込み速度、応答性、レイアウト安定性を体系的に最適化し、Lighthouse モバイルスコア 95〜100 を達成します。"
        },
        p10: {
          title: "セルフホスト・サブセット化タイポグラフィ & 流体スケール設計",
          why: "自前ホストのWOFF2サブセット、メトリクス整合フォールバック、美しい読みリズムを備えたシャープな流体タイポグラフィを構築します。"
        },
        p11: {
          title: "レスポンシブメディアパイプライン (AVIF/WebP, srcset, 動画ポスター)",
          why: "最新のAVIF/WebP配信、レスポンシブsrcset幅、軽量な動画ポスターによって数MBに及ぶ過剰な画像・動画負荷を一掃します。"
        },
        p12: {
          title: "本番コードダイエット & 不要依存パッケージの整理",
          why: "未使用CSS、重い外部パッケージ、冗長なDOMラッパーを削ぎ落とし、軽快で高速かつ保守しやすいフロントエンドに仕上げます。"
        },
        p13: {
          title: "モバイル 390px & 320px 精密レイアウト総点検",
          why: "すべてのセクション、テーブル、ヘッダー、モーダルが390pxと320pxのスマートフォンで横切れなくネイティブに機能することを保証します。"
        },
        p14: {
          title: "完全な WCAG 2.2 AA アクセシビリティ & キーボード対応",
          why: "コントラスト、キーボード操作、ARIAステート、フォーカス管理、セマンティックランドマークを強化し、WCAG 2.2 AAをクリアします。"
        },
        p15: {
          title: "高コンバージョン・コピー刷新 & 摩擦ゼロの導線改善 (CRO)",
          why: "曖昧なAIバズワードを排除して価値の明快さを研ぎ澄まし、CTA階層と問い合わせ・登録フォームの摩擦を取り除きます。"
        },
        p16: {
          title: "全エッジケース網羅: ローディングスケルトン, 空状態, エラー & 404",
          why: "スケルトン表示、検索結果ゼロ状態、フォームエラー、統一感ある404ページなどあらゆる境界状態を磨き上げ、完成度を高めます。"
        },
        p17: {
          title: "完全テクニカルSEO, メタタグ, Open Graph & Sitemap構築",
          why: "クリーンなクロール性、固有タイトル/説明文、canonical、1200x630 SNSカード、robots.txt、XMLサイトマップを整備します。"
        },
        p18: {
          title: "連結エンティティ JSON-LD Schema (@graph) アーキテクチャ",
          why: "ブランド実体、Webサイト、サービス/商品、FAQをエラーゼロで相互連結するクリーンな Schema.org JSON-LD @graph を構築します。"
        },
        p19: {
          title: "AI検索引用のための GEO & AIO アーキテクチャ",
          why: "AI検索エンジンがブランドを正確に引用できるよう、見出し、Answer-First要約、比較テーブル、クローラー許可、/llms.txt を構造化します。"
        },
        p20: {
          title: "即時切り替え対応のクリーンな多言語 (i18n) システム",
          why: "国旗メニュー、ロケール永続化、即座のDOM更新、翻訳漏れゼロを実現するクリーンな多言語UI辞書システムを配線します。"
        },
        p21: {
          title: "本番セキュリティヘッダー & キャッシュ設定 (Vercel / Cloudflare)",
          why: "Vercel、Cloudflare Pages、Netlify向けにそのまま使えるHTTPセキュリティヘッダーと不変エッジキャッシュ規則を生成します。"
        },
        p22: {
          title: "本番対応お問い合わせ・リードフォーム (検証, スパム対策, 送信)",
          why: "アクセシブルな入力検証、ハニーポットによるスパム防御、サーバーレスメール送信、明快なユーザー応答を備えたフォームを構築します。"
        },
        p23: {
          title: "容赦ない公開前本番監査 & 一括バグ修正パス",
          why: "AIにお世辞を言わせず、全ファイルから実務上の欠陥を洗い出して重大度順に並べ、1回のクリーンなパスですべて修正させます。"
        },
        p24: {
          title: "本番公開, 独自ドメインDNS, 解析設定 & クライアント納品手順",
          why: "Git -> Vercel/Cloudflareデプロイ、DNS/SSL設定、プライバシー配慮アナリティクス、納品ドキュメントまで網羅した公開手順書を作成します。"
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 本番アーキテクチャ",
          why: "公式の Next.js 15/16・Tailwind v4 設計に準拠: 標準RSC、最小クライアントリーフ、next/font、next/image、Metadata API、動的 next/og カード。"
        },
        p26: {
          title: "無料版 GSAP (ScrollTrigger + SplitText + Flip) & Lenis 演出",
          why: "Lenisと同期したエージェンシー品質のアニメーションを、gsap.context()、matchMedia()、reduced-motion安全性を徹底して構築します。"
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 & VRAMリークゼロ)",
          why: "Draco + KTX2圧縮、dpr上限、オンデマンド描画、完全なGPUリソース解放、WebPフォールバックを備えた軽快な3D Heroを実装します。"
        },
        p28: {
          title: "Supabase Postgres RLS + 冪等な Stripe Webhook & Resend 連携",
          why: "フルスタックSaaSの認証、Postgres Row Level Security、署名検証済みで冪等なStripe課金Webhook、認証済みメール配信を堅牢化します。"
        },
        p29: {
          title: "Big-Tech & シニア水準のクラフト仕上げ (C.R.A.P., 8pxグリッド, 境界テスト)",
          why: "Apple HIG、Stripe、Linear級の基準を適用: 厳格な4/8px余白リズム、C.R.A.P.、多層シャドウ、極端なエッジケース検証。"
        },
        p30: {
          title: "Playwright E2E, ビジュアルリグレッション & GitHub Actions CI/CD",
          why: "本番デプロイ前に品質を担保するPlaywright自動E2Eテスト、マルチ画面スナップショット、GitHub Actions品質ゲートを構築します。"
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "第1〜2週",
          title: "ビジュアル・クラフト & グラフィックデザインの基礎",
          summary: "ツールの小手先や流行を追う前に、タイポグラフィ、階層構造、グリッドシステム、色彩、余白（ネガティブスペース）という5つの普遍的な柱を習得します。これらはポスター、ブランドロゴ、アプリ、Webサイトのすべてに共通します。"
        },
        "phase-2": {
          weeks: "第3〜4週",
          title: "UI設計, Auto Layout, コンポーネント & デザインシステム",
          summary: "静的な「きれいな絵」から体系的なインターフェース設計へ移行します。8px空間グリッド、デザイン・トークン、コンポーネントの状態設計、WCAGコントラスト検証を習得します。"
        },
        "phase-3": {
          weeks: "第5〜6週",
          title: "UX心理学, 情報設計 & ユーザビリティテスト",
          summary: "ここが単なる装飾デザイナーと市場価値の高いプロダクトデザイナーの分かれ目です。人間の意思決定心理学、摩擦のない導線、ヒューリスティック評価、実践的なユーザーテストを学びます。"
        },
        "phase-4": {
          weeks: "第7〜8週",
          title: "Webアーキテクチャ, HTML/CSSの理解, モーション & パフォーマンス",
          summary: "デザイン専門であっても、セマンティックHTML、CSS Box Model、Grid/Flexbox、流体clamp()タイポグラフィ、Core Web Vitalsの仕組みを理解することで、実務能力と価値が何倍にも高まります。"
        },
        "phase-5": {
          weeks: "第9〜10週",
          title: "SEO完全習得: テクニカル・オンページ・オフページ",
          summary: "検索エンジンがどのようにクロール、レンダリング、インデックス、順位付けを行うかを習得します。どれほど美しいサイトでも、検索流入がなければ砂漠の看板と同じです。"
        },
        "phase-6": {
          weeks: "第11〜12週",
          title: "AIO, GEO, CEO / SXO & シニア・クライアントワークフロー",
          summary: "すべてのスキルを現代で最も需要の高い能力へ統合します。Googleで上位を取り、ChatGPT/Perplexity/Geminiに引用され、訪問者を実際の売上に変えるサイトとコンテンツ基盤を構築します。"
        },
        "phase-7": {
          weeks: "第13〜14週",
          title: "現代のAI Webデザイナー (ノーコード): 要件定義から本番公開まで",
          summary: "コードを手書きせずにAIエージェントを用いてエージェンシー品質のWebサイトを独力で納品するための全手順：DESIGN.md仕様書、MCP連携、Git運用、Vercel/Cloudflare公開、DNS、フォーム、GDPR解析、納品まで。"
        }
      }
    }
  });
})();
