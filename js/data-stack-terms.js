/* ==========================================================================
   CRAFT ATLAS — 100 DEEP FRAMEWORK, MOTION, 3D, BIG-TECH & COMMUNITY TERMS
   Synthesized from Next.js, GSAP, Tailwind v4, Three.js, Apple HIG, Material 3,
   Stripe, Linear, Supabase, Playwright, Codrops & Reddit Design Communities.
   Expands Encyclopedia from 300 -> 400 Terms (Zero Personal/Influencer Names).
   ========================================================================== */

window.CRAFT_STACK_TERMS = [
  /* ===================== NEXT.JS 15/16 APP ROUTER (16) ===================== */
  {
    id: "st-01", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "React Server Components (RSC)", bg: "Сървърни React компоненти (RSC)",
    defBg: "Компонентите по подразбиране в Next.js App Router. Изпълняват се само на сървъра и пращат 0 KB JavaScript към браузъра, като могат директно да четат бази данни и тайни ключове.",
    defEn: "Default components in Next.js App Router that render strictly on the server, shipping zero client JS bundle while safely reading databases and secrets.",
    tipBg: "Дръж страниците и тежките текстови блокове като Server Components и ползвай 'use client' само за малки интерактивни бутони.",
    tipEn: "Prompt AI: 'Keep layouts and pages as React Server Components by default; isolate interactive buttons/forms in tiny leaf Client Components.'"
  },
  {
    id: "st-02", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "'use client' Boundary", bg: "Граница 'use client'",
    defBg: "Директива в началото на файл в Next.js, която маркира интерактивен компонент (useState, onClick, localStorage, GSAP/Three.js). Поставя се възможно най-надолу в дървото.",
    defEn: "Directive at the top of a Next.js file opting into browser interactivity (state, click events, window, GSAP). Push it down to the smallest interactive leaf.",
    tipBg: "Никога не слагай 'use client' най-отгоре в layout.tsx, иначе целият сайт губи сървърните ползи.",
    tipEn: "Never put 'use client' on root layout.tsx; pass Server Components as children inside client wrappers."
  },
  {
    id: "st-03", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Next.js Server Actions & next/form", bg: "Сървърни действия (Server Actions)",
    defBg: "Асинхронни функции с 'use server', които обработват форми и записи в базата директно от HTML <form action={...}> без ръчно писане на REST API маршрути.",
    defEn: "Async 'use server' functions bound directly to HTML forms for mutations without boilerplate API endpoints, supporting progressive enhancement.",
    tipBg: "Винаги валидирай входните данни (напр. със Zod) и проверявай аутентикацията вътре във всяка Server Action.",
    tipEn: "Prompt AI: 'Validate every Server Action payload with Zod and verify auth via getUser() before mutating data.'"
  },
  {
    id: "st-04", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "'use cache' & revalidateTag", bg: "Изрично кеширане ('use cache')",
    defBg: "Модерният Next.js 15/16 модел за кеширане: динамичните заявки не се кешират на сляпо, а маркираш точни функции/компоненти с 'use cache' и обновяваш данните по таг.",
    defEn: "Explicit Next.js caching directive that caches specific components or queries with automatic cache keys and instant invalidation via revalidateTag().",
    tipBg: "Използвай revalidateTag след редакция в CMS, за да се обнови страницата за милисекунди без пълен ребилд.",
    tipEn: "Ask AI to tag cached CMS queries and invoke revalidateTag() from webhook handlers on content publish."
  },
  {
    id: "st-05", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Partial Prerendering (PPR)", bg: "Частично пред-рендиране (PPR)",
    defBg: "Хибриден режим в Next.js, който сервира мигновено статичната обвивка на страницата от CDN, докато персонализираните блокове (количка, профил) стриймват паралелно в Suspense.",
    defEn: "Hybrid Next.js rendering serving an instant static edge shell while streaming dynamic personalized segments inside <Suspense> boundaries simultaneously.",
    tipBg: "Обвий бавните или потребителски секции в <Suspense fallback={<Skeleton />}> за мигновен TTFB.",
    tipEn: "Wrap dynamic user/cart panels in <Suspense> with height-matched skeletons so static shells render instantly."
  },
  {
    id: "st-06", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "React Suspense Streaming", bg: "Стрийминг с React Suspense",
    defBg: "Позволява на браузъра да покаже навигацията и Hero секцията веднага, докато по-тежките данни се дозареждат на части без да блокират целия екран.",
    defEn: "Streams HTML chunks progressively from server to browser so above-the-fold UI paints immediately while slower data panels resolve gracefully.",
    tipBg: "Поставяй loading.tsx или <Suspense> около бавни заявки към база данни или външни API-та.",
    tipEn: "Use loading.tsx and fine-grained Suspense boundaries to prevent slow queries from blocking First Contentful Paint."
  },
  {
    id: "st-07", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "next/image Component", bg: "Компонент next/image",
    defBg: "Вграден компонент за изображения в Next.js: автоматично преоразмерява в WebP/AVIF, предотвратява CLS скокове, зарежда отложено и поддържа priority за Hero LCP.",
    defEn: "Built-in Next.js image optimizer delivering automatic WebP/AVIF resizing, responsive srcset, CLS prevention, and priority loading for LCP hero shots.",
    tipBg: "Задай priority (или preload) на главната Hero снимка и точен sizes атрибут за мобилни и десктоп ширини.",
    tipEn: "Always pass accurate sizes='(max-width: 768px) 100vw, 50vw' and priority on the LCP hero <Image />."
  },
  {
    id: "st-08", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "next/font Automatic Self-Hosting", bg: "Автоматични локални шрифтове (next/font)",
    defBg: "Изтегля Google или локални шрифтове по време на build и ги хоства от твоя домейн с автоматични size-adjust фолбеци за нулев Layout Shift и пълна GDPR съвместимост.",
    defEn: "Downloads and self-hosts fonts at build time with automatic metric-adjusted fallbacks, eliminating external Google Fonts requests and CLS jumps.",
    tipBg: "Никога не слагай <link href='fonts.googleapis.com'> в Next.js — ползвай next/font/google или next/font/local.",
    tipEn: "Prompt AI: 'Load all typography through next/font with CSS variable binding and zero external font requests.'"
  },
  {
    id: "st-09", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Next.js Metadata API & generateMetadata", bg: "Metadata API и generateMetadata",
    defBg: "Типизиран начин в App Router за задаване на уникални <title>, description, canonical, robots и Open Graph тагове статично или динамично по URL slug.",
    defEn: "Type-safe App Router API for generating unique titles, descriptions, canonical URLs, and Open Graph metadata statically or dynamically per route.",
    tipBg: "Задай metadataBase в root layout.tsx, за да работят всички относителни OG снимки коректно.",
    tipEn: "Always define metadataBase in app/layout.tsx and implement generateMetadata() on every dynamic [slug] page."
  },
  {
    id: "st-10", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Dynamic OG Images (next/og & Satori)", bg: "Динамични OG карти (next/og / Satori)",
    defBg: "Генерира 1200x630 социални преглед-снимки на живо на Edge сървъра от JSX/Flexbox (чрез Satori), така че всяка статия или продукт има уникална красива карта при споделяне.",
    defEn: "Generates crisp 1200x630 social preview PNGs on the edge from Flexbox JSX using Satori via opengraph-image.tsx.",
    tipBg: "Satori поддържа Flexbox (не CSS Grid) — дръж дизайна на OG картата изчистен с едър шрифт и контраст.",
    tipEn: "Use Flexbox-only layouts and fetched WOFF/TTF ArrayBuffers when generating dynamic opengraph-image.tsx cards."
  },
  {
    id: "st-11", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Next.js Route Handlers (route.ts)", bg: "Сървърни маршрути (Route Handlers)",
    defBg: "Заместват старите API routes в App Router — обработват webhooks (Stripe), контактни форми, RSS/sitemap и бекенд интеграции със стандартни Web Request/Response обекти.",
    defEn: "App Router backend endpoints (app/api/.../route.ts) built on Web Request/Response standards for webhooks, forms, and third-party API proxying.",
    tipBg: "Приемай суровия текст (await req.text()) в Stripe webhook route.ts, иначе проверката на подписа ще гръмне.",
    tipEn: "Always read raw body via await request.text() inside webhook Route Handlers before signature verification."
  },
  {
    id: "st-12", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Next.js Middleware / Proxy Routing", bg: "Middleware за пренасочване и език",
    defBg: "Код, който се изпълнява преди заявката да стигне до страницата: идеален за пренасочвания, геолокация на език, A/B тестове и бърза проверка на auth бисквитки.",
    defEn: "Lightweight request interceptor running before route rendering for locale redirects, security headers, and fast session cookie checks.",
    tipBg: "Дръж middleware ултра лек (без тежки DB заявки) и винаги проверявай правата повторно в Server Components.",
    tipEn: "Keep middleware fast with a strict matcher config; never rely on middleware alone as your only auth check."
  },
  {
    id: "st-13", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "SSG vs. ISR vs. SSR Rendering", bg: "Статично (SSG), ISR и Сървърно (SSR)",
    defBg: "SSG генерира HTML веднъж при build (най-бързо); ISR го обновява на заден план на интервал/таг; SSR го строи наново при всяка заявка (за живи потребителски данни).",
    defEn: "SSG builds HTML once at deploy (fastest); ISR refreshes cached pages on schedule or webhook; SSR renders per request for live personalized views.",
    tipBg: "Ползвай SSG/ISR за маркетингови страници и блогове, а SSR само за табла и профили.",
    tipEn: "Default marketing and SEO pages to static/cached rendering for sub-100ms TTFB; reserve dynamic SSR for dashboards."
  },
  {
    id: "st-14", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "React Hydration Mismatch", bg: "Разминаване при хидратация (Hydration Error)",
    defBg: "Грешка, когато сървърният HTML се различава от първия рендер в браузъра (напр. заради Date.now(), Math.random() или localStorage тема, прочетена твърде рано).",
    defEn: "Runtime error caused when server-rendered HTML differs from the initial browser render (often from Date.now(), random IDs, or reading localStorage during render).",
    tipBg: "Четѝ localStorage/window в useEffect или сложи suppressHydrationWarning само върху <html> за Dark Mode.",
    tipEn: "Prompt AI: 'Prevent hydration mismatches by placing suppressHydrationWarning on <html> and deferring browser-only values to useEffect.'"
  },
  {
    id: "st-15", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Next.js Error & Not-Found Boundaries", bg: "Граници за грешки (error.tsx / not-found.tsx)",
    defBg: "Специални файлове в App Router, които хващат сривове в отделна секция и показват красив екран за възстановяване с бутон Опитай отново, без да пада целият сайт.",
    defEn: "Dedicated route files (error.tsx, global-error.tsx, not-found.tsx) that catch crashes locally and offer recovery actions without breaking the entire app.",
    tipBg: "Винаги създавай брандирани error.tsx и not-found.tsx преди клиентски деплой.",
    tipEn: "Include styled not-found.tsx and error.tsx recovery boundaries in every Next.js production app."
  },
  {
    id: "st-16", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Parallel & Intercepting Routes", bg: "Паралелни и прихващащи маршрути",
    defBg: "Напреднал App Router модел (@modal / (.)photo), при който клик върху карта отваря модал с реален URL, а при презареждане зарежда пълната страница.",
    defEn: "App Router pattern allowing gallery items or previews to open as clean overlay modals with shareable URLs that resolve to full pages on refresh.",
    tipBg: "Идеално за портфолио галерии и е-магазини, където искаш бърз преглед + SEO индекс на всеки елемент.",
    tipEn: "Use intercepting modal routes for portfolio items so users get instant previews and clean shareable URLs."
  },

  /* ===================== GSAP (FREE SUITE), MOTION, LENIS & 3D WEBGL (22) ===================== */
  {
    id: "st-17", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP Free Complete Plugin Suite", bg: "Пълният безплатен пакет GSAP плъгини",
    defBg: "След придобиването от Webflow целият GSAP пакет — включително ScrollTrigger, SplitText, Flip, ScrollSmoother, MorphSVG и DrawSVG — е 100% безплатен за комерсиални сайтове.",
    defEn: "The entire GSAP ecosystem (ScrollTrigger, SplitText, Flip, ScrollSmoother, MorphSVG, DrawSVG) is now 100% free for commercial web builds.",
    tipBg: "Регистрирай само плъгините, които реално ползваш (gsap.registerPlugin), за да пазиш JS пакета лек.",
    tipEn: "Import and register only the specific GSAP plugins needed per section so bundle size stays minimal."
  },
  {
    id: "st-18", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP ScrollTrigger (scrub vs. toggleActions)", bg: "GSAP ScrollTrigger (scrub срещу toggleActions)",
    defBg: "Свързва анимации със скрола: scrub привързва прогреса 1:1 към позицията на скролбара, а toggleActions пуска плавна еднократна анимация при влизане в екрана.",
    defEn: "Binds timelines to viewport scroll: scrub locks playback directly to scroll position (e.g. scrub: 0.6), whereas toggleActions fires clean one-shot reveals.",
    tipBg: "Никога не влагай ScrollTrigger вътре в timeline, който вече има ScrollTrigger — те се бият за контрол.",
    tipEn: "Never nest ScrollTriggers inside a scrubbed parent timeline; keep markers: false in production."
  },
  {
    id: "st-19", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP SplitText Masked Reveals", bg: "GSAP SplitText маскирано разкриване",
    defBg: "Разделя заглавия на редове, думи или букви с overflow: hidden маска за кинематографично плавно излизане нагоре, като пази достъпността за екранни четци.",
    defEn: "Splits display headlines into masked lines, words, or characters for crisp editorial upward reveals while preserving accessibility and responsive wrapping.",
    tipBg: "Винаги изчакай document.fonts.ready преди SplitText и го преизчислявай чисто при resize (или ползвай mask: 'lines').",
    tipEn: "Prompt AI: 'Wait for document.fonts.ready before initializing SplitText and revert cleanly inside gsap.context().'"
  },
  {
    id: "st-20", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP Flip (Layout State Morphing)", bg: "GSAP Flip (Морфинг между подредби)",
    defBg: "Записва позициите на елементите (Flip.getState), сменяш CSS класа или филтъра, и Flip.from() ги пренарежда плавно на GPU без скокове.",
    defEn: "Records element bounding boxes via Flip.getState(), applies a DOM/grid layout change, and smoothly morphs elements between states on the GPU.",
    tipBg: "Перфектно за превключване между решетка/списък, филтриране на портфолио и разширяване на карти.",
    tipEn: "Use GSAP Flip for seamless category filter animations and grid-to-detail transitions without layout stutter."
  },
  {
    id: "st-21", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP ScrollSmoother (data-speed / data-lag)", bg: "GSAP ScrollSmoother и паралакс скорост",
    defBg: "Създава копринено плавен скрол върху нативния скролбар с готови HTML атрибути data-speed='0.8' и data-lag='0.2' за естествена дълбочина между слоевете.",
    defEn: "Applies smooth inertial scrolling over native browser scrollbars with declarative data-speed and data-lag parallax attributes.",
    tipBg: "Изисква обвивка #smooth-wrapper > #smooth-content и трябва да се изключва на слаби мобилни устройства и при reduced-motion.",
    tipEn: "Keep smoothTouch: 0 or disabled on mobile devices so native iOS/Android touch physics stay crisp."
  },
  {
    id: "st-22", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "gsap.context() & useGSAP Cleanup", bg: "Почистване с gsap.context() / useGSAP",
    defBg: "Групира всички анимации и ScrollTrigger-и в един обхват, така че ctx.revert() ги изтрива чисто при смяна на страница в React/Next.js без утечки на памет.",
    defEn: "Scopes all GSAP tweens and ScrollTriggers to a component so ctx.revert() (or @gsap/react useGSAP) cleans up cleanly on unmount with zero memory leaks.",
    tipBg: "В React/Next.js ВИНАГИ обвивай GSAP кода в useGSAP() или gsap.context() с ctx.revert() в return.",
    tipEn: "Prompt AI: 'Wrap every React/Next.js GSAP animation inside useGSAP() or gsap.context() with cleanup on unmount.'"
  },
  {
    id: "st-23", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "gsap.matchMedia() Responsive Motion", bg: "Адаптивни анимации (gsap.matchMedia)",
    defBg: "Позволява ти да пускаш сложни хореографии само на десктоп (min-width: 1024px) и да ги опростяваш или изключваш автоматично на телефон и при prefers-reduced-motion.",
    defEn: "Scopes animations cleanly to media queries (desktop vs. mobile) and prefers-reduced-motion, automatically reverting animations when breakpoints change.",
    tipBg: "Никога не насилвай тежки хоризонтални скрол пинове на 390px телефони — използвай gsap.matchMedia().",
    tipEn: "Gate pinned scroll scenes behind gsap.matchMedia() '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'."
  },
  {
    id: "st-24", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GSAP Timelines & Stagger Choreography", bg: "GSAP таймлайни и каскадно редене (Stagger)",
    defBg: "Синхронизира поредица от елементи на един общ часовник с припокриване ('-=0.3') и фино каскадно забавяне (stagger: 0.06), за да диша страницата като оркестър.",
    defEn: "Orchestrates sequenced entrances on one shared timeline using overlap offsets ('-=0.3') and tight staggers (0.04-0.08s) instead of random disconnected delays.",
    tipBg: "Дръж stagger между 0.04s и 0.08s — твърде дългите забавяния карат потребителя да чака.",
    tipEn: "Use one GSAP timeline with 0.05s staggers and power3.out easing so hero entrances settle under 700ms."
  },
  {
    id: "st-25", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "MorphSVG & DrawSVG Vector Motion", bg: "Векторни анимации MorphSVG и DrawSVG",
    defBg: "DrawSVG чертае SVG линии и подписи в реално време, а MorphSVG прелива плавно една векторна форма в друга дори при различен брой точки.",
    defEn: "Free GSAP vector plugins that progressively draw SVG paths (DrawSVG) or morph smoothly between arbitrary SVG shapes (MorphSVG).",
    tipBg: "Ползвай за лога, диаграми и деликатни стрелки — пази SVG пътищата чисти и с малко възли.",
    tipEn: "Use DrawSVG on clean single-stroke architectural diagrams to highlight process steps on scroll."
  },
  {
    id: "st-26", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Lenis Smooth Scroll", bg: "Инерционен скрол с Lenis",
    defBg: "Ултра-лека open-source библиотека за плавен инерционен скрол, която не чупи position: sticky, accessibility и се синхронизира перфектно с GSAP ScrollTrigger.",
    defEn: "Lightweight inertial smooth-scrolling engine that preserves native position: sticky, keyboard scrolling, and syncs cleanly with GSAP ScrollTrigger.",
    tipBg: "Изключи Lenis при prefers-reduced-motion и не прекалявай с инерцията (duration ~1.0-1.15).",
    tipEn: "Sync Lenis with gsap.ticker when pairing with ScrollTrigger, and bypass it under prefers-reduced-motion."
  },
  {
    id: "st-27", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Motion (Framer Motion) & layoutId", bg: "Motion (Framer Motion) и споделен layoutId",
    defBg: "Декларативна библиотека за React анимации: AnimatePresence анимира изчезващи елементи, а споделеният layoutId плъзга активния фон на таб или карта магически между позиции.",
    defEn: "Declarative React animation library featuring AnimatePresence exit transitions and layoutId shared-element morphing (like sliding active tab pills).",
    tipBg: "Обвий приложението в <MotionConfig reducedMotion='user'> за автоматично уважение на настройките за движение.",
    tipEn: "Prompt AI: 'Use Motion layoutId for sliding tab indicators and wrap the app in <MotionConfig reducedMotion=\"user\">.'"
  },
  {
    id: "st-28", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Spring Physics (Stiffness / Damping / Mass)", bg: "Пружинна физика (Stiffness / Damping)",
    defBg: "Вместо фиксирана продължителност в милисекунди, пружинната физика изчислява естествено ускорение и прекъсване без засечка, когато потребителят кликне повторно по средата.",
    defEn: "Physics-based animation driven by stiffness, damping, and mass that feels organic and stays naturally interruptible when users click mid-transition.",
    tipBg: "За остър професионален UI ползвай критично демпвана пружина без детско подскачане (bounce: 0-0.15).",
    tipEn: "Use snappy low-bounce springs (stiffness 400, damping 32) for UI drawers, switches, and segmented controls."
  },
  {
    id: "st-29", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Three.js & React Three Fiber (R3F)", bg: "Three.js и React Three Fiber (R3F)",
    defBg: "Стандартът за интерактивна 3D WebGL графика в браузъра. R3F позволява да описваш 3D сцени, светлини и камери декларативно като React компоненти.",
    defEn: "The web standard for real-time 3D WebGL experiences; React Three Fiber brings declarative component composition and automatic lifecycle handling to Three.js.",
    tipBg: "Използвай 3D само когато усилва продукта (напр. интерактивен хардуер/скулптура) — никога като бавен декор.",
    tipEn: "Lazy-load 3D canvases below the fold or behind client:visible so initial page load stays blazing fast."
  },
  {
    id: "st-30", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GLB / glTF 3D Web Standard", bg: "3D формат GLB / glTF",
    defBg: "JPEG-ът на 3D уеба: един бинарен .glb файл съдържа геометрията, PBR материалите, текстурите и анимациите готов за директно зареждане в Three.js.",
    defEn: "The binary standard for 3D web assets bundling meshes, PBR materials, textures, and animations into one fast-loading .glb file.",
    tipBg: "Дръж продукционните .glb модели под 2-4 MB чрез Draco и KTX2 компресия.",
    tipEn: "Export Blender scenes as compressed .glb under 3 MB with baked lighting and clean centered pivot points."
  },
  {
    id: "st-31", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Draco 3D Geometry Compression", bg: "Draco компресия за 3D геометрия",
    defBg: "Отворен алгоритъм от Google, който свива размера на 3D мрежите в GLB файлове с до 80-90%, разкодиран паралелно в Web Worker без да блокира интерфейса.",
    defEn: "Open-source mesh compression shrinking 3D GLB geometry file sizes by 80-90% and decoding off the main thread in a Web Worker.",
    tipBg: "Винаги хоствай Draco декодерите локално в /public/draco/ за максимална надеждност и скорост.",
    tipEn: "Configure DRACOLoader with locally hosted WASM decoders and dispose of loader workers on teardown."
  },
  {
    id: "st-32", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "KTX2 / Basis Universal GPU Textures", bg: "GPU текстури KTX2 / Basis Universal",
    defBg: "За разлика от PNG/JPG, които се разкомпресират огромни във видеопаметта (VRAM), KTX2 остава компресиран директно на GPU и спасява телефоните от крашове.",
    defEn: "GPU-native compressed textures that stay tiny inside mobile VRAM (unlike PNG/JPG), cutting 3D memory usage by 75%+ and preventing Safari tab crashes.",
    tipBg: "Конвертирай тежките 2K/4K 3D текстури в KTX2 с gltf-transform преди пускане на живо.",
    tipEn: "Compress 3D PBR textures to KTX2 via gltf-transform and detect renderer format support with KTX2Loader."
  },
  {
    id: "st-33", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "WebGL Pixel Ratio Cap (dpr <= 2)", bg: "Ограничение на WebGL резолюцията (dpr <= 2)",
    defBg: "Ограничава renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), защото 3x/4x мобилни екрани умножават фрагментните шейдъри 9x-16x и прегряват телефона.",
    defEn: "Capping WebGL devicePixelRatio at 2 prevents 3x/4x mobile screens from multiplying GPU pixel fill-rate 9x-16x with zero visible sharpness loss.",
    tipBg: "Задължителен ред във всяка Three.js или Canvas сцена: Math.min(window.devicePixelRatio, 2).",
    tipEn: "Always cap Three.js canvas dpr to [1, 2] and enable AdaptiveDpr for smooth mobile frame rates."
  },
  {
    id: "st-34", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Three.js GPU dispose() Memory Management", bg: "Освобождаване на GPU памет (dispose)",
    defBg: "JavaScript Garbage Collector НЕ чисти WebGL буфери и текстури. При смяна на сцена трябва ръчно да извикаш .dispose() на geometry, material и texture, иначе паметта изтича.",
    defEn: "Manually invoking .dispose() on geometries, materials, textures, and loaders on route unmount since JS garbage collection cannot free WebGL VRAM.",
    tipBg: "Провери renderer.info.memory след смяна на страници, за да си сигурен, че няма течове на памет.",
    tipEn: "Prompt AI: 'Traverse and dispose every Three.js geometry, material, texture, and shader uniform on component unmount.'"
  },
  {
    id: "st-35", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "On-Demand 3D Rendering (frameloop='demand')", bg: "3D рендиране при нужда (frameloop='demand')",
    defBg: "Рендира 3D кадър само когато потребителят движи камерата или взаимодейства, вместо да върти GPU на 100% 60 пъти в секунда докато екранът стои неподвижен.",
    defEn: "Renders WebGL frames only when camera, pointer, or state changes instead of spinning the laptop fan continuously at 60fps on idle pages.",
    tipBg: "Комбинирай с IntersectionObserver, който спира 3D цикъла, щом потребителят скролира под сцената.",
    tipEn: "Pause WebGL requestAnimationFrame loops automatically whenever the canvas leaves the viewport."
  },
  {
    id: "st-36", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "GLSL Fragment Shaders & precision mediump", bg: "GLSL шейдъри и мобилна прецизност",
    defBg: "Малки програми върху GPU, които рисуват течна светлина, вълни и оптични изкривявания. На мобилни GPU precision mediump float и избягването на if/else дават 2x по-гладки кадри.",
    defEn: "GPU programs painting custom optical lighting and fluid distortion; enforcing precision mediump float and branchless mix()/step() math keeps mobile smooth.",
    tipBg: "Никога не създавай нови Vector2()/Color() обекти вътре в requestAnimationFrame — мутирай ги на място.",
    tipEn: "Pre-allocate Three.js vectors/uniforms outside the render loop to eliminate Garbage Collection frame drops."
  },
  {
    id: "st-37", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Zero-Allocation Animation Loops", bg: "Анимационни цикли без нови алокации",
    defBg: "Създаването на обекти или масиви на всеки кадър (60 пъти/сек) кара браузъра да пуска Garbage Collector и причинява микро-засичане (jank).",
    defEn: "Reusing pre-allocated vectors and variables inside requestAnimationFrame instead of creating new objects 60 times per second, preventing GC micro-stutter.",
    tipBg: "Дръж scroll/pointer слушателите passive: true и обновявай само предварително заделени стойности.",
    tipEn: "Audit RAF loops for 'new ' allocations and mark all scroll/wheel/touch listeners { passive: true }."
  },
  {
    id: "st-38", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Progressive 3D Mobile Poster Fallback", bg: "Резервен 2D кадър за слаби устройства",
    defBg: "Когато устройството няма WebGL, има пестене на батерия или prefers-reduced-motion, показваш мигновено красив статичен WebP рендер вместо черен празен блок.",
    defEn: "Serving an instant high-craft WebP render whenever WebGL is unavailable, Save-Data is active, or prefers-reduced-motion is set.",
    tipBg: "Статичният постер действа и като мигновен LCP кадър, докато 3D сцената зарежда тихо отзад.",
    tipEn: "Always render a high-resolution WebP poster underneath 3D canvases for instant LCP and graceful fallback."
  },

  /* ===================== TAILWIND V4, ASTRO, RADIX & MODERN CSS (18) ===================== */
  {
    id: "st-39", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "Tailwind CSS v4 (@theme CSS-First)", bg: "Tailwind CSS v4 (CSS-First @theme)",
    defBg: "Новият Tailwind v4 премахва tailwind.config.js и дефинира цветове, шрифтове и радиуси директно в CSS чрез @import 'tailwindcss' и @theme блокове с нативни OKLCH токени.",
    defEn: "Tailwind v4 replaces tailwind.config.js with CSS-first @theme tokens inside globals.css, exposing every design token directly as native CSS variables.",
    tipBg: "Дръж всички бранд токени в @theme, за да работят еднакво в Tailwind класове и в чист CSS/JS.",
    tipEn: "Prompt AI: 'Configure Tailwind CSS v4 using @import \"tailwindcss\" and @theme tokens instead of legacy tailwind.config.js.'"
  },
  {
    id: "st-40", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Headless UI Primitives (Radix UI / Base UI)", bg: "Безстилови достъпни примитиви (Radix / Base UI)",
    defBg: "Готови React компоненти без наложен дизайн, които решават най-трудните UX детайли вместо теб: клавиатурни стрелки, ARIA, focus trap и позициониране на поповъри.",
    defEn: "Unstyled, WAI-ARIA-compliant component primitives handling focus trapping, roving tabindex, screen readers, and portal collisions so you control 100% of the visual craft.",
    tipBg: "Никога не пиши сложен достъпен Dropdown, Combobox или Dialog от нулата в React — ползвай Radix/Base UI.",
    tipEn: "Use Radix UI or Base UI primitives under custom tokens so dialogs, menus, and tabs pass accessibility out of the box."
  },
  {
    id: "st-41", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Copy-Owned Component Model (shadcn/ui)", bg: "Собствени копирани компоненти (shadcn/ui)",
    defBg: "Вместо затворен npm пакет, чийто дизайн не можеш да промениш, компонентите се копират директно в папката ти /components/ui/ върху Radix + Tailwind за пълен контрол.",
    defEn: "Architecture where accessible Radix + Tailwind components live directly inside your repo (/components/ui) so you own, restyle, and audit every line.",
    tipBg: "Винаги пребоядисвай shadcn компонентите по твоя DESIGN.md, за да не изглежда сайтът като дефолтен шаблон.",
    tipEn: "Retokenize shadcn/ui defaults immediately via CSS variables so your brand looks bespoke, never stock."
  },
  {
    id: "st-42", cat: "frameworks", catLabelBg: "Next.js / GSAP / Стек", catLabelEn: "Next.js / GSAP / Stack",
    en: "Astro Islands Architecture", bg: "Островна архитектура (Astro Islands)",
    defBg: "Доставя 100% чист HTML с 0 KB JavaScript по подразбиране и активира интерактивни React/Svelte острови само където са нужни (client:visible, client:idle).",
    defEn: "Zero-JS-by-default static architecture that hydrates isolated interactive widgets selectively using client:visible or client:idle directives.",
    tipBg: "Ненадминат избор за редакционни сайтове, блогове, документация и портфолиа, гонещи 100 Lighthouse.",
    tipEn: "Choose Astro with client:visible islands for content-heavy marketing sites that still need interactive calculators or 3D heroes."
  },
  {
    id: "st-43", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "CSS Cascade Layers (@layer)", bg: "Каскадни слоеве (@layer)",
    defBg: "Задава ясен ред на приоритет в CSS (@layer reset, base, components, utilities;), премахвайки битките със специфичност и нуждата от грозни !important хакове.",
    defEn: "Explicitly declares CSS precedence tiers (@layer reset, base, components, utilities) so styles override predictably without !important wars.",
    tipBg: "Поставяй стилове на външни плъгини в по-ранен слой, за да ги презаписваш чисто със свои токени.",
    tipEn: "Organize large stylesheets into @layer reset, tokens, components, utilities to kill !important overrides."
  },
  {
    id: "st-44", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "CSS :has() Parent Selector", bg: "Родителски селектор :has()",
    defBg: "Позволява да стилизираш родителски елемент спрямо това, което съдържа (напр. .card:has(img) или form:has(:invalid)), спестявайки десетки редове JavaScript.",
    defEn: "Styles a parent container dynamically based on child state or presence (e.g. form:has(input:invalid) or .card:has(img)) using pure CSS.",
    tipBg: "Перфектно за осветяване на цяла група, когато вътрешният чекбокс е избран: label:has(input:checked).",
    tipEn: "Use CSS :has() for state-aware cards, sibling focus-dimming galleries, and form validation highlights without JS."
  },
  {
    id: "st-45", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "Native accent-color Theming", bg: "Нативно оцветяване (accent-color)",
    defBg: "Едноредово CSS свойство, което оцветява нативните чекбоксове, радио бутони, прогрес барове и range плъзгачи в акцентния цвят на бранда ти.",
    defEn: "Single CSS property theming native checkboxes, radio inputs, range sliders, and progress bars directly with your brand accent token.",
    tipBg: "Постави accent-color: var(--accent) в :root за мигновена визуална хармония на всички контроли.",
    tipEn: "Set accent-color: var(--accent) globally so native inputs match your palette with zero custom DOM hacks."
  },
  {
    id: "st-46", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "interpolate-size: allow-keywords", bg: "Анимация до height: auto (interpolate-size)",
    defBg: "Модерно CSS правило, което позволява плавен преход от height: 0 към height: auto (идеално за акордеони и падащи менюта) без JS мерене на височина.",
    defEn: "Modern CSS rule enabling smooth transitions from height: 0 to intrinsic height: auto on accordions and disclosures without JS height measurement.",
    tipBg: "При по-стари браузъри пада чисто на мигновено отваряне — 100% безопасно прогресивно подобрение.",
    tipEn: "Add interpolate-size: allow-keywords on :root for silky CSS-only <details> and accordion animations."
  },
  {
    id: "st-47", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "CSS @property Animatable Variables", bg: "Анимируеми CSS променливи (@property)",
    defBg: "Регистрира точния тип на CSS променлива (<color>, <angle>, <percentage>), позволявайки плавни анимации на градиенти и ъгли, които иначе са невъзможни в CSS.",
    defEn: "Registers strongly typed CSS custom properties (<angle>, <color>, <number>) so browsers can smoothly interpolate gradients and shader-like effects.",
    tipBg: "Използвай @property --angle за елегантни фини светлинни рамки без JS цикли.",
    tipEn: "Use @property typed variables for subtle gradient transitions while still honoring prefers-reduced-motion."
  },
  {
    id: "st-48", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "SVG viewBox, currentColor & SVGO", bg: "Оптимизация на SVG (viewBox & SVGO)",
    defBg: "Почистването на излишни редакторски метаданни (SVGO), закръглянето на координати и ползването на fill='currentColor' правят иконите 5x по-леки и адаптивни към Dark Mode.",
    defEn: "Stripping editor bloat with SVGO, preserving clean viewBox geometry, and using currentColor makes icons tiny and automatically Dark/Light theme aware.",
    tipBg: "Никога не оставяй твърди fill='#000000' в inline SVG икони — ползвай currentColor или CSS токени.",
    tipEn: "Prompt AI: 'Use currentColor or CSS custom properties on every inline SVG so icons invert cleanly in dark mode.'"
  },
  {
    id: "st-49", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "stroke-dasharray / stroke-dashoffset Drawing", bg: "Чертане на SVG линии с stroke-dashoffset",
    defBg: "Чист CSS/JS трик, при който линията на икона или диаграма се изчертава плавно от началото до края при ховър или скрол без тежки плъгини.",
    defEn: "Lightweight CSS technique progressively revealing vector strokes by animating stroke-dashoffset from full pathLength down to 0.",
    tipBg: "Задай pathLength='1' върху SVG <path>, за да анимираш dashoffset просто от 1 към 0 без да мериш пиксели.",
    tipEn: "Set pathLength='1' on SVG paths for clean normalized 1 -> 0 CSS stroke-drawing reveals."
  },
  {
    id: "st-50", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "data-state='open|closed' Styling Pattern", bg: "Стилизиране по състояние (data-state)",
    defBg: "Стандартен модел при Radix/модерния UI: компонентите обявяват състоянието си чрез data-state атрибути, към които CSS връзва чисти входни/изходни анимации.",
    defEn: "Component state convention where interactive primitives expose data-state='open|closed|checked' attributes for clean, declarative CSS animations.",
    tipBg: "Държи логиката отделена от визуалните класове и улеснява тестването с Playwright.",
    tipEn: "Drive visual transitions from semantic aria-pressed/aria-selected or data-state attributes rather than fragile class juggling."
  },
  {
    id: "st-51", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "min-width: 0 Flex & Grid Overflow Guard", bg: "Защита min-width: 0 срещу преливане",
    defBg: "Най-честата скрита причина за счупен мобилен 390px дизайн: по подразбиране flex/grid децата имат min-width: auto и дълги линкове или <pre> блокове раздуват екрана.",
    defEn: "The #1 hidden fix for 390px mobile overflow: Flex and Grid items default to min-width: auto, letting long URLs or code blocks blow past container bounds.",
    tipBg: "Слагай min-width: 0 на колони с код/таблици и ползвай minmax(0, 1fr) в CSS Grid.",
    tipEn: "Always write repeat(N, minmax(0, 1fr)) instead of repeat(N, 1fr) and set min-width: 0 on flexible cards."
  },
  {
    id: "st-52", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "overscroll-behavior: contain", bg: "Заключване на скрола (overscroll-behavior)",
    defBg: "Спира дразнещото превъртане на главната страница отзад, когато потребителят стигне дъното на отворено падащо меню, чат или модал.",
    defEn: "Prevents scroll chaining so reaching the bottom of a scrollable modal, sidebar, or dropdown never accidentally scrolls the background page.",
    tipBg: "Добави overscroll-behavior: contain на всяко меню с вътрешен скрол (като езиково меню или количка).",
    tipEn: "Apply overscroll-behavior: contain to every scrollable drawer, modal, and popover menu."
  },
  {
    id: "st-53", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "scrollbar-gutter: stable", bg: "Стабилен канал на скролбара",
    defBg: "Запазва място за скролбара, така че при отваряне на модал или филтриране на списък страницата не подскача грозно с 15 пиксела наляво и надясно.",
    defEn: "Reserves layout space for the vertical scrollbar so filtering lists or opening modals never causes jarring 15px horizontal page jumps.",
    tipBg: "Идеално за интерактивни каталози, речници и филтрируеми галерии на Windows.",
    tipEn: "Consider scrollbar-gutter: stable on filter-heavy pages where content height changes dynamically."
  },
  {
    id: "st-54", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "CSS Logical Properties (margin-inline / inset)", bg: "Логически CSS свойства (RTL готовност)",
    defBg: "Използването на padding-inline, margin-block и text-align: start вместо left/right прави дизайна автоматично готов за арабски/иврит (RTL) и по-чист за четене.",
    defEn: "Using margin-inline, padding-block, and inset-inline-start instead of left/right prepares layouts cleanly for RTL languages and cleaner spacing math.",
    tipBg: "Ползвай margin-inline: auto за центриране на контейнери и padding-block за вертикален ритъм.",
    tipEn: "Prefer margin-inline and padding-inline in global layout tokens for crisp symmetrical spacing."
  },
  {
    id: "st-55", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "HTML inert Attribute", bg: "HTML атрибут inert",
    defBg: "Нативен атрибут, който с едно свойство прави фоновата страница некликаема и скрита за Tab/екранни четци, докато отгоре има отворен модал или мобилно меню.",
    defEn: "Native HTML attribute disabling clicks, text selection, Tab focus, and screen-reader access on background DOM while a drawer or modal is open.",
    tipBg: "Поставяй inert върху <main> при отворен мобилен drawer за перфектна достъпност.",
    tipEn: "Toggle inert on background content whenever opening custom drawers or full-screen overlays."
  },
  {
    id: "st-56", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "Fluid Modular Scale via clamp()", bg: "Плавен модулен мащаб с clamp()",
    defBg: "Свързва размера на шрифтовете и вертикалните отстояния в плавна формула clamp(min, preferred, max), така че сайтът изглежда хармонично на всяка ширина без десетки @media правила.",
    defEn: "Maps typography and section rhythm through clamp(min, vw, max) formulas so proportions scale effortlessly from 320px to 1440px+ without breakpoint cliffs.",
    tipBg: "Винаги комбинирай rem + vw в средната стойност (напр. clamp(2rem, 1.2rem + 3vw, 4.5rem)), за да работи браузърният Zoom (WCAG).",
    tipEn: "Include a rem component inside clamp() middle values so users who zoom to 200% still see scaled text (WCAG 1.4.4)."
  },

  /* ===================== BIG-TECH DESIGN SYSTEMS & REDDIT CRAFT RULES (22) ===================== */
  {
    id: "st-57", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Apple HIG: Clarity, Deference, Depth", bg: "Apple HIG: Яснота, Уважение към съдържанието, Дълбочина",
    defBg: "Трите стълба на Apple дизайна: четим текст на всякакъв размер (Clarity), интерфейсът отстъпва пред съдържанието (Deference), а слоевете и движението показват йерархията (Depth).",
    defEn: "Apple Human Interface Guidelines core triad: legible precision (Clarity), quiet chrome letting content lead (Deference), and translucent layers/motion signaling hierarchy (Depth).",
    tipBg: "Намалявай визуалния шум на навигацията и панелите, докато съдържанието изпъкне от само себе си.",
    tipEn: "Apply Apple HIG deference: make toolbars translucent and quiet so user content always commands primary focus."
  },
  {
    id: "st-58", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Google Material 3 & Tonal Elevation", bg: "Google Material 3 и тонална дълбочина",
    defBg: "Отворената дизайн система на Google, която въвежда динамични хармонични цветови роли (Surface, Surface Container, On-Surface) и ясни състояния (state layers) за достъпни приложения.",
    defEn: "Google's open design system organizing UI into semantic tonal surface tiers (Surface -> Surface Container -> Primary) and predictable interactive state layers.",
    tipBg: "Ползвай семантични роли (surface / on-surface / accent) вместо имена на цветове като --blue-500 в компонентите.",
    tipEn: "Follow Material 3 semantic pairing (every surface token has a guaranteed high-contrast on-surface ink pair)."
  },
  {
    id: "st-59", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "Multi-Layered Tinted Shadows (Stripe Craft)", bg: "Многослойни тонирани сенки (Stripe стандарт)",
    defBg: "Вместо една мътна черна сянка, комбинираш 1px фин кант + тясна контактна сянка + широка мека сянка, оцветена в тона на фона — дава усещане за истинска физическа височина.",
    defEn: "Stacking a crisp 1px ring, a tight contact shadow, and a wide ambient shadow tinted to the canvas hue instead of muddy neutral black.",
    tipBg: "Рецепта: 0 0 0 1px rgba(...,0.06), 0 1px 2px rgba(...,0.04), 0 18px 40px -28px rgba(brandDark, 0.28).",
    tipEn: "Prompt AI: 'Use 3-layer tinted ambient shadows paired with 1px hairline rings instead of heavy black drop-shadows.'"
  },
  {
    id: "st-60", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Calm High-Density Craft (Linear Standard)", bg: "Спокойна висока плътност (Linear стандарт)",
    defBg: "Дизайн философия за софтуер и табла: стегната 4px мрежа, без конкуриращи се крещящи баджове, мигновена скорост (< 50ms реакция) и клавиатурни преки пътища за всичко.",
    defEn: "Software UI philosophy combining tight 4px rhythm, whisper-quiet borders, restrained single-accent focus, sub-50ms responsiveness, and keyboard-first shortcuts.",
    tipBg: "Премахни декоративните кутии, докато остане само полезната информация с перфектно подравняване.",
    tipEn: "Adopt Linear restraint on dashboards: silence decorative badges and highlight only actionable state changes."
  },
  {
    id: "st-61", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Actionable Interface Copy (Shopify Polaris)", bg: "Действен микро-копирайтинг (Polaris стандарт)",
    defBg: "Бутоните и грешките никога не казват 'ОК', 'Изпрати' или 'Грешка 500' — те назовават точното действие ('Запази продукта', 'Провери имейл адреса') и следващата стъпка.",
    defEn: "UX writing standard where every button uses a specific verb+noun ('Publish Changes', not 'OK') and every error explains what happened plus how to fix it.",
    tipBg: "Провери всеки бутон в сайта: ако потребителят прочете само текста му, ще знае ли какво ще стане?",
    tipEn: "Replace every vague 'Submit', 'Learn More', and 'Click Here' label with concrete outcome-driven verbs."
  },
  {
    id: "st-62", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "C.R.A.P. Visual Design Principles", bg: "Принципите C.R.A.P. (Контраст, Повторение, Подравняване, Близост)",
    defBg: "Класическата четворка, която най-опитните дизайнери в Reddit сочат като лекарство за аматьорски страници: смел контраст, повтаряеми стилове, строга ос и логично групиране.",
    defEn: "Foundational visual framework (Contrast, Repetition, Alignment, Proximity) universally cited by senior designers to fix amateur layouts immediately.",
    tipBg: "Ако два елемента не са еднакви, направи ги очевидно различни; ако са свързани, доближи ги.",
    tipEn: "Audit every section with C.R.A.P.: sharpen size contrast, lock shared left edges, and group related labels tightly."
  },
  {
    id: "st-63", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "Strict 4px / 8px Spacing Scale", bg: "Строга 4px / 8px скала на отстоянията",
    defBg: "Най-честата грешка в уеб форумите: случайни стойности като margin: 13px и padding: 27px. Придържането към 4, 8, 12, 16, 24, 32, 48, 64px мигновено придава студиен ритъм.",
    defEn: "Locking every margin, padding, and gap strictly to multiples of 4px/8px (4, 8, 12, 16, 24, 32, 48, 64px) — the fastest cure for messy amateur layouts.",
    tipBg: "Никога не измисляй произволни пиксели; избирай само от дефинираната скала.",
    tipEn: "Prompt AI: 'Enforce a strict 4px/8px spacing rhythm across all paddings, gaps, and section margins.'"
  },
  {
    id: "st-64", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "3-Second Value Clarity Test", bg: "Тест за яснота за 3 секунди",
    defBg: "Потребителите сканират, не четат романи. Още в първия екран без скрол трябва да е кристално ясно: какво е това, за кого е и какво да кликнат.",
    defEn: "Users scan in 3 seconds before bouncing: above the fold must answer bluntly what you offer, who it helps, and the single next step.",
    tipBg: "Изхвърли поетичните загадъчни слогани; яснотата винаги бие остроумието при конверсия.",
    tipEn: "Write blunt, concrete hero headlines that explain the product's outcome in under 10 words."
  },
  {
    id: "st-65", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Extreme Content Edge-Case Testing", bg: "Стрес-тест с крайни съдържания",
    defBg: "Продукционните дизайнери винаги тестват с 45-знаково име, 1 карта вместо 4, 100 елемента, дълъг немски превод и счупена снимка — преди клиентът да ги открие.",
    defEn: "Stress-testing layouts with 45-character names, 1 item vs. 100 items, long German translations, and failed image loads before shipping.",
    tipBg: "Добави text-overflow: ellipsis / overflow-wrap: anywhere на потребителски имена и URL-и.",
    tipEn: "Prompt AI: 'Harden every card and navbar against long strings, single-item grids, and missing images.'"
  },
  {
    id: "st-66", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "Optical vs. Mathematical Alignment", bg: "Оптично срещу математическо подравняване",
    defBg: "Триъгълната икона Play вътре в кръг изглежда изместена наляво, ако е центрирана математически. Оптичното изместване с +1-2px я прави визуално перфектна.",
    defEn: "Adjusting asymmetrical shapes (like Play triangles, arrows, or rounded display letters) by 1-2px so they look visually centered rather than mathematically off-balance.",
    tipBg: "Винаги проверявай иконите в кръгли бутони и големите заглавия на око, не само по координати.",
    tipEn: "Optically balance play icons, chevrons, and oversized display type edges so margins feel razor-even."
  },
  {
    id: "st-67", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "Tabular Numerals (tabular-nums)", bg: "Таблични цифри (tabular-nums)",
    defBg: "Дава на всяка цифра от 0 до 9 еднаква ширина, така че живи броячи, ценови таблици и таймери никога не трептят наляво-надясно при промяна на стойностите.",
    defEn: "Sets uniform character width for digits 0-9 via font-variant-numeric: tabular-nums so prices, KPIs, and live counters align vertically without jitter.",
    tipBg: "Задължително за цени, проценти, часовници и аналитични таблици.",
    tipEn: "Apply font-variant-numeric: tabular-nums to every KPI, price tag, timer, and data table column."
  },
  {
    id: "st-68", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Never Color-Only Status Signals", bg: "Никога само цвят за статус (Далтонизъм)",
    defBg: "Около 8% от мъжете имат форма на цветна слепота. Всеки статус (Успех, Предупреждение, Грешка) трябва да носи и текст/икона, не само зелена или червена точка.",
    defEn: "WCAG requirement ensuring error, warning, and success states always pair color with clear text labels or distinct icons for color-blind accessibility.",
    tipBg: "Пиши ясно 'PASS', 'WARN', 'FAIL' или добавяй икона до цветния статус.",
    tipEn: "Pair every semantic status badge with an explicit text label or icon—never rely on red/green alone."
  },
  {
    id: "st-69", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Sub-Pixel Hairline Cell Grids (gap: 1px)", bg: "Прецизни 1px решетки (Hairline Cells)",
    defBg: "Слагаш background: var(--hair) на родителския CSS Grid с gap: 1px, а вътрешните карти имат бял/тъмен фон — получаваш кристални 1px разделители без двойни дебели линии.",
    defEn: "Creating razor-sharp architectural tables and bento grids using a 1px grid gap over a subtle hairline parent background with zero double-border artifacts.",
    tipBg: "Идеално за FAQ блокове, партньорски лога, KPI ленти и списъци с документации.",
    tipEn: "Use the gap: 1px hairline container technique for crisp FAQ grids, KPI strips, and comparison blocks."
  },
  {
    id: "st-70", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Content-First Design (Ban Lorem Ipsum)", bg: "Дизайн с реален текст (Без Lorem Ipsum)",
    defBg: "Макет с измислен латински текст винаги се чупи, щом клиентът даде истинските си заглавия. Реалното съдържание диктува точната ширина, брой колони и йерархия.",
    defEn: "Designing layouts around real headlines, real metrics, and real copy from day one—Lorem Ipsum hides line-wrap disasters until launch day.",
    tipBg: "Преди да отвориш дизайн софтуер или AI, напиши истинските H1, H2 и 3-те основни ползи.",
    tipEn: "Supply real product copy, authentic contacts, and exact feature lists in your very first AI prompt."
  },
  {
    id: "st-71", cat: "web", catLabelBg: "Уеб и анимация", catLabelEn: "Web & Motion",
    en: "Zero will-change Hoarding", bg: "Забрана за масов will-change",
    defBg: "Поставянето на will-change: transform навсякъде препълва видеопаметта (VRAM) и прави сайта по-бавен и размазан. Използвай го пестеливо само върху 1-2 активно анимирани слоя.",
    defEn: "Applying will-change: transform broadly exhausts GPU memory and blurs text; reserve it strictly for 1-2 continuously animated layers like a scroll progress bar.",
    tipBg: "Ако браузърът вече анимира transform/opacity гладко, не ти трябва will-change.",
    tipEn: "Never apply will-change: transform globally on cards or sections; reserve strictly for active pinned/scroll bars."
  },
  {
    id: "st-72", cat: "graphic", catLabelBg: "Графичен дизайн", catLabelEn: "Graphic Design",
    en: "Squint / Blur Hierarchy Test", bg: "Тест със присвити очи (Squint Test)",
    defBg: "Присвий очи (или размажи екрана на 6px): трябва веднага да различиш 1 главно заглавие, 1 основен бутон и ясно разделение на секциите. Ако всичко е еднаква каша, йерархията е слаба.",
    defEn: "Squinting at a layout (or applying a quick blur) immediately reveals whether the primary headline, focal visual, and main CTA stand out cleanly.",
    tipBg: "Най-бързият 5-секунден тест за йерархия, използван от арт директорите преди всяко предаване.",
    tipEn: "Run a quick hierarchy check: if 3 elements fight equally for attention above the fold, demote 2 of them."
  },
  {
    id: "st-73", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Mobile-First min-width Authoring", bg: "Писане Mobile-First (min-width)",
    defBg: "Започваш стиловете от 390px телефон като основа и добавяш колони нагоре с @media (min-width: 768px) и 1024px — така мобилната версия никога не е смачкан компромис.",
    defEn: "Authoring base styles for compact 390px screens first and layering multi-column layouts upward with min-width breakpoints.",
    tipBg: "Резултатът е по-малко CSS, по-бързо мобилно зареждане и нулево хоризонтално преливане.",
    tipEn: "Always verify mobile 390px readability and tap comfort alongside desktop, not as an afterthought."
  },
  {
    id: "st-74", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Command Palette (Cmd/Ctrl + K)", bg: "Командна палитра (Cmd + K)",
    defBg: "Моментално клавиатурно търсене и навигация за напреднали потребители в SaaS, документация и големи каталози — отличителен белег на висококачествен уеб софтуер.",
    defEn: "Instant keyboard-triggered global search and action menu (Cmd/Ctrl+K) allowing power users to jump across pages, commands, or docs in milliseconds.",
    tipBg: "Показвай ненатрапчив бутон с подсказка ⌘K в хедъра, за да го открият и потребителите с мишка.",
    tipEn: "Add a Cmd/Ctrl+K quick-jump palette for documentation sites, dashboards, and large glossaries."
  },
  {
    id: "st-75", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Micro-Copy Error Recovery", bg: "Полезни съобщения за грешка",
    defBg: "Доброто съобщение казва три неща за 1 ред: какво се обърка, защо (на човешки език) и какво точно да въведе потребителят, за да продължи веднага.",
    defEn: "Human-readable validation explaining what went wrong and exactly how to fix it (e.g. 'Enter an email like name@studio.com') instead of cryptic error codes.",
    tipBg: "Избягвай обвинителен тон ('Невалиден вход!') — насочвай спокойно и конкретно.",
    tipEn: "Write constructive inline validation copy tied to inputs via aria-describedby."
  },
  {
    id: "st-76", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Restraint Over Decoration (Ego Trap)", bg: "Сдържаност пред излишна декорация",
    defBg: "Най-ценният урок от топ дизайнерите: добрите сайтове не показват всички трикове, които знаеш — те премахват всичко, което пречи на посетителя да разбере и действа.",
    defEn: "Senior craft principle: eliminate every decorative flourish that steals attention from comprehension, speed, and the user's goal.",
    tipBg: "Един запомнящ се интерактивен момент побеждава 15 разсейващи анимации на всяка страница.",
    tipEn: "Commit to ONE signature interactive moment per page and keep every surrounding surface calm."
  },
  {
    id: "st-77", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Design-First Component Thinking", bg: "Компонентно мислене преди изграждане",
    defBg: "Вместо да сглобяваш цялата страница на сляпо наведнъж, първо заключваш токените, бутоните, картите и навигацията, после сглобяваш секциите като Лего.",
    defEn: "Locking color tokens, typography scale, buttons, and reusable card anatomy before assembling full pages—preventing sprawling inconsistent CSS.",
    tipBg: "Първият ти промпт към AI винаги трябва да заключи tokens.css / DESIGN.md преди HTML секциите.",
    tipEn: "Build tokens and core primitives in Step 1 before generating page sections so styling never drifts."
  },
  {
    id: "st-78", cat: "uiux", catLabelBg: "UI / UX", catLabelEn: "UI / UX",
    en: "Living Component Style Guide", bg: "Жив наръчник на компонентите",
    defBg: "Централна референция на всички реални състояния на бутони, форми, значки и цветове в проекта, така че всяка нова страница изглежда като част от един и същи продукт.",
    defEn: "A shared reference documenting every button state, card elevation, token, and spacing tier so future pages stay 100% visually unified.",
    tipBg: "Дръж DESIGN.md актуален при всяка промяна на палитрата или шрифта.",
    tipEn: "Keep tokens.css and DESIGN.md synchronized as the single source of truth for every agent session."
  },

  /* ===================== FULL-STACK INFRASTRUCTURE: SUPABASE, STRIPE, CLOUDFLARE & QA (22) ===================== */
  {
    id: "st-79", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Supabase Row Level Security (RLS)", bg: "Защита по редове в Supabase (RLS)",
    defBg: "Абсолютната защитна стена в Postgres/Supabase: автоматично добавя WHERE правило към всяка заявка, така че потребител А никога не може да чете или трие данните на потребител Б.",
    defEn: "Postgres database-layer firewall automatically filtering every SELECT/INSERT/UPDATE/DELETE by authenticated user identity—mandatory on every public Supabase table.",
    tipBg: "НИКОГА не пускай публична таблица в Supabase с изключен RLS, защото публичният anon ключ е видим в браузъра.",
    tipEn: "Prompt AI: 'Enable Row Level Security on EVERY Supabase table immediately and write explicit least-privilege policies.'"
  },
  {
    id: "st-80", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "RLS (select auth.uid()) Performance Trick", bg: "Оптимизация на RLS с подзаявка",
    defBg: "Официална препоръка от Supabase: обвиването на auth.uid() в подзаявка ((select auth.uid()) = user_id) кара Postgres да го сметне веднъж вместо на всеки ред — 10x по-бързо.",
    defEn: "Wrapping auth.uid() inside (select auth.uid()) in Postgres RLS policies caches the ID once per query instead of re-evaluating per row.",
    tipBg: "Добави и B-tree индекс върху колоната user_id на всяка защитена таблица.",
    tipEn: "Use using ((select auth.uid()) = user_id) plus an index on user_id in all Supabase RLS policies."
  },
  {
    id: "st-81", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "supabase.auth.getUser() vs. getSession()", bg: "Сигурност: getUser() срещу getSession()",
    defBg: "На сървъра ВИНАГИ ползвай supabase.auth.getUser(), защото getSession() чете бисквитка, която може да бъде манипулирана, докато getUser() валидира токена с Auth сървъра.",
    defEn: "Always call supabase.auth.getUser() inside Server Components, Server Actions, and API routes—getSession() reads unverified cookie payloads.",
    tipBg: "Критично правило за сигурност в Next.js + Supabase приложения.",
    tipEn: "Audit server auth checks and replace every server-side getSession() call with supabase.auth.getUser()."
  },
  {
    id: "st-82", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "service_role Key Server-Only Rule", bg: "Сървърна изолация на service_role ключ",
    defBg: "Ключът service_role заобикаля всички RLS защити в Supabase. Той може да съществува САМО в сървърни променливи (.env без NEXT_PUBLIC_) и никога в клиентския код.",
    defEn: "Admin Supabase key that bypasses all Row Level Security; must strictly stay server-only (never prefixed NEXT_PUBLIC_ or bundled in browser JS).",
    tipBg: "Ползвай го само в защитени сървърни webhooks (напр. след потвърдено плащане от Stripe).",
    tipEn: "Never expose SUPABASE_SERVICE_ROLE_KEY to the browser; restrict usage strictly to verified server webhooks."
  },
  {
    id: "st-83", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Stripe Checkout & Billing Portal", bg: "Stripe Checkout и клиентски портал",
    defBg: "Готови хоствани страници от Stripe за карти, Apple Pay, Google Pay, фактури и отказ от абонамент — спестяват месеци PCI съответствие и вдигат доверието при плащане.",
    defEn: "Stripe-hosted PCI-compliant checkout and self-serve subscription management portal supporting cards, Apple Pay, VAT invoices, and instant cancellations.",
    tipBg: "Никога не събирай номера на банкови карти в собствени HTML полета — ползвай Stripe Checkout или Elements.",
    tipEn: "Use Stripe Checkout + Billing Portal so you never touch raw card numbers or build manual subscription cancel flows."
  },
  {
    id: "st-84", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Stripe Webhook Signature Verification", bg: "Проверка на криптографски Stripe подпис",
    defBg: "Проверява хедъра stripe-signature чрез stripe.webhooks.constructEvent() върху суровото тяло на заявката, за да си 100% сигурен, че уведомлението за плащане идва от Stripe.",
    defEn: "Cryptographically verifying incoming payment webhooks via stripe.webhooks.constructEvent(rawBody, sig, secret) so attackers cannot spoof paid subscriptions.",
    tipBg: "Без тази проверка всеки може да изпрати фалшива POST заявка и да си активира Pro план безплатно.",
    tipEn: "Never trust client redirect success URLs to unlock paid features; unlock access strictly via verified webhooks."
  },
  {
    id: "st-85", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Webhook Idempotency (Duplicate Guard)", bg: "Идемпотентност на Webhooks",
    defBg: "Stripe може да изпрати едно и също събитие два пъти. Записването на event.id в таблица с UNIQUE ключ гарантира, че няма да изпратиш два имейла или да дадеш двойни кредити.",
    defEn: "Storing processed event.id keys in a unique database column so retried Stripe/payment webhooks safely return 200 OK without double-charging or double-granting.",
    tipBg: "Едно от най-важните правила при преминаване от демо проект към истински SaaS.",
    tipEn: "Prompt AI: 'Create a webhook_events table with unique event_id to make Stripe webhook handlers 100% idempotent.'"
  },
  {
    id: "st-86", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Resend & React Email Delivery", bg: "Транзакционни имейли (Resend / React Email)",
    defBg: "Модерен API за изпращане на потвърждения, фактури и запитвания от контактни форми с верифициран домейн (SPF/DKIM), за да не попадат писмата в Спам.",
    defEn: "Developer-first transactional email API paired with React Email templates and verified SPF/DKIM domain records so contact leads and receipts land in Primary Inbox.",
    tipBg: "Винаги верифицирай собствения домейн в DNS преди пускане на контактната форма на живо.",
    tipEn: "Wire contact forms and signup emails through Resend with verified domain SPF/DKIM/DMARC records."
  },
  {
    id: "st-87", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Vercel Preview URLs & Instant Rollback", bg: "Preview линкове и мигновено връщане (Rollback)",
    defBg: "Всеки Git branch или Pull Request получава уникален жив URL за преглед от клиента, а при проблем в продукция връщаш предишната работеща версия за 1 секунда.",
    defEn: "Automatic live preview URLs generated per Git branch for client review plus 1-click instant rollback to any previous healthy deployment.",
    tipBg: "Никога не тествай рискови промени директно върху живия клиентски домейн — ползвай Preview URL.",
    tipEn: "Review major layout or prompt changes on a preview branch URL before merging to main."
  },
  {
    id: "st-88", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Cloudflare Pages, Workers & Global Edge", bg: "Cloudflare Pages, Workers и Edge мрежа",
    defBg: "Безплатен неограничен трафик за статични сайтове и светкавични сървърлес функции (Workers) в 300+ града по света с вградена DDoS защита и DNS.",
    defEn: "Global edge hosting offering unlimited static bandwidth, sub-50ms Workers serverless functions, integrated DDoS protection, and fast DNS management.",
    tipBg: "Добави _headers файл в корена на проекта за A+ Security Headers директно на Cloudflare Pages.",
    tipEn: "Deploy static and Jamstack sites to Cloudflare Pages with a _headers file for A+ security and edge caching."
  },
  {
    id: "st-89", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Environment Variables (NEXT_PUBLIC_ Trap)", bg: "Променливи на средата и NEXT_PUBLIC_ риск",
    defBg: "Всяка променлива с префикс NEXT_PUBLIC_ или VITE_ се вгражда директно в браузърния код и е публична за целия свят. Тайните API ключове НИКОГА не носят този префикс.",
    defEn: "Any env var prefixed NEXT_PUBLIC_ or VITE_ is bundled directly into public browser JS; private API keys (Stripe secret, OpenAI, DB) must stay server-only.",
    tipBg: "Задължително добави .env и .env.local в .gitignore още при създаването на папката.",
    tipEn: "Audit .env usage so private secrets never carry NEXT_PUBLIC_ or VITE_ prefixes and never enter Git."
  },
  {
    id: "st-90", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Database Indexing & N+1 Query Trap", bg: "Индекси в базата и N+1 капан",
    defBg: "Липсата на индекс върху колони за филтриране и правенето на 50 отделни заявки в цикъл (N+1) правят сайта муден при растеж. Един JOIN и правилен индекс го ускоряват 100x.",
    defEn: "Adding database indexes on frequently queried foreign keys (user_id, slug) and batching queries with JOINs instead of firing 50 sequential queries in a loop.",
    tipBg: "Индексирай колоните в WHERE и ORDER BY клаузите на всички активни таблици.",
    tipEn: "Ask AI to generate SQL indexes for foreign keys and slugs alongside every new database table schema."
  },
  {
    id: "st-91", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "API Rate Limiting & Abuse Defense", bg: "Лимитиране на заявки (Rate Limiting)",
    defBg: "Ограничава броя заявки от един IP адрес (напр. 5 изпращания на форма за 10 мин), за да не могат спам ботове да изчерпят имейл или AI API квотата ти за една нощ.",
    defEn: "Capping requests per IP/user window on contact forms, auth routes, and AI endpoints so bots cannot drain your email or LLM billing overnight.",
    tipBg: "Критично за всеки сайт с AI чат, генератор или публична контактна форма.",
    tipEn: "Protect every public form and AI endpoint with IP rate limiting (e.g. Upstash Redis or Cloudflare WAF)."
  },
  {
    id: "st-92", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Playwright E2E & Visual Regression", bg: "Playwright тестове и визуална регресия",
    defBg: "Автоматизиран реален браузър, който тества кликове, форми и сравнява скрийншоти (toHaveScreenshot) при всяка промяна, за да не чупиш без да искаш мобилния изглед.",
    defEn: "Real headless browser automation verifying user flows and comparing pixel screenshots across updates so CSS tweaks never break other pages silently.",
    tipBg: "Пускай визуалните скрийншот тестове в еднаква Linux CI среда, за да не дават фалшиви разлики в шрифтовете.",
    tipEn: "Run Playwright E2E smoke checks on critical signup, checkout, and navigation routes in CI."
  },
  {
    id: "st-93", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "CI/CD Quality Gate (GitHub Actions)", bg: "Автоматична проверка при push (CI/CD)",
    defBg: "Автоматичен скрипт в GitHub Actions, който при всеки push проверява синтаксис, TypeScript типове, линт и успешен build, преди промяната да стигне до живия сайт.",
    defEn: "Automated GitHub Actions pipeline running lint, typecheck, syntax checks, and production builds on every pull request before merging live.",
    tipBg: "Хваща счупени импорти и грешки секунди след промяната, преди клиентът да ги види.",
    tipEn: "Add a lightweight GitHub Actions workflow running typecheck and build on every PR to main."
  },
  {
    id: "st-94", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Lighthouse CI Performance Budgets", bg: "Бюджет за скорост (Lighthouse CI)",
    defBg: "Автоматичен лимит (напр. Performance >= 90, Accessibility >= 95, JS < 150 KB), който алармира веднага, ако нова библиотека или огромна снимка забави сайта.",
    defEn: "Automated thresholds enforcing minimum Performance, Accessibility, SEO scores and max JS/image weight on every deploy so speed never rots over time.",
    tipBg: "Следи реалното мобилно тегло — дръж общия JS под 150 KB за маркетингови сайтове.",
    tipEn: "Set strict asset weight budgets (LCP image < 150 KB, critical CSS lean, total JS minimal) before launch."
  },
  {
    id: "st-95", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Error Tracking & Source Maps (Sentry)", bg: "Проследяване на живи грешки (Sentry)",
    defBg: "Улавя тихи JavaScript и сървърни крашове при реални посетители на телефона им и ти праща точния ред и браузър версия, вместо да чакаш клиентът да се обади.",
    defEn: "Real-time crash monitoring capturing browser and server exceptions with readable stack traces via uploaded source maps before users complain.",
    tipBg: "Изпращай source maps само към Sentry по време на build, не ги оставяй публични в браузъра.",
    tipEn: "Connect lightweight error monitoring on interactive web apps so production bugs surface within seconds."
  },
  {
    id: "st-96", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Real User Monitoring (RUM) vs. Lab Tests", bg: "Реални потребители (RUM) срещу лабораторни тестове",
    defBg: "Lighthouse е симулиран лабораторен тест на твоя компютър; RUM (CrUX / Vercel Speed Insights) мери реалните LCP, INP и CLS на истинските посетители на 4G телефони.",
    defEn: "Lab tools like Lighthouse simulate one device; RUM (Chrome UX Report / Speed Insights) measures real-world 75th-percentile Core Web Vitals that Google ranks on.",
    tipBg: "Гледай Google Search Console -> Core Web Vitals за истинската оценка от реални потребители.",
    tipEn: "Track real 75th-percentile field metrics (CrUX / Search Console) alongside synthetic Lighthouse checks."
  },
  {
    id: "st-97", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Custom Domain DNS & Email Auth (SPF/DKIM/DMARC)", bg: "DNS записи и имейл защита (SPF/DKIM/DMARC)",
    defBg: "A/ALIAS и CNAME свързват домейна със сайта (Vercel/Cloudflare), а TXT записите SPF, DKIM и DMARC доказват, че имейлите от домейна са истински и не са спам.",
    defEn: "A/ALIAS/CNAME records route your domain to hosting, while SPF, DKIM, and DMARC TXT records authenticate business emails and stop spoofing.",
    tipBg: "Намали TTL на 300s ден преди миграция на домейн за светкавично превключване без престой.",
    tipEn: "Verify apex -> www (or www -> apex) 301 canonical redirect, valid TLS, and SPF/DKIM before handover."
  },
  {
    id: "st-98", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Zero-Downtime Atomic Deployments", bg: "Атомарни деплои без прекъсване",
    defBg: "Модерните хостинги (Vercel, Cloudflare, Netlify) изграждат новата версия изолирано и превключват трафика мигновено едва след 100% успешен build — нула секунди offline.",
    defEn: "Immutable build deployments where traffic switches atomically only after a full green build succeeds, guaranteeing zero broken half-uploaded states.",
    tipBg: "Забрави ръчното качване на файлове през FTP — винаги деплойвай през Git.",
    tipEn: "Connect every client project to Git-triggered atomic deployments instead of fragile manual FTP uploads."
  },
  {
    id: "st-99", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Uptime Monitoring & Healthcheck Endpoint", bg: "Мониторинг за наличност (/api/health)",
    defBg: "Малък маршрут /api/health, проверяван на всеки 5 минути (BetterStack / UptimeRobot), който ти праща известие на телефона, ако сайтът или SSL сертификатът падне.",
    defEn: "Lightweight /api/health endpoint polled every few minutes by external monitors to alert you immediately on downtime or expiring SSL certificates.",
    tipBg: "Отнема 2 минути настройка и кара клиентите да виждат в теб истински професионалист.",
    tipEn: "Set up free uptime and SSL-expiry monitoring on every live client site immediately after launch."
  },
  {
    id: "st-100", cat: "aiworkflow", catLabelBg: "AI Без код", catLabelEn: "Production & AI",
    en: "Feature Flags & Safe Rollout", bg: "Флагове за функционалности (Feature Flags)",
    defBg: "Позволява да пуснеш нова функция в кода изключена (или видима само за екипа) и да я включиш за всички без нов деплой — или да я спреш за 1 секунда при проблем.",
    defEn: "Configuration switches allowing new features or redesign bands to ship safely behind toggles, enabling instant enable/disable without redeploying.",
    tipBg: "Полезно за нови платежни секции, банери за дарения (като config.js) и A/B тестове.",
    tipEn: "Drive optional banners, donation links, and experimental sections via a clean config object rather than commenting out HTML."
  }
];
