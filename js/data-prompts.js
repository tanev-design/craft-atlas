/* CRAFT ATLAS — 16 ORIGINAL PROMPT BLUEPRINTS (Bulgarian refined via BgGPT 3.0 INSAIT) */
window.CRAFT_PROMPTS = [
  {
    "id": "p-hero-editorial",
    "cat": "visual",
    "catLabelBg": "Визия и анимация",
    "catLabelEn": "Visual & Motion",
    "titleBg": "Едиториална секция „Hero“ със снимка, контраст и кинетичен вход",
    "titleEn": "Editorial Photo-Led Hero with Kinetic Reveal & Contrast Scrim",
    "whyBg": "Елиминира шаблонните, центрирани заглавия върху градиент. Задава реална композиция, контраст по WCAG AA и плавен GPU вход.",
    "whyEn": "Replaces generic centered AI heroes with asymmetric visual tension, guaranteed WCAG AA contrast, and GPU-composited motion.",
    "prompt": "Build the opening Hero section for [BRAND / PROJECT].\nLayout & Hierarchy:\n- Asymmetric 12-column grid (7 cols typography left, 5 cols full-bleed photography right) stacking cleanly on mobile 390px.\n- One dominant <h1> using fluid clamp(2rem, 3.8vw, 3.6rem), tight tracking (-0.03em), line-height 1.06, text-wrap: balance.\n- Maximum one concise value paragraph (max-width: 58ch, line-height 1.6) plus one primary CTA and one quiet secondary link.\n- Zero eyebrow labels above the heading, zero floating decorative badges, zero gradient text.\nMedia & Contrast:\n- Use authentic high-resolution imagery with explicit width/height and fetchpriority=\"high\" (never lazy-load hero media).\n- If text sits over media, apply a bottom/side directional dark scrim so text contrast exceeds 7:1.\nMotion (GPU-only):\n- Animate only transform and opacity with ease-out cubic-bezier(0.23, 1, 0.32, 1) under 260ms.\n- Add tactile :active { transform: scale(0.97) } on buttons and full @media (prefers-reduced-motion: reduce) support."
  },
  {
    "id": "p-bento-asymmetric",
    "cat": "layout",
    "catLabelBg": "Структура и мобилни",
    "catLabelEn": "Layout & Mobile",
    "titleBg": "Асиметрична „Bento“ мрежа без шаблонни три еднакви карти",
    "titleEn": "Asymmetric Bento Feature Grid (Zero Generic 3-Card Slop)",
    "whyBg": "Разбива скучния шаблон от три еднакви кутийки с иконка и текст чрез реална визуална тежест и промяна на мащаба.",
    "whyEn": "Breaks the repetitive 3-equal-icon-cards pattern using deliberate spatial hierarchy and real interactive previews.",
    "prompt": "Replace generic 3-column icon cards with an asymmetric CSS Grid Bento showcase for [PRODUCT / SERVICE]:\n- Desktop (>= 1024px): 12-column grid where Feature 1 spans 7 columns (includes a live visual preview or real metric diagram), Feature 2 spans 5 columns, and the second row splits 4 + 4 + 4 with varied visual density.\n- Use a single border-radius family (e.g. 6px), 1px architectural hairlines, and zero nested cards inside cards.\n- Reserve accent color strictly for the 10% focal element (60-30-10 rule).\n- On tablet (768px) switch cleanly to 2 columns; on mobile (390px) stack to 1 column with 16px side padding and zero horizontal overflow."
  },
  {
    "id": "p-sticky-story",
    "cat": "visual",
    "catLabelBg": "Визия и анимация",
    "catLabelEn": "Visual & Motion",
    "titleBg": "Скрол история със „Sticky“ визуална сцена",
    "titleEn": "Scroll-Choreographed Sticky Product Story Section",
    "whyBg": "Създава усещане за интерактивно разказване (като модерните motion сайтове) само с чист CSS position: sticky и IntersectionObserver.",
    "whyEn": "Creates immersive editorial storytelling using CSS position: sticky and lightweight IntersectionObserver state switches.",
    "prompt": "Build a 4-step scroll-driven feature walkthrough for [PRODUCT]:\n- Desktop layout: 2-column split with a left narrative column (4 generous steps) and a right visual stage pinned via position: sticky; top: 96px.\n- Use IntersectionObserver to detect the active step and crossfade the right-side visual state using opacity + translateY(8px) + subtle blur(2px) -> blur(0) in 220ms cubic-bezier(0.23, 1, 0.32, 1).\n- Never hijack native scroll wheel physics.\n- Under 900px mobile width, unstick the stage and render each step's visual inline directly above its explanation.\n- Under prefers-reduced-motion: reduce, switch states immediately with zero blur or movement."
  },
  {
    "id": "p-design-md",
    "cat": "icm",
    "catLabelBg": "ICM и AI система",
    "catLabelEn": "ICM & Agentic OS",
    "titleBg": "Генератор на DESIGN.md спецификация преди писане на код",
    "titleEn": "Complete DESIGN.md Design System Specification Generator",
    "whyBg": "Заключва визуалния стил, токените и забранените клишета преди AI да генерира първия екран.",
    "whyEn": "Locks palette, typography, spacing, motion curves, and anti-slop rules before generating any UI.",
    "prompt": "Before generating any HTML or CSS, author a concise DESIGN.md specification for [BRAND / NICHE]:\n1. Visual Territory & Point of View: 1 sentence describing the exact mood and material world.\n2. Color System (6 named CSS tokens): --ground, --surface, --ink, --muted (must pass WCAG AA >= 4.5:1 on ground/surface), --line, --accent (used on <= 10% of screen).\n3. Typography: 1 display face + 1 body face with full [LANGUAGE/CYRILLIC] support, self-hosted WOFF2, fluid clamp() scale, tracking per size, body line-height >= 1.55 (1.6 for Cyrillic), max-width 65ch.\n4. Spatial System: 12-col desktop / 8-col tablet / 4-col mobile grid, 8px spacing ramp, one strict border-radius token.\n5. Motion Language: single ease-out curve cubic-bezier(0.23, 1, 0.32, 1), durations <= 250ms, tactile :active scale(0.97), GPU properties only.\n6. Explicit Bans: no purple-blue AI gradients, no nested cards, no eyebrows above headings, no em dashes in UI copy, no fake testimonials."
  },
  {
    "id": "p-one-folder-icm",
    "cat": "icm",
    "catLabelBg": "ICM и AI система",
    "catLabelEn": "ICM & Agentic OS",
    "titleBg": "Структура „Една папка“ (ICM по Jake Van Clief)",
    "titleEn": "Jake Van Clief 'One Folder' (ICM) AI Workspace Setup",
    "whyBg": "Превръща обикновена папка на компютъра Ви в надеждна AI система с човешки контрол между етапите и натрупваща се памет.",
    "whyEn": "Turns a plain filesystem directory into an interpretable, portable AI operating system with human checkpoints.",
    "prompt": "Set up an Interpretable Context Methodology (ICM) 'One Folder' workspace for [PROJECT NAME] using numbered sequential stages:\n- 00_context/CONTEXT.md (brand truth, audience, constraints, voice)\n- 00_context/DESIGN.md (locked visual tokens and craft floor)\n- 01_research/ (competitor notes, SERP intent, reference screenshots)\n- 02_wireframe/ (information architecture, real working copy, user flows)\n- 03_build/ (production code reading strictly from 00_context/)\n- 04_qa_launch/ (Pre-launch checklist: CWV, WCAG AA, Schema JSON-LD, 301 map, DNS backup)\n- 99_memory/LESSONS.md (mistakes caught and rules learned so every future run compounds)\nWrite a concise AGENTS.md at the root instructing any AI agent to complete one numbered folder at a time and pause for human review before moving to the next stage."
  },
  {
    "id": "p-emil-motion",
    "cat": "visual",
    "catLabelBg": "Визия и анимация",
    "catLabelEn": "Visual & Motion",
    "titleBg": "Одит и полиране на анимации по философията на Emil Kowalski",
    "titleEn": "Emil Kowalski Tactile Micro-Interactions & Motion Polish",
    "whyBg": "Превръща тромавия и безжизнен интерфейс в отзивчив, бърз и физически приятен софтуер под 250ms.",
    "whyEn": "Transforms sluggish or dead UI into crisp, responsive, interruptible motion under 250ms.",
    "prompt": "Audit and polish all UI transitions and micro-interactions across this project using Emil Kowalski's design engineering rules:\n1. Replace any 'transition: all' with explicit properties (transform, opacity, background-color, border-color).\n2. Replace every 'ease-in' on dropdowns, popovers, and panels with strong ease-out: cubic-bezier(0.23, 1, 0.32, 1) under 250ms.\n3. Add tactile press feedback (:active { transform: scale(0.97); } at 120ms) to all buttons, tabs, and chips.\n4. Set popovers and menus to scale from their trigger via transform-origin (from scale(0.96) + opacity: 0, never scale(0)).\n5. Apply font-variant-numeric: tabular-nums on every counter, timer, and numeric readout so values never jitter.\n6. Keep frequent keyboard actions (like search typing) instant with zero animation delay, and honor prefers-reduced-motion: reduce."
  },
  {
    "id": "p-satori-audit",
    "cat": "visual",
    "catLabelBg": "Визия и анимация",
    "catLabelEn": "Visual & Motion",
    "titleBg": "Графичен одит по Satori Graphics (Типография, Мрежа, Цвят)",
    "titleEn": "Satori Graphics Typography, Grid & 60-30-10 Color Audit",
    "whyBg": "Проверява визуалната йерархия, баланса на празното пространство и оптичното подравняване като старши графичен дизайнер.",
    "whyEn": "Audits hierarchy, whitespace grouping, optical alignment, and color balance like a senior graphic designer.",
    "prompt": "Perform a strict graphic design craft audit of this layout using Satori Graphics principles:\n- Hierarchy (Squint Test): verify clear scale and weight separation (jump >= 2 weights, e.g. 400 vs 700) between H1, H2, body, and metadata.\n- Spacing & Gestalt Proximity: place more whitespace ABOVE headings than BELOW them so every heading visually bonds with its content.\n- Typography: cap body paragraphs at 60-72ch, eliminate widows/orphans via text-wrap: balance/pretty, and tighten display tracking (-0.02em to -0.04em).\n- Color 60-30-10: ensure 60% calm ground, 30% secondary surface, and <= 10% accent reserved solely for primary actions and active states.\n- Report exact CSS changes in a concise Before / After / Why table."
  },
  {
    "id": "p-mobile-390",
    "cat": "layout",
    "catLabelBg": "Структура и мобилни",
    "catLabelEn": "Layout & Mobile",
    "titleBg": "Спасяване на мобилната версия (390px и 320px без скрол грешки)",
    "titleEn": "Mobile 390px Composition Rescue (Fitts's Law + 100dvh)",
    "whyBg": "Поправя най-честите AI грешки на телефон: хоризонтален скрол, малки бутони, изрязан хедър и счупени таблици.",
    "whyEn": "Fixes the top AI mobile bugs: horizontal overflow, tiny tap targets, clipped headers, and broken tables.",
    "prompt": "Audit and compose this site specifically for 390px and 320px mobile viewports:\n1. Enforce overflow-x: clip on html/body and eliminate any fixed pixel widths or 100vw rules causing horizontal scroll.\n2. Replace 100vh with 100dvh so mobile browser address bars never cut off hero CTAs.\n3. Ensure every interactive button, nav link, and footer link has a minimum tap target of 44x44px (Fitts's Law).\n4. Re-tune mobile display H1 to clamp(1.75rem, 7.5vw, 2.4rem) so headlines sit on 2 to 4 crisp lines without pushing the primary CTA off screen.\n5. Wrap data tables in overflow-x: auto containers and stack complex toolbars cleanly vertically."
  },
  {
    "id": "p-seo-aio-geo",
    "cat": "seo",
    "catLabelBg": "SEO / AIO / GEO",
    "catLabelEn": "SEO / AIO / GEO",
    "titleBg": "Пълен SEO + AIO + GEO одит (по Julian Goldie + Google Search Central)",
    "titleEn": "Complete SEO + AIO + GEO + Schema JSON-LD Audit Prompt",
    "whyBg": "Подготвя сайта едновременно за класическото Google класиране, Google AI Overviews и цитиране в ChatGPT/Perplexity.",
    "whyEn": "Optimizes every page simultaneously for Google Search, AI Overviews, and ChatGPT/Perplexity citations.",
    "prompt": "Audit and upgrade this page for unified SEO, AIO (Google AI Overviews), and GEO (ChatGPT, Perplexity, Claude):\n1. Technical & Semantics: exactly one <h1>, ordered h2/h3 hierarchy, unique <title> (50-60 chars), unique <meta description> (140-155 chars), absolute canonical URL, Open Graph + 1200x630 og:image, and descriptive image alt text.\n2. Answer-First Formatting (AIO/GEO): open each major H2 section with a direct, factual 40-60 word answer before expanding into details.\n3. Extractable Proof (GEO): replace vague marketing claims with concrete metrics, semantic HTML <table> comparisons, and verifiable sources.\n4. Structured Data: add valid nested Schema.org JSON-LD (@id linking Organization with sameAs, WebSite, and page-specific Article/Product/LocalBusiness/FAQPage).\n5. Return any missing tags and exact JSON-LD blocks ready to paste."
  },
  {
    "id": "p-ai-visibility-pack",
    "cat": "seo",
    "catLabelBg": "SEO / AIO / GEO",
    "catLabelEn": "SEO / AIO / GEO",
    "titleBg": "Генератор на robots.txt, sitemap.xml и llms.txt за AI ботове",
    "titleEn": "llms.txt + robots.txt + sitemap.xml AI Visibility Pack",
    "whyBg": "Гарантира, че Googlebot, OAI-SearchBot и PerplexityBot могат да четат сайта без блокировки и имат чист индекс.",
    "whyEn": "Ensures Googlebot, OAI-SearchBot, and PerplexityBot can crawl your site cleanly with an AI-ready manifest.",
    "prompt": "Generate three production root files for [DOMAIN, e.g. https://example.com]:\n1. robots.txt: allow standard crawlers plus OAI-SearchBot, PerplexityBot, and ClaudeBot; disallow /admin and private routes; point to the absolute Sitemap URL.\n2. sitemap.xml: valid XML listing only indexable 200 OK canonical URLs with accurate ISO lastmod dates.\n3. llms.txt: clean Markdown manifest summarizing what [BRAND] does, its core pages, key services/docs with absolute URLs, and contact entity details so AI assistants parse the site accurately without HTML noise."
  },
  {
    "id": "p-cwv-rescue",
    "cat": "seo",
    "catLabelBg": "SEO / AIO / GEO",
    "catLabelEn": "SEO / AIO / GEO",
    "titleBg": "Оптимизация на Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS 0)",
    "titleEn": "Core Web Vitals Rescue Prompt (LCP, INP & Zero CLS)",
    "whyBg": "Дава на AI точния технически план за зелени резултати в Google PageSpeed Insights на мобилен 4G.",
    "whyEn": "Gives AI the exact engineering checklist to achieve green mobile PageSpeed Insights scores.",
    "prompt": "Optimize this site to hit green Core Web Vitals on throttled mobile 4G:\n- LCP <= 2.5s: preload the primary hero image or WOFF2 font, set fetchpriority=\"high\" on the LCP image, never lazy-load above-the-fold media, and convert photos to WebP/AVIF under 150 KB.\n- CLS <= 0.05 (target 0.00): declare explicit width and height on every <img> and <svg>, reserve min-height for dynamically hydrated containers, self-host subsetted WOFF2 fonts with font-display: swap and metric-matched fallback @font-face overrides.\n- INP <= 200ms: defer non-critical JS, keep DOM lean, avoid layout thrashing on scroll/click."
  },
  {
    "id": "p-wcag-audit",
    "cat": "layout",
    "catLabelBg": "Структура и мобилни",
    "catLabelEn": "Layout & Mobile",
    "titleBg": "Одит за достъпност WCAG 2.2 AA и клавиатурна навигация",
    "titleEn": "WCAG 2.2 AA Accessibility & Keyboard Navigation Audit",
    "whyBg": "Покрива европейските законови изисквания (EAA) и прави сайта удобен за всички потребители и екранни четци.",
    "whyEn": "Ensures EU accessibility compliance, clean keyboard tab order, and zero contrast failures.",
    "prompt": "Run a thorough WCAG 2.2 AA accessibility upgrade on this codebase:\n1. Add a visible-on-focus skip link as the very first focusable element pointing to <main id=\"main-content\">.\n2. Enforce >= 4.5:1 contrast for normal text and >= 3:1 for large text and UI boundaries.\n3. Guarantee visible :focus-visible outlines (2px solid accent, 3px offset) on every link, button, input, and tab.\n4. Verify semantic landmarks (<header>, <nav>, <main>, <footer>), real <button> for actions vs <a href> for navigation, aria-expanded on drawers/menus, aria-hidden=\"true\" on decorative SVGs, and Escape key dismissal on popovers."
  },
  {
    "id": "p-launch-dns",
    "cat": "launch",
    "catLabelBg": "Пускане и клиенти",
    "catLabelEn": "Launch & Clients",
    "titleBg": "План за безопасно пускане без код (Git + Vercel + DNS + GDPR)",
    "titleEn": "Zero-Code Vercel/Cloudflare Launch & DNS Safety Checklist",
    "whyBg": "Предпазва Ви от критични грешки при пускане на клиентски сайт: счупени имейли (MX записи), изтекли ключове и 404 загуба на SEO.",
    "whyEn": "Prevents costly launch disasters: broken MX email records, leaked API keys, and dropped SEO rankings.",
    "prompt": "Prepare a step-by-step zero-code launch checklist for [CLIENT DOMAIN] deploying via GitHub + [Vercel / Cloudflare Pages]:\n1. Security check: verify .gitignore excludes .env and zero API keys appear in client HTML/JS.\n2. DNS safety: list exact A and CNAME records to point the domain while warning explicitly NOT to alter existing MX, SPF, DKIM, or DMARC email records.\n3. Redesign SEO safety: map old URLs to new URLs with 301 redirects in vercel.json or _redirects.\n4. Compliance & Analytics: verify Privacy/Cookie pages, Google Consent Mode v2 (equal prominence for Reject All), Google Search Console verification, and Microsoft Clarity.\n5. Post-launch smoke test: live form submission, 404 page check, and mobile 390px check."
  },
  {
    "id": "p-comparison-geo",
    "cat": "seo",
    "catLabelBg": "SEO / AIO / GEO",
    "catLabelEn": "SEO / AIO / GEO",
    "titleBg": "Сравнителна страница „X срещу Y“ за комерсиално SEO и GEO",
    "titleEn": "Commercial Comparison ('X vs Y') Page for High-Intent GEO",
    "whyBg": "Страниците за сравнение конвертират най-силно и се цитират най-често от ChatGPT и Perplexity при избор на услуга.",
    "whyEn": "Comparison pages convert highest and are the #1 source type synthesized by AI assistants during buying research.",
    "prompt": "Create an honest, high-converting commercial comparison page: '[OPTION A] vs [OPTION B] for [TARGET AUDIENCE]':\n- Open with a 50-word TL;DR Verdict naming exactly who should pick Option A and who should pick Option B (Answer-First for AIO/GEO).\n- Build a real semantic HTML <table> comparing 7 concrete criteria (pricing model, speed, learning curve, SEO/GEO readiness, scalability, support, ideal use case).\n- Add a transparent Pros & Cons section for both options without biased fluff.\n- Include a structured FAQ section answering 5 real buyer objections with matching FAQPage JSON-LD schema.\n- Close with one clear, low-friction CTA tailored to the visitor's decision stage."
  },
  {
    "id": "p-client-brief",
    "cat": "launch",
    "catLabelBg": "Пускане и клиенти",
    "catLabelEn": "Launch & Clients",
    "titleBg": "Клиентски бриф и защита от безплатни добавки (Scope Creep)",
    "titleEn": "Client Discovery Brief & Scope-Protection Document",
    "whyBg": "Задава ясни граници, реални очаквания, брой страници и рундове ревизии още преди старта на проекта.",
    "whyEn": "Establishes clear deliverables, page counts, revision rounds, and out-of-scope boundaries before work begins.",
    "prompt": "Draft a crisp 1-page Client Discovery Brief & Scope Agreement for a [WEBSITE / REDESIGN] project for [CLIENT INDUSTRY]:\n- Business Goal & Single Primary Conversion Action (what defines success in 90 days).\n- Exact Deliverables List (exact page count, responsive breakpoints 1440/768/390, basic Technical SEO + Schema, contact form, analytics).\n- Client Responsibilities & Timeline (deadlines for supplying real photos, legal info, and feedback).\n- Revision Policy (2 structured revision rounds included; extra requests logged as Phase 2 with separate estimate).\n- Handover Package (full domain/repo ownership, 5-minute Loom walkthrough video, optional monthly SEO/GEO care retainer)."
  },
  {
    "id": "p-case-study",
    "cat": "launch",
    "catLabelBg": "Пускане и клиенти",
    "catLabelEn": "Launch & Clients",
    "titleBg": "Портфолио кейс, който продава (Проблем -> Процес -> Резултат)",
    "titleEn": "High-Craft Portfolio Case Study Page Structure",
    "whyBg": "Един добре аргументиран кейс (бриф, решения, преди/след, скорост, SEO) продава по-добре от 15 празни скрийншота.",
    "whyEn": "One evidence-backed case study explaining the problem, design decisions, and measurable outcome beats 15 silent mockups.",
    "prompt": "Design and structure a portfolio Case Study page for [PROJECT NAME]:\n1. Opening Frame: real project visual, client name, role, timeline, and 1-sentence outcome summary.\n2. The Problem: specific business/UX/SEO bottlenecks the old site had (only real facts).\n3. Design & Architecture Decisions: show the chosen visual direction (palette, typography, grid), why it fits the audience, and how mobile UX was composed.\n4. Before vs. After Evidence: side-by-side layout comparison and measured improvements (e.g. PageSpeed LCP, CLS, accessibility score, conversion clarity).\n5. Closing CTA inviting prospective clients to book a short discovery call."
  }
];
