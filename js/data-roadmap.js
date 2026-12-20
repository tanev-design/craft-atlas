/* ==========================================================================
   CRAFT ATLAS — 6-PHASE, 12-WEEK ZERO-TO-SENIOR ROADMAP (BG / EN)
   Real free authoritative resources. No paywalls. Actionable deliverables.
   ========================================================================== */

window.CRAFT_ROADMAP = [
  {
    id: "phase-1",
    num: "01",
    weeksBg: "Седмици 1 до 2",
    weeksEn: "Weeks 1 to 2",
    titleBg: "Основи на визуалния занаят и графичния дизайн",
    titleEn: "Visual Craft & Graphic Design Foundations",
    summaryBg: "Преди да отвориш сложни инструменти или да гониш трендове, овладей петте вечни стълба: типография, йерархия, мрежа (grid), цвят и негативно пространство. Тези правила са еднакви за плакат, лого, мобилно приложение и уебсайт.",
    summaryEn: "Before chasing software tricks or visual trends, master the five permanent pillars: typography, hierarchy, grid systems, color, and negative space. They govern posters, brand identities, mobile apps, and websites alike.",
    tasks: [
      {
        id: "t-1-1",
        bg: "Изучи анатомията на шрифта, разликата между кърнинг, тракинг и междуредие (leading), и как се комбинират максимум 2 шрифта с поддръжка на българска кирилица.",
        en: "Master type anatomy, kerning vs. tracking vs. leading, and pairing at most 2 typefaces with proper Cyrillic support."
      },
      {
        id: "t-1-2",
        bg: "Упражнение: Вземи 3 любими сайта (Awwwards / Pentagram) и ги пречертай само с черни, сиви и бели правоъгълници, за да видиш чистата им мрежа и йерархия без цветове.",
        en: "Exercise: Recreate 3 award-winning layouts using only monochrome grayscale blocks to study their grid, rhythm, and hierarchy."
      },
      {
        id: "t-1-3",
        bg: "Научи разликата между вектор и растер, RGB срещу CMYK/Pantone, 300 PPI и как се подготвя предпечатен PDF с 3 mm bleed и безопасна зона.",
        en: "Learn vector vs. raster, RGB vs. CMYK/Pantone, 300 PPI sizing, and exporting print-ready PDFs with 3 mm bleed and safe margins."
      },
      {
        id: "t-1-4",
        bg: "Практически проект: Направи мини бранд гайд на 1 страница за измислена локална пекарна или архитектурно студио (лого, 5 цвята, типографска скала, визитка с bleed).",
        en: "Deliverable: Create a 1-page mini brand guideline for a fictional local studio (logo, 5-role palette, type scale, print-ready card with bleed)."
      }
    ],
    resources: [
      { label: "Butterick's Practical Typography (Free Book)", url: "https://practicaltypography.com/" },
      { label: "Google Fonts Knowledge (Typography)", url: "https://fonts.google.com/knowledge" },
      { label: "Inkscape (Free Vector Editor)", url: "https://inkscape.org/" }
    ]
  },
  {
    id: "phase-2",
    num: "02",
    weeksBg: "Седмици 3 до 4",
    weeksEn: "Weeks 3 to 4",
    titleBg: "UI дизайн, Auto Layout, компоненти и дизайн системи",
    titleEn: "UI Craft, Auto Layout, Components & Design Systems",
    summaryBg: "Премини от статични красиви картинки към системно проектиране на интерфейси. Научи как работят 8px пространствената система, дизайн токените, състоянията на компонентите и WCAG контраста.",
    summaryEn: "Shift from static pictures to systematic interface engineering. Master the 8px spatial grid, design tokens, interactive component states, and WCAG contrast verification.",
    tasks: [
      {
        id: "t-2-1",
        bg: "Овладей Figma Auto Layout, Constraints, Variants и Variables (Primitive -> Semantic токени за цветове и отстъпи).",
        en: "Master Figma Auto Layout, Constraints, Component Variants, and Variables (Primitive -> Semantic color and spacing tokens)."
      },
      {
        id: "t-2-2",
        bg: "Изгради мини UI Kit от 12 компонента: бутони, инпути, селекти, навигация, карти, таблица, алерти, всеки с 5 състояния (Default, Hover, Focus, Disabled, Error).",
        en: "Build a 12-component UI Kit (buttons, inputs, nav, table, alerts), each with all 5 states (Default, Hover, Focus, Disabled, Error)."
      },
      {
        id: "t-2-3",
        bg: "Приложи правилото 60-30-10 и тествай всеки текст и контрол за минимум WCAG AA контраст (4.5:1 за текст, 3:1 за UI и едри заглавия).",
        en: "Apply the 60-30-10 color balance and verify every text and control pair meets WCAG AA contrast (4.5:1 text, 3:1 large text and UI)."
      },
      {
        id: "t-2-4",
        bg: "Практически проект: Проектирай адаптивен екран за десктоп (1440px) и мобилен телефон (390px) с 12-колонна и 4-колонна мрежа.",
        en: "Deliverable: Design one complete responsive landing page at 1440px (12 columns) and 390px (4 columns) using real copy."
      }
    ],
    resources: [
      { label: "Figma Official Learn Hub (Free)", url: "https://help.figma.com/hc/en-us/categories/360002051613" },
      { label: "Atomic Design by Brad Frost (Free Book)", url: "https://atomicdesign.bradfrost.com/" },
      { label: "W3C WCAG 2.2 Quick Reference", url: "https://www.w3.org/WAI/WCAG22/quickref/" }
    ]
  },
  {
    id: "phase-3",
    num: "03",
    weeksBg: "Седмици 5 до 6",
    weeksEn: "Weeks 5 to 6",
    titleBg: "UX психология, информационна архитектура и тестване",
    titleEn: "UX Psychology, Information Architecture & Usability Testing",
    summaryBg: "Това разделя декоратора от високоплатения продуктов дизайнер. Научи как мислят потребителите, как се проектират потоци без триене и как се доказват дизайн решенията с реални тестове.",
    summaryEn: "This separates visual decorators from high-value product designers. Learn human decision psychology, frictionless flows, heuristic audits, and real usability testing.",
    tasks: [
      {
        id: "t-3-1",
        bg: "Изучи в дълбочина законите на Фитс, Хик, Якоб, Милър, прага на Дохърти и 6-те принципа на Гещалт.",
        en: "Study Fitts's, Hick's, Jakob's, and Miller's Laws, the Doherty Threshold, and the 6 Gestalt perceptual principles."
      },
      {
        id: "t-3-2",
        bg: "Направи пълен евристичен UX одит (по 10-те правила на Нилсен) на един популярен български онлайн магазин или банков сайт и запиши 10 конкретни проблема с решения.",
        en: "Conduct a 10-heuristic UX audit of a real e-commerce site and document 10 concrete friction points with wireframe fixes."
      },
      {
        id: "t-3-3",
        bg: "Начертай User Flow и кликаем Lo-Fi прототип на процес за резервация или поръчка (включително Empty, Loading и Error екрани).",
        en: "Map a complete User Flow and clickable wireframe prototype for a checkout or booking flow including Empty, Loading, and Error states."
      },
      {
        id: "t-3-4",
        bg: "Проведи 5-минутен тест на ползваемост с 3 до 5 познати, като им дадеш реална задача без да подсказваш. Запиши къде се колебаят.",
        en: "Run a 5-minute unguided task usability test with 3 to 5 people and log every hesitation or misclick."
      }
    ],
    resources: [
      { label: "Laws of UX (Interactive Reference)", url: "https://lawsofux.com/" },
      { label: "Nielsen Norman Group Articles (Free)", url: "https://www.nngroup.com/articles/" },
      { label: "Microsoft Clarity (Free Heatmaps)", url: "https://clarity.microsoft.com/" }
    ]
  },
  {
    id: "phase-4",
    num: "04",
    weeksBg: "Седмици 7 до 8",
    weeksEn: "Weeks 7 to 8",
    titleBg: "Уеб архитектура, HTML/CSS мислене, анимации и скорост",
    titleEn: "Web Architecture, HTML/CSS Fluency, Motion & Performance",
    summaryBg: "Дори да не си програмист на пълен работен ден, разбирането на семантичния HTML, CSS Box Model, Grid/Flexbox, флуидната типография и Core Web Vitals те прави 3 пъти по-ценен дизайнер.",
    summaryEn: "Even if you specialize in design, mastering Semantic HTML, CSS Box Model, Grid/Flexbox, fluid clamp() typography, and Core Web Vitals multiplies your craft and market value.",
    tasks: [
      {
        id: "t-4-1",
        bg: "Научи семантичния HTML5 (header, nav, main, article, footer, h1-h3, aria-label, alt) и изгради 1 чиста страница на ръка.",
        en: "Learn semantic HTML5 landmarks, heading order, accessible buttons vs. links, and build one clean page from scratch."
      },
      {
        id: "t-4-2",
        bg: "Овладей CSS Box Model, Flexbox, CSS Grid, CSS Custom Properties (токени) и clamp() за флуидни шрифтове.",
        en: "Master CSS Box Model, Flexbox, CSS Grid, CSS Custom Properties, and fluid clamp() sizing."
      },
      {
        id: "t-4-3",
        bg: "Разбери GPU анимациите (transform/opacity/clip-path), easing кривите и @media (prefers-reduced-motion: reduce).",
        en: "Understand 60 fps GPU animations (transform, opacity, clip-path), easing curves, and reduced-motion fallbacks."
      },
      {
        id: "t-4-4",
        bg: "Оптимизирай снимки в WebP/AVIF, шрифтове в WOFF2 и тествай страницата си в Google PageSpeed Insights до зелени LCP, INP и CLS.",
        en: "Optimize media to WebP/AVIF, fonts to WOFF2, and tune the build in PageSpeed Insights until LCP, INP, and CLS are all green."
      }
    ],
    resources: [
      { label: "web.dev Learn HTML, CSS & Performance", url: "https://web.dev/learn" },
      { label: "MDN Web Docs (Official Standard)", url: "https://developer.mozilla.org/" },
      { label: "PageSpeed Insights (CWV Tester)", url: "https://pagespeed.web.dev/" }
    ]
  },
  {
    id: "phase-5",
    num: "05",
    weeksBg: "Седмици 9 до 10",
    weeksEn: "Weeks 9 to 10",
    titleBg: "Пълно овладяване на SEO: Техническо, On-Page и Off-Page",
    titleEn: "Complete SEO Mastery: Technical, On-Page & Off-Page",
    summaryBg: "Научи как търсачките обхождат, индексират и класират сайтове. Сайт, който изглежда страхотно, но не носи органичен трафик, е билборд в пустинята.",
    summaryEn: "Master how search engines crawl, render, index, and rank pages. A gorgeous site without organic visibility is a billboard in the desert.",
    tasks: [
      {
        id: "t-5-1",
        bg: "Проучи реално ключови думи и Search Intent (4-те типа) за избрана ниша и проектирай архитектура от 1 Pillar страница + 5 Cluster теми.",
        en: "Perform keyword and Search Intent research for a niche and plan 1 Pillar page plus 5 interlinked Cluster topics."
      },
      {
        id: "t-5-2",
        bg: "Настрой правилни Title, Meta Description, Canonical, Open Graph (1200x630px), robots.txt, sitemap.xml и hreflang (при двуезичен сайт).",
        en: "Configure unique Titles, Meta Descriptions, Canonicals, Open Graph cards, robots.txt, sitemap.xml, and hreflang."
      },
      {
        id: "t-5-3",
        bg: "Напиши и валидирай JSON-LD структурирани данни (Organization, LocalBusiness, Article, BreadcrumbList, FAQPage) през Google Rich Results Test.",
        en: "Author and validate JSON-LD schema (Organization, LocalBusiness, Article, BreadcrumbList, FAQPage) in Google Rich Results Test."
      },
      {
        id: "t-5-4",
        bg: "Свържи собствен сайт с Google Search Console, провери индексирането и направи план за 301 пренасочвания при редизайн.",
        en: "Connect a live site to Google Search Console, inspect crawl coverage, and practice building a 301 redirect map."
      }
    ],
    resources: [
      { label: "Google Search Central SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { label: "Schema.org Vocabulary Reference", url: "https://schema.org/" },
      { label: "Google Rich Results Test", url: "https://search.google.com/test/rich-results" }
    ]
  },
  {
    id: "phase-6",
    num: "06",
    weeksBg: "Седмици 11 до 12",
    weeksEn: "Weeks 11 to 12",
    titleBg: "AIO, GEO, CEO / SXO и старши клиентски процес",
    titleEn: "AIO, GEO, CEO / SXO & Senior Client Workflow",
    summaryBg: "Обедини всички умения в най-търсената компетенция днес: създаване на сайтове и съдържателни системи, които печелят едновременно в Google, в ChatGPT/Perplexity/Gemini и конвертират посетителите в реални клиенти.",
    summaryEn: "Unite every skill into the highest-leverage capability today: building websites and content engines that rank in Google, earn citations in ChatGPT/Perplexity/Gemini, and convert visitors into revenue.",
    tasks: [
      {
        id: "t-6-1",
        bg: "Преработи една експертна страница по правилата на GEO и AIO: Answer-First отговори под всеки H2, сравнителна HTML таблица, конкретни числа, цитируеми източници и авторски E-E-A-T блок.",
        en: "Upgrade one pillar page for GEO and AIO: Answer-First openings under every H2, semantic HTML comparison table, verifiable stats, and author E-E-A-T credentials."
      },
      {
        id: "t-6-2",
        bg: "Изгради Entity профил (Organization + sameAs JSON-LD), провери достъпа на OAI-SearchBot и PerplexityBot в robots.txt и създай /llms.txt.",
        en: "Anchor brand entities via Organization + sameAs schema, verify OAI-SearchBot and PerplexityBot access, and publish /llms.txt."
      },
      {
        id: "t-6-3",
        bg: "Тествай на живо: задай 10 реални клиентски въпроса в Google AI Overviews, Perplexity и ChatGPT Search за твоята ниша и анализирай кои сайтове биват цитирани и защо.",
        en: "Run a live citation audit: ask 10 commercial questions in Google, Perplexity, and ChatGPT Search and dissect why the top cited sources won."
      },
      {
        id: "t-6-4",
        bg: "Финален портфолио кейс: Публикувай 1 цялостен кейс, показващ Бриф -> UX проучване -> Визуална система -> Код/Скорост -> SEO/GEO/CRO структура. Един такъв кейс заменя 10 шаблонни картинки.",
        en: "Capstone Case Study: Publish one end-to-end case study documenting Brief -> UX Research -> Visual System -> Speed -> SEO/GEO/CRO architecture."
      }
    ],
    resources: [
      { label: "Google AI Features & Your Website", url: "https://developers.google.com/search/docs/appearance/ai-features" },
      { label: "GEO Research Paper (Princeton / Georgia Tech)", url: "https://arxiv.org/abs/2311.09735" },
      { label: "llms.txt Specification", url: "https://llmstxt.org/" }
    ]
  },
  {
    id: "phase-7",
    num: "07",
    weeksBg: "Седмици 13 до 14",
    weeksEn: "Weeks 13 to 14",
    titleBg: "Модерен AI уеб дизайнер без код: от бриф до публикуван сайт",
    titleEn: "Modern AI Web Designer (Zero-Code): From Brief to Live Client Launch",
    summaryBg: "Всичко необходимо, за да доставяте самостоятелно цели агенционни сайтове чрез AI агенти без да пишете код на ръка: спецификации, MCP инструменти, Git, Vercel/Cloudflare, DNS, форми, GDPR аналитика и професионално предаване.",
    summaryEn: "Everything required to ship complete agency-grade websites solo with AI agents without hand-coding: DESIGN.md specs, MCP workflows, Git rollbacks, Vercel/Cloudflare deployment, DNS, forms, GDPR analytics, and client handover.",
    tasks: [
      {
        id: "t-7-1",
        bg: "Напиши чист DESIGN.md и AGENTS.md за реален проект (палитра, шрифтове, радиуси, забранени шаблони) и насочвай AI стъпка по стъпка вместо с един общ промпт.",
        en: "Author a crisp DESIGN.md and AGENTS.md for a real project (palette, fonts, radii, anti-slop rules) and direct AI in clean sequential phases."
      },
      {
        id: "t-7-2",
        bg: "Овладей 4-те неща в Chrome DevTools (F12): мобилен преглед 390px, Inspect за проверка на размери, Console за копиране на грешки към AI и Network за тежки снимки.",
        en: "Master the 4 non-coder Chrome DevTools essentials: 390px Device Toolbar, Inspect for spacing/fonts, Console for pasting errors to AI, and Network for heavy assets."
      },
      {
        id: "t-7-3",
        bg: "Качи статичен сайт в GitHub чрез AI, публикувай го безплатно в Vercel или Cloudflare Pages, свържи тестов домейн (A/CNAME записи без да пипаш MX) и тествай контактна форма.",
        en: "Push a build to GitHub with AI, deploy free on Vercel or Cloudflare Pages, connect DNS (A/CNAME while preserving MX email records), and verify live form delivery."
      },
      {
        id: "t-7-4",
        bg: "Изгради собствен шаблон за клиентски бриф, контрол на обхвата (Scope Creep), GDPR страници, Microsoft Clarity + Search Console и 5-минутно Loom видео за предаване.",
        en: "Create your reusable Discovery Brief, Scope Creep policy, GDPR legal checklist, Microsoft Clarity + Search Console setup, and 5-minute client handover Loom template."
      }
    ],
    resources: [
      { label: "Vercel Free Hosting Docs", url: "https://vercel.com/docs" },
      { label: "Cloudflare Pages Docs", url: "https://developers.cloudflare.com/pages/" },
      { label: "Squoosh Image Optimizer (Google)", url: "https://squoosh.app/" }
    ]
  }
];
