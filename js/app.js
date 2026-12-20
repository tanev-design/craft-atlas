/* ==========================================================================
   CRAFT ATLAS — CORE APP (14-FLAG MENU, 204 TERMS, 16 BLUEPRINTS, CREATORS)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_LANG = "craftAtlasLangV4";
  const STORAGE_THEME = "craftAtlasTheme";
  const STORAGE_MASTERED = "craftAtlasMasteredTerms";
  const STORAGE_ROADMAP = "craftAtlasRoadmapTasks";

  function getAllTerms() {
    const base = Array.isArray(window.CRAFT_TERMS) ? window.CRAFT_TERMS : [];
    const ai = Array.isArray(window.CRAFT_AI_TERMS) ? window.CRAFT_AI_TERMS : [];
    const exp = Array.isArray(window.CRAFT_EXPANDED_TERMS) ? window.CRAFT_EXPANDED_TERMS : [];
    const deep = Array.isArray(window.CRAFT_DEEP_TERMS) ? window.CRAFT_DEEP_TERMS : [];
    return base.concat(ai, exp, deep);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let currentLang = localStorage.getItem(STORAGE_LANG) || "en";
  const rerenderCallbacks = [];

  /* ------------------------------------------------------------------------
     0. DARK / LIGHT THEME SWITCH CONTROLLER
     ------------------------------------------------------------------------ */
  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem(STORAGE_THEME);
    const initial = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

    function applyTheme(mode) {
      document.documentElement.setAttribute("data-theme", mode);
      localStorage.setItem(STORAGE_THEME, mode);
      if (btn) btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }

    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
    applyTheme(initial);
  }

  /* ------------------------------------------------------------------------
     1. 2px GPU SCROLL PROGRESS BAR & TASTEFUL REVEALS
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const bar = document.getElementById("scroll-progress-bar");
    if (bar) {
      let ticking = false;
      function updateBar() {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        ticking = false;
      }
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateBar);
          }
        },
        { passive: true }
      );
      updateBar();
    }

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
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------------------
     2. 14-LANGUAGE CUSTOM SVG FLAG POPOVER
     ------------------------------------------------------------------------ */
  function applyLanguage(langCode) {
    const dict = (window.CRAFT_I18N && window.CRAFT_I18N[langCode]) || window.CRAFT_I18N.en;
    const langObj = (window.CRAFT_LANGUAGES || []).find((l) => l.code === langCode) || { code: "bg", name: "Български", short: "BG" };
    currentLang = langCode;

    document.documentElement.setAttribute("lang", langCode);
    document.documentElement.setAttribute("data-lang", langCode);
    document.documentElement.setAttribute("data-dual", langCode === "bg" ? "true" : "false");
    localStorage.setItem(STORAGE_LANG, currentLang);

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
     3. MOBILE NAVIGATION DRAWER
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
     4. 204-TERM ENCYCLOPEDIA (7 DISCIPLINES + INSTANT SEARCH + MASTERY)
     ------------------------------------------------------------------------ */
  function initGlossary() {
    const ledger = document.getElementById("terms-ledger");
    const terms = getAllTerms();
    if (!ledger || !terms.length) return;

    const searchInput = document.getElementById("glossary-search");
    const filterBtns = document.querySelectorAll(".filter-btn[data-cat]");
    const countNote = document.getElementById("terms-count-note");
    const progressText = document.getElementById("mastery-text");
    const progressFill = document.getElementById("mastery-fill");
    const moreWrap = document.getElementById("glossary-more-wrap");
    const moreBtn = document.getElementById("glossary-more-btn");
    const allBtn = document.getElementById("glossary-all-btn");

    let activeCat = "all";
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
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || window.CRAFT_I18N.en;
      const showBg = currentLang === "bg";
      const q = query.trim().toLowerCase();

      const filtered = terms.filter((item) => {
        if (activeCat !== "all" && item.cat !== activeCat) return false;
        if (!q) return true;
        const hay = `${item.en} ${item.bg} ${item.defBg} ${item.defEn} ${item.tipBg} ${item.tipEn}`.toLowerCase();
        return hay.includes(q);
      });

      const shown = q || activeCat !== "all" ? filtered : filtered.slice(0, visibleLimit);

      if (countNote) countNote.textContent = `${shown.length} / ${filtered.length}`;
      if (moreWrap) moreWrap.style.display = shown.length < filtered.length ? "flex" : "none";

      if (!filtered.length) {
        ledger.innerHTML = `<div class="empty-state">No matching terms found for "${escapeHtml(query)}".</div>`;
        return;
      }

      ledger.innerHTML = shown
        .map((t) => {
          const isDone = mastered.has(t.id);
          return `
          <article class="term-item${isDone ? " is-mastered" : ""}" data-term-id="${escapeHtml(t.id)}">
            <div class="term-head">
              <div class="term-names">
                <h3 class="term-en">${escapeHtml(t.en)}</h3>
                ${showBg ? `<span class="term-bg">${escapeHtml(t.bg)}</span>` : ""}
              </div>
              <div class="term-meta">
                <span class="term-cat">${escapeHtml(showBg ? t.catLabelBg : t.catLabelEn)}</span>
                <button
                  type="button"
                  class="master-toggle"
                  data-master-id="${escapeHtml(t.id)}"
                  aria-pressed="${isDone ? "true" : "false"}"
                  aria-label="Mark ${escapeHtml(t.en)} as mastered">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="term-defs">
              ${showBg ? `<p class="term-def-bg">${escapeHtml(t.defBg)}</p>` : ""}
              <p class="term-def-en">${escapeHtml(t.defEn)}</p>
            </div>
            <div class="term-tip">
              ${showBg ? `<div><strong>${escapeHtml(dict.practiceTag)}</strong> ${escapeHtml(t.tipBg)}</div>` : ""}
              <div style="${showBg ? "margin-top:4px;" : ""}"><strong>IN PRACTICE / AI:</strong> ${escapeHtml(t.tipEn)}</div>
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
        visibleLimit += 32;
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
     5. COPY-READY AI PROMPT BLUEPRINTS (Preview on Home + Full on prompts.html)
     ------------------------------------------------------------------------ */
  function initPromptBlueprints() {
    const grid = document.getElementById("prompts-grid");
    if (!grid || !Array.isArray(window.CRAFT_PROMPTS)) return;

    const previewLimit = Number(grid.dataset.limit || 0);
    const searchInput = document.getElementById("prompts-search");
    const catBtns = document.querySelectorAll(".filter-btn[data-prompt-cat]");
    const countEl = document.getElementById("prompts-count");

    let activeCat = "all";
    let query = "";

    function renderPrompts() {
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || window.CRAFT_I18N.en;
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
        grid.innerHTML = `<div class="empty-state">No prompt blueprints matched "${escapeHtml(query)}".</div>`;
        return;
      }

      grid.innerHTML = list
        .map(
          (p) => `
        <article class="prompt-card">
          <div class="prompt-card-head">
            <h3>${escapeHtml(showBg ? p.titleBg : p.titleEn)}</h3>
            <span class="term-cat">${escapeHtml(showBg ? p.catLabelBg : p.catLabelEn)}</span>
          </div>
          <p class="prompt-why">${escapeHtml(showBg ? p.whyBg : p.whyEn)}</p>
          <pre class="prompt-code-box">${escapeHtml(p.prompt)}</pre>
          <div class="prompt-card-foot">
            <span class="mono" style="font-size:11.5px;color:var(--muted);">English Prompt (AI-Optimized)</span>
            <button type="button" class="copy-prompt-btn" data-copy-id="${escapeHtml(p.id)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <span>${escapeHtml(dict.copyBtn || "Copy Prompt")}</span>
            </button>
          </div>
        </article>`
        )
        .join("");
    }

    rerenderCallbacks.push(renderPrompts);

    grid.addEventListener("click", async (e) => {
      const btn = e.target.closest(".copy-prompt-btn");
      if (!btn) return;
      const item = window.CRAFT_PROMPTS.find((p) => p.id === btn.dataset.copyId);
      if (!item) return;
      try {
        await navigator.clipboard.writeText(item.prompt);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = item.prompt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const dict = (window.CRAFT_I18N && window.CRAFT_I18N[currentLang]) || window.CRAFT_I18N.en;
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
     6. FREE CREATORS HUB & CONFIG-DRIVEN SUPPORT / DONATIONS PANEL
     ------------------------------------------------------------------------ */
  function initCreatorsAndSupport() {
    const creatorsGrid = document.getElementById("creators-grid");
    const docsStrip = document.getElementById("free-docs-strip");
    const supportActions = document.getElementById("support-actions");

    function renderCreators() {
      const showBg = currentLang === "bg";
      if (creatorsGrid && Array.isArray(window.CRAFT_CREATORS)) {
        creatorsGrid.innerHTML = window.CRAFT_CREATORS.map(
          (c) => `
          <a class="creator-card" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">
            <div class="creator-head">
              <h3 class="creator-name">${escapeHtml(c.name)}</h3>
              <span class="creator-tag">${escapeHtml(c.tag)}</span>
            </div>
            <span class="mono" style="font-size:12px;color:var(--muted);">${escapeHtml(c.handle)}</span>
            <p class="creator-desc">${escapeHtml(showBg ? c.focusBg : c.focusEn)}</p>
          </a>`
        ).join("");
      }

      if (docsStrip && Array.isArray(window.CRAFT_FREE_DOCS)) {
        docsStrip.innerHTML = window.CRAFT_FREE_DOCS.map(
          (d) => `
          <a class="resource-link" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
            <strong>${escapeHtml(d.name)}</strong>
            <span style="color:var(--muted);font-size:12px;">${escapeHtml(d.topic)}</span>
          </a>`
        ).join("");
      }
    }

    if (supportActions && window.CRAFT_CONFIG) {
      const cfg = window.CRAFT_CONFIG;
      const buttons = [];
      if (cfg.repoUrl) {
        buttons.push(`<a href="${escapeHtml(cfg.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-inverted">GitHub Repository</a>`);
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

    rerenderCallbacks.push(renderCreators);
    renderCreators();
  }

  /* ------------------------------------------------------------------------
     7. 7-PHASE ROADMAP RENDERER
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
      root.innerHTML = window.CRAFT_ROADMAP.map(
        (phase) => `
        <section class="roadmap-phase" id="${phase.id}">
          <div class="phase-rail">
            <span class="phase-num">${phase.num}</span>
            ${showBg ? `<span class="phase-weeks">${phase.weeksBg}</span>` : ""}
            <span class="phase-weeks">${phase.weeksEn}</span>
          </div>
          <div class="phase-body">
            <h2>
              ${showBg ? `<span>${phase.titleBg}</span>` : ""}
              <span style="display:block;color:${showBg ? "var(--muted)" : "var(--ink)"};font-family:${showBg ? "var(--font-body)" : "var(--font-display)"};font-size:${showBg ? "0.95rem" : "1.25rem"};font-weight:${showBg ? "500" : "700"};margin-top:${showBg ? "4px" : "0"};">${phase.titleEn}</span>
            </h2>
            <p class="phase-summary">
              ${showBg ? `<span>${phase.summaryBg}</span>` : ""}
              <span style="display:block;margin-top:${showBg ? "6px" : "0"};">${phase.summaryEn}</span>
            </p>
            <ul class="phase-tasks">
              ${phase.tasks
                .map((task) => {
                  const checked = completed.has(task.id);
                  return `
                  <li class="phase-task${checked ? " is-done" : ""}">
                    <input type="checkbox" id="${task.id}" data-task-id="${task.id}" ${checked ? "checked" : ""}>
                    <label for="${task.id}">
                      ${showBg ? `<span style="display:block;color:var(--ink);font-weight:500;">${task.bg}</span>` : ""}
                      <span style="display:block;color:${showBg ? "var(--muted)" : "var(--ink)"};font-size:${showBg ? "0.9rem" : "0.95rem"};margin-top:${showBg ? "3px" : "0"};">${task.en}</span>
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
                  <span>${r.label}</span>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" stroke-width="1.6"/>
                  </svg>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </section>`
      ).join("");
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
    initGlossary();
    initPromptBlueprints();
    initCreatorsAndSupport();
    initRoadmap();
    initLanguageMenu();
    initMobileNav();
  });
})();
