/* ==========================================================================
   PLINTA — CORE ENGINE (ZERO-FOUC THEME, 14 LANGUAGES, 650 TERMS,
   30 LIVE-CUSTOMIZABLE PRODUCTION PROMPTS, HERO SHOWCASE & LAUNCH GATE)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_LANG = "craftAtlasLangV4";
  const STORAGE_THEME = "craftAtlasTheme";
  const STORAGE_MASTERED = "craftAtlasMasteredTerms";
  const STORAGE_ROADMAP = "craftAtlasRoadmapTasks";
  const STORAGE_GATE = "craftAtlasLaunchGateV1";
  const STORAGE_VARS = "craftAtlasPromptVarsV1";

  function getAllTerms() {
    const a = Array.isArray(window.CRAFT_TERMS) ? window.CRAFT_TERMS : [];
    const b = Array.isArray(window.CRAFT_AI_TERMS) ? window.CRAFT_AI_TERMS : [];
    const c = Array.isArray(window.CRAFT_EXPANDED_TERMS) ? window.CRAFT_EXPANDED_TERMS : [];
    const d = Array.isArray(window.CRAFT_DEEP_TERMS) ? window.CRAFT_DEEP_TERMS : [];
    const e = Array.isArray(window.CRAFT_2026_TERMS) ? window.CRAFT_2026_TERMS : [];
    const f = Array.isArray(window.CRAFT_STACK_TERMS) ? window.CRAFT_STACK_TERMS : [];
    const g = Array.isArray(window.CRAFT_BACKEND_TERMS) ? window.CRAFT_BACKEND_TERMS : [];
    const h = Array.isArray(window.CRAFT_DEVOPS_TERMS) ? window.CRAFT_DEVOPS_TERMS : [];
    const i = Array.isArray(window.CRAFT_AIENG_TERMS) ? window.CRAFT_AIENG_TERMS : [];
    const j = Array.isArray(window.CRAFT_ART_ARCH_TERMS) ? window.CRAFT_ART_ARCH_TERMS : [];
    return a.concat(b, c, d, e, f, g, h, i, j);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function copyTextSafe(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return true;
  }

  function getDict(lang) {
    const code = lang || currentLang;
    return (window.CRAFT_I18N && (window.CRAFT_I18N[code] || window.CRAFT_I18N.en)) || {};
  }

  function t(key, fallback) {
    const dict = getDict();
    if (dict[key] !== undefined && dict[key] !== "") return dict[key];
    const en = (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
    if (en[key] !== undefined) return en[key];
    return fallback !== undefined ? fallback : key;
  }

  window.CRAFT_T = t;
  window.CRAFT_GET_LANG = () => currentLang;

  let currentLang = localStorage.getItem(STORAGE_LANG) || "en";
  const rerenderCallbacks = [];

  /* ------------------------------------------------------------------------
     0. ZERO-BUG, ZERO-FOUC THEME ENGINE (+ BFCACHE & MULTI-TAB SYNC)
     ------------------------------------------------------------------------ */
  function readSavedTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyThemeState(mode, persist) {
    const clean = mode === "dark" ? "dark" : "light";
    const root = document.documentElement;
    root.setAttribute("data-theme", clean);
    root.style.colorScheme = clean;
    if (persist) {
      try { localStorage.setItem(STORAGE_THEME, clean); } catch (_) {}
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", clean === "dark" ? "true" : "false");
  }

  function initTheme() {
    applyThemeState(readSavedTheme(), false);

    // Sync floating header scrolled state BEFORE releasing no-theme-anim so reload NEVER flashes header chrome
    const header = document.querySelector(".site-header");
    const hasHeroAtmo = !!document.querySelector(".hero-atmosphere");
    if (header) {
      header.classList.toggle("is-scrolled", !hasHeroAtmo || (window.scrollY || 0) > 220);
    }

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyThemeState(current === "dark" ? "light" : "dark", true);
      });
    }

    // Sync immediately on browser Back/Forward cache restore (bfcache)
    window.addEventListener("pageshow", () => {
      document.documentElement.classList.add("no-theme-anim");
      applyThemeState(readSavedTheme(), false);
      const savedLang = localStorage.getItem(STORAGE_LANG) || "en";
      if (savedLang !== currentLang) applyLanguage(savedLang);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.documentElement.classList.remove("no-theme-anim");
        });
      });
    });

    // Sync across open tabs in real time
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_THEME && (e.newValue === "dark" || e.newValue === "light")) {
        applyThemeState(e.newValue, false);
      }
      if (e.key === STORAGE_LANG && e.newValue && e.newValue !== currentLang) {
        applyLanguage(e.newValue);
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. ADAPTIVE FLOATING CAPSULE HEADER, SCROLL PROGRESS & REVEALS
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.querySelector(".site-header");
    const hasHeroAtmo = !!document.querySelector(".hero-atmosphere");
    const bar = document.getElementById("scroll-progress-bar");

    let ticking = false;
    function updateScroll() {
      const y = window.scrollY || 0;
      if (header) {
        header.classList.toggle("is-scrolled", !hasHeroAtmo || y > 220);
      }
      if (bar) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();

    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------------------
     2. HERO SHOWCASE TABS, COPYABLE STARTER PILLS & STORY INTERACTIVES
     ------------------------------------------------------------------------ */
  function initInteractiveShowcases() {
    // Copyable hero & footer starter prompt pills
    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await copyTextSafe(btn.getAttribute("data-copy-text") || "");
        btn.classList.add("is-copied");
        const label = btn.querySelector("[data-copy-status]");
        const prev = label ? label.textContent : "";
        if (label) label.textContent = "Copied!";
        setTimeout(() => {
          btn.classList.remove("is-copied");
          if (label) label.textContent = prev;
        }, 1800);
      });
    });

    // Hero 4-Tab Interactive Preview Switcher
    const sTabs = document.querySelectorAll("[data-showcase-tab]");
    const sPanels = document.querySelectorAll("[data-showcase-panel]");
    if (sTabs.length && sPanels.length) {
      sTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const target = tab.dataset.showcaseTab;
          sTabs.forEach((t) => {
            const on = t === tab;
            t.classList.toggle("is-active", on);
            t.setAttribute("aria-selected", on ? "true" : "false");
          });
          sPanels.forEach((p) => {
            const on = p.dataset.showcasePanel === target;
            p.classList.toggle("is-active", on);
            p.classList.toggle("is-switched", on);
          });
        });
      });
    }

    // Story 1: Interactive Visual Self-Check Audit Toggle (Round 1 FAIL vs Round 2 PASS)
    const auditBtn = document.getElementById("story-audit-toggle");
    const auditRows = document.getElementById("story-audit-rows");
    const auditRound = document.getElementById("story-audit-round");
    const auditSummary = document.getElementById("story-audit-summary");
    if (auditBtn && auditRows) {
      let fixed = false;

      function renderAudit() {
        const dict = getDict();
        const en = (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
        const list = fixed
          ? (Array.isArray(dict.auditAfter) ? dict.auditAfter : en.auditAfter || [])
          : (Array.isArray(dict.auditBefore) ? dict.auditBefore : en.auditBefore || []);
        auditRows.innerHTML = list.map((r) => `
          <div class="audit-row">
            <div>
              <span class="audit-row-title">${escapeHtml(r.k)}</span>
              <span class="audit-row-desc">${escapeHtml(r.d)}</span>
            </div>
            <span class="status-chip ${escapeHtml(r.c)}">${escapeHtml(r.s)}</span>
          </div>
        `).join("");
        if (auditRound) auditRound.textContent = fixed ? t("storyAuditR2", "Round 2 (Fixed)") : t("storyAuditR1", "Round 1 (Raw AI Output)");
        if (auditSummary) {
          auditSummary.textContent = fixed ? t("storyAuditSum2", "0 FAIL, 0 WARN") : t("storyAuditSum1", "3 FAIL, 2 WARN");
          auditSummary.style.color = fixed ? "var(--signal-ok)" : "var(--signal-bad)";
        }
        auditBtn.textContent = fixed ? t("storyAuditBtnRaw", "Show Round 1 Issues") : t("storyAuditBtnFix", "Run Production Fix Pass ->");
      }

      auditBtn.addEventListener("click", () => {
        fixed = !fixed;
        renderAudit();
      });
      rerenderCallbacks.push(renderAudit);
      renderAudit();
    }

    // Story 2: Live Speed & Conversion Telemetry Toggle
    const perfBtn = document.getElementById("story-perf-toggle");
    if (perfBtn) {
      let optimized = true;
      const kLcp = document.getElementById("story-kpi-lcp");
      const kCls = document.getElementById("story-kpi-cls");
      const kCr = document.getElementById("story-kpi-cr");
      const bars = document.querySelectorAll("[data-perf-bar]");

      function renderPerf() {
        if (kLcp) kLcp.textContent = optimized ? "1.1 s" : "4.8 s";
        if (kCls) kCls.textContent = optimized ? "0.00" : "0.28";
        if (kCr) kCr.textContent = optimized ? "4.6%" : "1.2%";
        const heights = optimized ? [58, 66, 72, 78, 84, 98, 90] : [26, 30, 22, 28, 34, 42, 31];
        bars.forEach((bar, i) => {
          bar.style.height = `${heights[i] || 50}%`;
          bar.classList.toggle("is-peak", optimized && i === 5);
        });
        perfBtn.textContent = optimized ? t("storyPerfBtnUnopt", "Compare Unoptimized Template") : t("storyPerfBtnOpt", "Apply Production Optimization ->");
      }

      perfBtn.addEventListener("click", () => {
        optimized = !optimized;
        renderPerf();
      });
      rerenderCallbacks.push(renderPerf);
      renderPerf();
    }
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE PRODUCTION LAUNCH GATE (16 CHECKS + AUTO FIX PROMPT)
     ------------------------------------------------------------------------ */
  function initProductionGate() {
    const grid = document.getElementById("launch-gate-grid");
    if (!grid) return;

    const scoreEl = document.getElementById("gate-score-num");
    const statusEl = document.getElementById("gate-status-text");
    const copyFixBtn = document.getElementById("gate-copy-fix-btn");
    const resetBtn = document.getElementById("gate-reset-btn");

    const gates = [
      { id: "g1", trackKey: "gateTrackVisual", fix: "Add a synchronous anti-FOUC theme boot script inside <head> on every page and sync theme on pageshow and storage events." },
      { id: "g2", trackKey: "gateTrackVisual", fix: "Refactor styling onto :root 60-30-10 color tokens with concentric card radii (inner = outer - padding) and dark-safe SVGs." },
      { id: "g3", trackKey: "gateTrackVisual", fix: "Fix any horizontal overflow at 390px/320px using overflow-x: clip and enforce >= 44x44px touch targets on all mobile controls." },
      { id: "g4", trackKey: "gateTrackVisual", fix: "Verify >= 4.5:1 text contrast in both Light and Dark mode, add Skip-to-Content link, and style 2px :focus-visible rings." },
      { id: "g5", trackKey: "gateTrackSpeed", fix: "Remove loading='lazy' from the above-the-fold LCP hero image, add fetchpriority='high', and compress to WebP/AVIF under 140KB." },
      { id: "g6", trackKey: "gateTrackSpeed", fix: "Add explicit width and height attributes to every image/media element and metric-matched font fallback overrides for CLS = 0.00." },
      { id: "g7", trackKey: "gateTrackSpeed", fix: "Remove transition: all and layout animations; animate only transform/opacity under 240ms ease-out with prefers-reduced-motion fallback." },
      { id: "g8", trackKey: "gateTrackSpeed", fix: "Self-host subsetted WOFF2 fonts with font-display: block, preload only the 2-3 critical subsets, and defer non-critical JS." },
      { id: "g9", trackKey: "gateTrackGeo", fix: "Add unique 55-char <title>, 150-char meta description, canonical URL, and 1200x630 Open Graph + Twitter Card tags on every page." },
      { id: "g10", trackKey: "gateTrackGeo", fix: "Add one valid connected Schema.org JSON-LD @graph linking Organization, WebSite, Service/Product, and visible FAQPage." },
      { id: "g11", trackKey: "gateTrackGeo", fix: "Structure key H2 headings with direct 40-60 word Answer-First summaries and at least one semantic HTML comparison table for GEO." },
      { id: "g12", trackKey: "gateTrackGeo", fix: "Generate clean robots.txt allowing search/AI retrieval bots (Googlebot, OAI-SearchBot, PerplexityBot), valid sitemap.xml, and /llms.txt." },
      { id: "g13", trackKey: "gateTrackSec", fix: "Create vercel.json / Cloudflare _headers with strict Content-Security-Policy, HSTS, X-Frame-Options: DENY, and X-Content-Type-Options: nosniff." },
      { id: "g14", trackKey: "gateTrackSec", fix: "Add a theme-synced 404.html route and wire contact form validation, honeypot spam field, and working email delivery." },
      { id: "g15", trackKey: "gateTrackSec", fix: "Audit the repository to ensure zero API keys or .env secrets exist in client files or git history." },
      { id: "g16", trackKey: "gateTrackSec", fix: "Verify HTTPS redirects across apex/www, connect cookieless GDPR-friendly analytics, and submit sitemap.xml to Google Search Console." }
    ];

    let checked = new Set(JSON.parse(localStorage.getItem(STORAGE_GATE) || "[]"));

    function saveAndRender() {
      localStorage.setItem(STORAGE_GATE, JSON.stringify(Array.from(checked)));
      const dict = getDict();
      const en = (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
      const gateTitles = dict.gates || en.gates || {};
      const pct = Math.round((checked.size / gates.length) * 100);
      if (scoreEl) scoreEl.textContent = `${pct}%`;
      if (statusEl) {
        statusEl.textContent = pct === 100
          ? t("gateReadyAll", "16/16 Ready to Ship!")
          : t("gateRemainingTpl", "{done}/{total} Passed — {left} left")
              .replace("{done}", checked.size)
              .replace("{total}", gates.length)
              .replace("{left}", gates.length - checked.size);
      }
      grid.innerHTML = gates.map((g) => {
        const isOn = checked.has(g.id);
        const title = gateTitles[g.id] || (en.gates && en.gates[g.id]) || g.id;
        return `
          <label class="gate-item${isOn ? " is-checked" : ""}">
            <input type="checkbox" data-gate-id="${g.id}" ${isOn ? "checked" : ""}>
            <span>
              <span class="gate-item-title">${escapeHtml(title)}</span>
              <span class="gate-item-tag">${escapeHtml(t(g.trackKey))}</span>
            </span>
          </label>`;
      }).join("");
    }

    grid.addEventListener("change", (e) => {
      const box = e.target.closest("input[data-gate-id]");
      if (!box) return;
      if (box.checked) checked.add(box.dataset.gateId);
      else checked.delete(box.dataset.gateId);
      saveAndRender();
    });

    if (copyFixBtn) {
      copyFixBtn.addEventListener("click", async () => {
        const missing = gates.filter((g) => !checked.has(g.id));
        const text = missing.length
          ? "Fix the following unchecked Production Launch Gate items on my website in exact numbered steps without breaking existing visual design:\n\n" +
            missing.map((m, idx) => `Step ${idx + 1} (${m.trackKey.replace("gateTrack", "")}): ${m.fix}`).join("\n") +
            "\n\nAfter applying all fixes, verify clean JS/HTML syntax and summarize every changed file."
          : "All 16 Production Launch Gate items are checked! Run a final 390px mobile and Lighthouse Mobile verification pass before live deployment.";
        await copyTextSafe(text);
        const orig = t("gateCopyFix", "Copy AI Fix Prompt for Unchecked Gates");
        copyFixBtn.textContent = t("gateCopiedPrefix", "Copied Fix Prompt!");
        setTimeout(() => { copyFixBtn.textContent = orig; }, 2200);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checked = new Set();
        saveAndRender();
      });
    }

    rerenderCallbacks.push(saveAndRender);
    saveAndRender();
  }

  /* ------------------------------------------------------------------------
     4. 14-LANGUAGE CUSTOM SVG FLAG POPOVER
     ------------------------------------------------------------------------ */
  function applyLanguage(langCode) {
    const dict = (window.CRAFT_I18N && window.CRAFT_I18N[langCode]) || (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
    const langObj = (window.CRAFT_LANGUAGES || []).find((l) => l.code === langCode) || { code: "en", name: "English", short: "EN" };
    currentLang = langCode;

    document.documentElement.setAttribute("lang", langCode);
    document.documentElement.setAttribute("data-lang", langCode);
    document.documentElement.setAttribute("data-dual", langCode === "bg" ? "true" : "false");
    try { localStorage.setItem(STORAGE_LANG, currentLang); } catch (_) {}

    const triggerFlag = document.getElementById("lang-trigger-flag");
    const triggerName = document.getElementById("lang-trigger-name");
    if (triggerFlag && window.CRAFT_FLAGS) {
      triggerFlag.innerHTML = window.CRAFT_FLAGS[langCode] || window.CRAFT_FLAGS.en;
    }
    if (triggerName) triggerName.textContent = langObj.name;

    document.querySelectorAll(".lang-option").forEach((opt) => {
      const active = opt.dataset.langCode === langCode;
      opt.classList.toggle("is-selected", active);
      opt.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    const noticeEl = document.getElementById("locale-notice");
    if (noticeEl) {
      if (dict.nonBgNotice) {
        noticeEl.textContent = dict.nonBgNotice;
        noticeEl.style.display = "block";
      } else {
        noticeEl.style.display = "none";
      }
    }

    rerenderCallbacks.forEach((fn) => fn());
    document.documentElement.classList.remove("plinta-i18n-hold");
    document.dispatchEvent(new CustomEvent("craft:langchange", { detail: { lang: langCode } }));
  }

  function initLanguageMenu() {
    const trigger = document.getElementById("lang-trigger");
    const menu = document.getElementById("lang-menu");
    if (!trigger || !menu || !Array.isArray(window.CRAFT_LANGUAGES)) return;

    menu.innerHTML = window.CRAFT_LANGUAGES.map((l) => {
      const flag = (window.CRAFT_FLAGS && window.CRAFT_FLAGS[l.code]) || "";
      return `
        <button type="button" class="lang-option" role="option" data-lang-code="${l.code}" aria-selected="${l.code === currentLang ? "true" : "false"}">
          <span class="flag-wrap">${flag}</span>
          <span class="lang-opt-name">${l.name}</span>
          <span class="lang-opt-code">${l.short}</span>
        </button>`;
    }).join("");

    function closeMenu() {
      menu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.addEventListener("click", (e) => {
      const opt = e.target.closest(".lang-option");
      if (!opt) return;
      applyLanguage(opt.dataset.langCode);
      closeMenu();
      trigger.focus();
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !trigger.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        trigger.focus();
      }
    });

    applyLanguage(currentLang);
  }

  /* ------------------------------------------------------------------------
     5. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("primary-nav-list");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. 550-TERM ENCYCLOPEDIA (11 DISCIPLINES + LEVEL FILTER + ELI5 + MASTERY)
     ------------------------------------------------------------------------ */
  function initGlossary() {
    const ledger = document.getElementById("terms-ledger");
    const terms = getAllTerms();
    if (!ledger || !terms.length) return;

    const searchInput = document.getElementById("glossary-search");
    const filterBtns = document.querySelectorAll(".filter-btn[data-cat]");
    const levelBtns = document.querySelectorAll(".filter-btn[data-level-filter]");
    const countNote = document.getElementById("terms-count-note");
    const progressText = document.getElementById("mastery-text");
    const progressFill = document.getElementById("mastery-fill");
    const moreWrap = document.getElementById("glossary-more-wrap");
    const moreBtn = document.getElementById("glossary-more-btn");
    const allBtn = document.getElementById("glossary-all-btn");

    let activeCat = "all";
    let activeLevel = "all";
    let query = "";
    let visibleLimit = 18;
    let mastered = new Set(JSON.parse(localStorage.getItem(STORAGE_MASTERED) || "[]"));

    function saveMastered() {
      localStorage.setItem(STORAGE_MASTERED, JSON.stringify(Array.from(mastered)));
      updateProgress();
    }

    function updateProgress() {
      const total = terms.length;
      const done = mastered.size;
      const pct = Math.round((done / total) * 100);
      if (progressText) progressText.textContent = `${done}/${total} (${pct}%)`;
      if (progressFill) progressFill.style.width = `${pct}%`;
    }

    function render() {
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
      const showBg = currentLang === "bg";
      const q = query.trim().toLowerCase();

      const filtered = terms.filter((item) => {
        if (activeCat !== "all" && item.cat !== activeCat) return false;
        if (activeLevel !== "all" && item.level !== activeLevel) return false;
        if (!q) return true;
        const hay = `${item.en} ${item.bg} ${item.defBg} ${item.defEn} ${item.tipBg} ${item.tipEn} ${item.eli5En || ""} ${item.eli5Bg || ""} ${item.level || ""}`.toLowerCase();
        return hay.includes(q);
      });

      const shown = q || activeCat !== "all" || activeLevel !== "all" ? filtered : filtered.slice(0, visibleLimit);

      if (countNote) countNote.textContent = `${shown.length} / ${filtered.length}`;
      if (moreWrap) moreWrap.style.display = shown.length < filtered.length ? "flex" : "none";

      if (!filtered.length) {
        ledger.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyTerms", "No matching terms found for"))} "${escapeHtml(query)}".</div>`;
        return;
      }

      const catKeyMap = {
        artsketch: "catArtSketch",
        architecture: "catArch",
        frameworks: "catFrameworks",
        backend: "catBackend",
        devops: "catDevops",
        aieng: "catAiEng",
        graphic: "catGraphic",
        web: "catWeb",
        uiux: "catUiux",
        seo: "catSeo",
        aisearch: "catAiSearch",
        aiworkflow: "catAiWork",
        icm: "catIcm"
      };

      const lvlKeyMap = {
        newbie: "lvlNewbie",
        junior: "lvlJunior",
        senior: "lvlSenior"
      };

      ledger.innerHTML = shown
        .map((item) => {
          const isDone = mastered.has(item.id);
          const localizedCat = catKeyMap[item.cat] ? t(catKeyMap[item.cat], item.catLabelEn) : (showBg ? item.catLabelBg : item.catLabelEn);
          const lvlBadge = item.level
            ? `<span class="level-dot level-${escapeHtml(item.level)}">${escapeHtml(t(lvlKeyMap[item.level] || "", item.level))}</span>`
            : "";
          const eli5Text = showBg ? (item.eli5Bg || item.eli5En || "") : (item.eli5En || "");
          const eli5Block = eli5Text
            ? `<p class="term-eli5"><strong>${escapeHtml(t("eli5Tag", "THINK OF IT LIKE:"))}</strong> ${escapeHtml(eli5Text)}</p>`
            : "";
          return `
          <article class="term-item${isDone ? " is-mastered" : ""}" data-term-id="${escapeHtml(item.id)}">
            <div class="term-head">
              <div class="term-names">
                <h3 class="term-en">${escapeHtml(item.en)}</h3>
                ${showBg ? `<span class="term-bg">${escapeHtml(item.bg)}</span>` : ""}
              </div>
              <div class="term-meta">
                ${lvlBadge}
                <span class="term-cat">${escapeHtml(localizedCat)}</span>
                <button
                  type="button"
                  class="master-toggle"
                  data-master-id="${escapeHtml(item.id)}"
                  aria-pressed="${isDone ? "true" : "false"}"
                  aria-label="Mark ${escapeHtml(item.en)} as mastered">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="term-defs">
              ${eli5Block}
              ${showBg ? `<p class="term-def-bg">${escapeHtml(item.defBg)}</p>` : ""}
              <p class="term-def-en">${escapeHtml(item.defEn)}</p>
            </div>
            <div class="term-tip">
              ${showBg ? `<div><strong>${escapeHtml(dict.practiceTag || "IN PRACTICE:")}</strong> ${escapeHtml(item.tipBg)}</div>` : ""}
              <div style="${showBg ? "margin-top:4px;" : ""}"><strong>${escapeHtml(showBg ? "IN PRACTICE / AI:" : t("practiceTag", "IN PRACTICE / AI:"))}</strong> ${escapeHtml(item.tipEn)}</div>
            </div>
          </article>`;
        })
        .join("");
    }

    rerenderCallbacks.push(render);

    ledger.addEventListener("click", (e) => {
      const btn = e.target.closest(".master-toggle");
      if (!btn) return;
      const id = btn.dataset.masterId;
      if (mastered.has(id)) mastered.delete(id);
      else mastered.add(id);
      const isDone = mastered.has(id);
      btn.setAttribute("aria-pressed", isDone ? "true" : "false");
      const article = btn.closest(".term-item");
      if (article) article.classList.toggle("is-mastered", isDone);
      saveMastered();
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        render();
      });
    });

    levelBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLevel = btn.dataset.levelFilter;
        levelBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        render();
      });
    });

    document.querySelectorAll("[data-jump-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        activeCat = link.dataset.jumpCat;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === activeCat ? "true" : "false"));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        render();
      });
    }

    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        visibleLimit += 36;
        render();
      });
    }

    if (allBtn) {
      allBtn.addEventListener("click", () => {
        visibleLimit = terms.length;
        render();
      });
    }

    updateProgress();
    render();
  }

  /* ------------------------------------------------------------------------
     7. 24 PRODUCTION AI PROMPTS + LIVE VARIABLE CUSTOMIZER
     ------------------------------------------------------------------------ */
  function initPromptBlueprints() {
    const grid = document.getElementById("prompts-grid");
    if (!grid || !Array.isArray(window.CRAFT_PROMPTS)) return;

    const previewLimit = Number(grid.dataset.limit || 0);
    const searchInput = document.getElementById("prompts-search");
    const catBtns = document.querySelectorAll(".filter-btn[data-prompt-cat]");
    const countEl = document.getElementById("prompts-count");

    const varProject = document.getElementById("var-project");
    const varNiche = document.getElementById("var-niche");
    const varAudience = document.getElementById("var-audience");
    const varMood = document.getElementById("var-mood");

    let savedVars = {};
    try { savedVars = JSON.parse(localStorage.getItem(STORAGE_VARS) || "{}"); } catch (_) {}
    if (varProject && savedVars.project) varProject.value = savedVars.project;
    if (varNiche && savedVars.niche) varNiche.value = savedVars.niche;
    if (varAudience && savedVars.audience) varAudience.value = savedVars.audience;
    if (varMood && savedVars.mood) varMood.value = savedVars.mood;

    function interpolatePrompt(raw) {
      const p = (varProject && varProject.value.trim()) || "[PROJECT]";
      const n = (varNiche && varNiche.value.trim()) || "[NICHE]";
      const a = (varAudience && varAudience.value.trim()) || "[AUDIENCE]";
      const m = (varMood && varMood.value.trim()) || "[MOOD]";
      return raw
        .replace(/\[PROJECT\]/g, p)
        .replace(/\[NICHE\]/g, n)
        .replace(/\[AUDIENCE\]/g, a)
        .replace(/\[MOOD\]/g, m);
    }

    let activeCat = "all";
    let query = "";

    function renderPrompts() {
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
      const showBg = currentLang === "bg";
      const q = query.trim().toLowerCase();

      let list = window.CRAFT_PROMPTS.filter((p) => {
        if (activeCat !== "all" && p.cat !== activeCat) return false;
        if (!q) return true;
        return `${p.titleBg} ${p.titleEn} ${p.whyBg} ${p.whyEn} ${p.prompt}`.toLowerCase().includes(q);
      });

      if (previewLimit > 0 && !q && activeCat === "all") {
        list = list.slice(0, previewLimit);
      }

      if (countEl) countEl.textContent = `${list.length} / ${window.CRAFT_PROMPTS.length}`;

      if (!list.length) {
        grid.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyPrompts", "No prompt blueprints matched"))} "${escapeHtml(query)}".</div>`;
        return;
      }

      const pCatKeyMap = {
        build: "pCatBuild",
        craft: "pCatCraft",
        stack: "pCatStack",
        speed: "pCatSpeed",
        ux: "pCatUx",
        seo: "pCatSeo",
        launch: "pCatLaunch"
      };
      const localizedPrompts = dict.prompts || {};

      grid.innerHTML = list
        .map((p) => {
          const finalPrompt = interpolatePrompt(p.prompt);
          const lp = localizedPrompts[p.id];
          const title = (lp && lp.title) || (showBg ? p.titleBg : p.titleEn);
          const why = (lp && lp.why) || (showBg ? p.whyBg : p.whyEn);
          const catLabel = pCatKeyMap[p.cat] ? t(pCatKeyMap[p.cat], p.catLabelEn) : (showBg ? p.catLabelBg : p.catLabelEn);
          return `
          <article class="prompt-card">
            <div class="prompt-card-head">
              <h3>${escapeHtml(title)}</h3>
              <span class="term-cat">${escapeHtml(catLabel)}</span>
            </div>
            <p class="prompt-why">${escapeHtml(why)}</p>
            <pre class="prompt-code-box">${escapeHtml(finalPrompt)}</pre>
            <div class="prompt-card-foot">
              <span class="mono" style="font-size:11.5px;color:var(--muted);">${escapeHtml(t("promptLangNote", "English Prompt (AI-Optimized)"))}</span>
              <button type="button" class="copy-prompt-btn" data-copy-id="${escapeHtml(p.id)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>${escapeHtml(t("copyBtn", "Copy Prompt"))}</span>
              </button>
            </div>
          </article>`;
        })
        .join("");
    }

    rerenderCallbacks.push(renderPrompts);

    [varProject, varNiche, varAudience, varMood].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener("input", () => {
        try {
          localStorage.setItem(STORAGE_VARS, JSON.stringify({
            project: varProject ? varProject.value : "",
            niche: varNiche ? varNiche.value : "",
            audience: varAudience ? varAudience.value : "",
            mood: varMood ? varMood.value : ""
          }));
        } catch (_) {}
        renderPrompts();
      });
    });

    grid.addEventListener("click", async (e) => {
      const btn = e.target.closest(".copy-prompt-btn");
      if (!btn) return;
      const item = window.CRAFT_PROMPTS.find((p) => p.id === btn.dataset.copyId);
      if (!item) return;
      await copyTextSafe(interpolatePrompt(item.prompt));
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || (window.CRAFT_I18N && window.CRAFT_I18N.en) || {};
      const label = btn.querySelector("span");
      const orig = label.textContent;
      btn.classList.add("is-copied");
      label.textContent = dict.copiedBtn || "Copied!";
      setTimeout(() => {
        btn.classList.remove("is-copied");
        label.textContent = orig;
      }, 1800);
    });

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.promptCat;
        catBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        renderPrompts();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        renderPrompts();
      });
    }

    renderPrompts();
  }

  /* ------------------------------------------------------------------------
     8. OFFICIAL STANDARDS & CONFIG-DRIVEN SUPPORT / DONATIONS
     ------------------------------------------------------------------------ */
  function initCreatorsAndSupport() {
    const docsStrip = document.getElementById("free-docs-strip");
    const supportActions = document.getElementById("support-actions");

    function renderDocs() {
      if (docsStrip && Array.isArray(window.CRAFT_FREE_DOCS)) {
        docsStrip.innerHTML = window.CRAFT_FREE_DOCS.map(
          (d) => `
          <a class="resource-link" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
            <strong>${escapeHtml(d.name)}</strong>
            <span style="color:var(--muted);font-size:12.5px;">${escapeHtml(d.topic)}</span>
          </a>`
        ).join("");
      }
    }

    if (supportActions && window.CRAFT_CONFIG) {
      const cfg = window.CRAFT_CONFIG;
      const buttons = [];
      if (cfg.repoUrl) {
        buttons.push(`<a href="${escapeHtml(cfg.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-i18n="btnGithubRepo">GitHub Repository</a>`);
      }
      if (cfg.donations && cfg.donations.buyMeACoffee) {
        buttons.push(`<a href="${escapeHtml(cfg.donations.buyMeACoffee)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Buy Me a Coffee</a>`);
      }
      if (cfg.donations && cfg.donations.githubSponsors) {
        buttons.push(`<a href="${escapeHtml(cfg.donations.githubSponsors)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Sponsors</a>`);
      }
      if (cfg.donations && cfg.donations.kofi) {
        buttons.push(`<a href="${escapeHtml(cfg.donations.kofi)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Ko-fi</a>`);
      }
      supportActions.innerHTML = buttons.join("");
    }

    rerenderCallbacks.push(renderDocs);
    renderDocs();
  }

  /* ------------------------------------------------------------------------
     9. 7-PHASE ROADMAP RENDERER
     ------------------------------------------------------------------------ */
  function initRoadmap() {
    const root = document.getElementById("roadmap-list");
    if (!root || !Array.isArray(window.CRAFT_ROADMAP)) return;

    const progressText = document.getElementById("roadmap-progress-text");
    const progressFill = document.getElementById("roadmap-progress-fill");
    const completed = new Set(JSON.parse(localStorage.getItem(STORAGE_ROADMAP) || "[]"));
    const allTasks = window.CRAFT_ROADMAP.flatMap((p) => p.tasks);

    function updateProgress() {
      const total = allTasks.length;
      const done = completed.size;
      const pct = Math.round((done / total) * 100);
      if (progressText) progressText.textContent = `${done}/${total} (${pct}%)`;
      if (progressFill) progressFill.style.width = `${pct}%`;
    }

    function renderRoadmap() {
      const showBg = currentLang === "bg";
      const dict = getDict();
      const locRm = dict.roadmap || {};
      root.innerHTML = window.CRAFT_ROADMAP.map((phase) => {
        const lp = locRm[phase.id];
        const weeks = (lp && lp.weeks) || (showBg ? phase.weeksBg : phase.weeksEn);
        const title = (lp && lp.title) || (showBg ? phase.titleBg : phase.titleEn);
        const summary = (lp && lp.summary) || (showBg ? phase.summaryBg : phase.summaryEn);
        return `
        <section class="roadmap-phase" id="${phase.id}">
          <div class="phase-rail">
            <span class="phase-num">${phase.num}</span>
            <span class="phase-weeks">${escapeHtml(weeks)}</span>
            ${showBg ? `<span class="phase-weeks">${escapeHtml(phase.weeksEn)}</span>` : ""}
          </div>
          <div class="phase-body">
            <h2>
              <span>${escapeHtml(title)}</span>
              ${showBg ? `<span style="display:block;color:var(--muted);font-family:var(--font-body);font-size:0.95rem;font-weight:500;margin-top:4px;">${escapeHtml(phase.titleEn)}</span>` : ""}
            </h2>
            <p class="phase-summary">
              <span>${escapeHtml(summary)}</span>
              ${showBg ? `<span style="display:block;margin-top:6px;">${escapeHtml(phase.summaryEn)}</span>` : ""}
            </p>
            <ul class="phase-tasks">
              ${phase.tasks
                .map((task) => {
                  const checked = completed.has(task.id);
                  return `
                  <li class="phase-task${checked ? " is-done" : ""}">
                    <input type="checkbox" id="${task.id}" data-task-id="${task.id}" ${checked ? "checked" : ""}>
                    <label for="${task.id}">
                      ${showBg ? `<span style="display:block;color:var(--ink);font-weight:500;">${escapeHtml(task.bg)}</span>` : ""}
                      <span style="display:block;color:${showBg ? "var(--muted)" : "var(--ink)"};font-size:${showBg ? "0.9rem" : "0.95rem"};margin-top:${showBg ? "3px" : "0"};">${escapeHtml(task.en)}</span>
                    </label>
                  </li>`;
                })
                .join("")}
            </ul>
            <div class="resource-links">
              ${phase.resources
                .map(
                  (r) => `
                <a class="resource-link" href="${r.url}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(r.label)}</span>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" stroke-width="1.6"/>
                  </svg>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </section>`;
      }).join("");
    }

    rerenderCallbacks.push(renderRoadmap);

    root.addEventListener("change", (e) => {
      const box = e.target.closest("input[data-task-id]");
      if (!box) return;
      const id = box.dataset.taskId;
      if (box.checked) completed.add(id);
      else completed.delete(id);
      box.closest(".phase-task").classList.toggle("is-done", box.checked);
      localStorage.setItem(STORAGE_ROADMAP, JSON.stringify(Array.from(completed)));
      updateProgress();
    });

    updateProgress();
    renderRoadmap();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initScrollChrome();
    initInteractiveShowcases();
    initProductionGate();
    initGlossary();
    initPromptBlueprints();
    initCreatorsAndSupport();
    initRoadmap();
    initLanguageMenu();
    initMobileNav();
    document.documentElement.classList.remove("plinta-i18n-hold");
    // Release transition lock strictly AFTER all initial DOM/scroll/theme states settle
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("no-theme-anim");
      });
    });
  });
})();
