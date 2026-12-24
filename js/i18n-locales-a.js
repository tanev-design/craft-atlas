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
