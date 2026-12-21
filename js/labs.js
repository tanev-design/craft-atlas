/* ==========================================================================
   CRAFT ATLAS: 100% MATHEMATICALLY PRECISE VISUAL LABORATORIES
   Emil Kowalski motion philosophy + real Canvas TextMetrics glyph locking.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. LAB TABS SWITCHER (WAI-ARIA Keyboard + Smooth Emil Ease-Out)
     ------------------------------------------------------------------------ */
  function initLabTabs() {
    const tabs = Array.from(document.querySelectorAll(".lab-tab"));
    const panels = Array.from(document.querySelectorAll(".lab-panel"));
    if (!tabs.length) return;

    function activateTab(targetId) {
      tabs.forEach((tab) => {
        const active = tab.dataset.lab === targetId;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const on = panel.id === `panel-${targetId}`;
        panel.classList.toggle("is-active", on);
        panel.classList.toggle("is-switched", on);
      });
      if (targetId === "typo") {
        alignTypographyGuides();
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab.dataset.lab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next.dataset.lab);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev.dataset.lab);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. LAB 1: PIXEL-EXACT TYPOGRAPHY ANATOMY (Measured from live rendered font)
     ------------------------------------------------------------------------ */
  function alignTypographyGuides() {
    const svgText = document.getElementById("anatomy-glyph-text");
    if (!svgText) return;

    const baselineY = 138;
    const fontSize = 86;

    // Default Golos Text 700 ratios as instant SSR fallback before font measurement
    let capAscent = fontSize * 0.715;
    let ascAscent = fontSize * 0.755;
    let xAscent = fontSize * 0.53;
    let descDescent = fontSize * 0.215;

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.font = `700 ${fontSize}px "Golos Text", sans-serif`;
        const mCap = ctx.measureText("T");
        const mAsc = ctx.measureText("h");
        const mX = ctx.measureText("x");
        const mDesc = ctx.measureText("ypg");

        if (mCap.actualBoundingBoxAscent > 20) capAscent = mCap.actualBoundingBoxAscent;
        if (mAsc.actualBoundingBoxAscent > 20) ascAscent = mAsc.actualBoundingBoxAscent;
        if (mX.actualBoundingBoxAscent > 15) xAscent = mX.actualBoundingBoxAscent;
        if (mDesc.actualBoundingBoxDescent > 5) descDescent = mDesc.actualBoundingBoxDescent;
      }
    } catch (_) {
      // Fallback ratios remain intact
    }

    // If ascender and cap height are identical in a sans font, separate label nicely while keeping line accurate
    const yAsc = Number((baselineY - ascAscent).toFixed(1));
    const yCap = Number((baselineY - capAscent).toFixed(1));
    const yX = Number((baselineY - xAscent).toFixed(1));
    const yBase = baselineY;
    const yDesc = Number((baselineY + descDescent).toFixed(1));

    // Keep all 5 guide lines at exact measured glyph pixels, and enforce >= 18px gap between right-rail labels
    const rawLabels = [
      { key: "ascender", lineY: yAsc, y: yAsc - 6 },
      { key: "capheight", lineY: yCap, y: yCap + 3 },
      { key: "xheight", lineY: yX, y: yX + 4 },
      { key: "baseline", lineY: yBase, y: yBase + 4 },
      { key: "descender", lineY: yDesc, y: yDesc + 11 }
    ];
    const minGap = 18;
    for (let i = 1; i < rawLabels.length; i++) {
      if (rawLabels[i].y - rawLabels[i - 1].y < minGap) {
        rawLabels[i].y = rawLabels[i - 1].y + minGap;
      }
    }
    // Pull top labels up slightly if ascender & capheight collided, keeping x-height aligned to its line
    if (rawLabels[1].y > yCap + 8) {
      const shift = rawLabels[1].y - (yCap + 4);
      rawLabels[0].y = Math.max(16, rawLabels[0].y - shift);
      rawLabels[1].y = rawLabels[0].y + minGap;
      rawLabels[2].y = Math.max(yX + 6, rawLabels[1].y + minGap);
    }

    rawLabels.forEach((pos) => {
      const line = document.querySelector(`[data-guide="${pos.key}"]`);
      const label = document.querySelector(`[data-guide-label="${pos.key}"]`);
      if (line) {
        line.setAttribute("y1", pos.lineY);
        line.setAttribute("y2", pos.lineY);
      }
      if (label) {
        label.setAttribute("y", Number(pos.y.toFixed(1)));
      }
    });
  }

  function initLabTypography() {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(alignTypographyGuides);
    }
    alignTypographyGuides();

    const chips = document.querySelectorAll("#panel-typo .anatomy-chip[data-part]");
    const readoutBg = document.getElementById("anatomy-bg");
    const readoutEn = document.getElementById("anatomy-en");
    const guides = document.querySelectorAll("[data-guide]");
    const labels = document.querySelectorAll("[data-guide-label]");

    const infoMap = {
      baseline: {
        bg: "Базова линия (Baseline): точният невидим под, на който стъпват буквите. Всички шрифтове и редови икони се подравняват по нея.",
        en: "Baseline: the exact invisible floor letters sit on. Inline icons and mixed font sizes align to this line."
      },
      xheight: {
        bg: "x-Височина (x-Height): точната височина на малките букви (ъ, з, x). По-голямата x-височина прави текста много по-четлив на телефони.",
        en: "x-Height: exact height of lowercase characters (x, z). Taller x-heights stay much clearer on mobile screens."
      },
      capheight: {
        bg: "Височина на главните букви (Cap Height): точният горен ръб на главните букви (Б, H, A). При безсерифните шрифтове е много близо до Ascender.",
        en: "Cap Height: exact top edge of flat uppercase letters (H, A). In modern grotesks it sits right next to the ascender line."
      },
      ascender: {
        bg: "Горна дължина (Ascender): най-високият щрих на малки букви като h, k, b, d: често съвсем леко над главните букви за оптичен баланс.",
        en: "Ascender: highest stroke of lowercase letters like h, k, b, d: often slightly above Cap Height for optical balance."
      },
      descender: {
        bg: "Долна дължина (Descender): елементите под базовата линия (р, у, p, g). Прекалено тясното междуредие ги сблъсква със следващия ред.",
        en: "Descender: strokes dropping below the baseline (p, g, y). Cramped line-height makes descenders collide with the next line."
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.part;
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        guides.forEach((g) => {
          const isMatch = g.dataset.guide === key;
          g.setAttribute("stroke", isMatch ? "var(--ember)" : "var(--line-strong)");
          g.setAttribute("stroke-width", isMatch ? "2.2" : "1");
          g.setAttribute("opacity", isMatch ? "1" : "0.75");
        });
        labels.forEach((l) => {
          const isMatch = l.dataset.guideLabel === key;
          l.setAttribute("fill", isMatch ? "var(--ember)" : "var(--muted)");
          l.setAttribute("font-weight", isMatch ? "700" : "500");
        });
        if (infoMap[key]) {
          if (readoutBg) readoutBg.textContent = infoMap[key].bg;
          if (readoutEn) readoutEn.textContent = infoMap[key].en;
        }
      });
    });

    const sizeInput = document.getElementById("typo-size");
    const trackInput = document.getElementById("typo-tracking");
    const leadInput = document.getElementById("typo-leading");
    const measureInput = document.getElementById("typo-measure");
    const sampleHeading = document.getElementById("typo-sample-heading");
    const sampleBody = document.getElementById("typo-sample-body");
    const sizeVal = document.getElementById("typo-size-val");
    const trackVal = document.getElementById("typo-tracking-val");
    const leadVal = document.getElementById("typo-leading-val");
    const measureVal = document.getElementById("typo-measure-val");

    function updateType() {
      if (!sizeInput || !sampleHeading) return;
      const sz = Number(sizeInput.value);
      const tr = Number(trackInput.value) / 1000;
      const ld = Number(leadInput.value) / 100;
      const ch = measureInput ? Number(measureInput.value) : 65;

      sampleHeading.style.fontSize = `${sz}px`;
      sampleHeading.style.letterSpacing = `${tr.toFixed(3)}em`;
      if (sampleBody) {
        sampleBody.style.lineHeight = ld.toFixed(2);
        sampleBody.style.maxWidth = `${ch}ch`;
      }
      if (sizeVal) sizeVal.textContent = `${sz} px`;
      if (trackVal) trackVal.textContent = `${tr >= 0 ? "+" : ""}${tr.toFixed(3)} em`;
      if (leadVal) leadVal.textContent = `${ld.toFixed(2)}`;
      if (measureVal) {
        const zone = ch < 45 ? "tight" : ch <= 75 ? "optimal" : "wide";
        measureVal.textContent = `${ch} ch (${zone})`;
      }
    }

    [sizeInput, trackInput, leadInput, measureInput].forEach((el) => {
      if (el) el.addEventListener("input", updateType);
    });
    updateType();
  }

  /* ------------------------------------------------------------------------
     3. LAB 2: TRUE GEOMETRIC CSS BOX MODEL + RESPONSIVE 12/8/4 GRID
     ------------------------------------------------------------------------ */
  function initLabBoxModel() {
    const mIn = document.getElementById("bm-margin-in");
    const bIn = document.getElementById("bm-border-in");
    const pIn = document.getElementById("bm-padding-in");
    const wIn = document.getElementById("bm-width-in");
    const sizingBtns = document.querySelectorAll("[data-box-sizing]");

    const elMargin = document.getElementById("bm-margin-box");
    const elBorder = document.getElementById("bm-border-box");
    const elPadding = document.getElementById("bm-padding-box");
    const elContent = document.getElementById("bm-content-box");
    const elMath = document.getElementById("bm-math-readout");

    let boxSizing = "border-box";

    function updateBox() {
      if (!mIn || !elMargin) return;
      const m = Number(mIn.value);
      const b = Number(bIn.value);
      const p = Number(pIn.value);
      const w = Number(wIn.value);

      const renderedBoxWidth = boxSizing === "border-box" ? w : w + 2 * p + 2 * b;
      const contentWidth = boxSizing === "border-box" ? Math.max(48, w - 2 * p - 2 * b) : w;
      const totalWithMargin = renderedBoxWidth + 2 * m;

      elMargin.style.padding = `${m}px`;
      elBorder.style.borderWidth = `${b}px`;
      elBorder.style.width = `${renderedBoxWidth}px`;
      elPadding.style.padding = `${p}px`;

      document.getElementById("bm-margin-val").textContent = `${m} px`;
      document.getElementById("bm-border-val").textContent = `${b} px`;
      document.getElementById("bm-padding-val").textContent = `${p} px`;
      document.getElementById("bm-width-val").textContent = `${w} px`;

      elContent.textContent = `content: ${contentWidth}px`;
      if (elMath) {
        elMath.textContent =
          `box-sizing: ${boxSizing} | Outer Box = ${renderedBoxWidth}px | Content = ${contentWidth}px | With Margin = ${totalWithMargin}px`;
      }
    }

    [mIn, bIn, pIn, wIn].forEach((el) => {
      if (el) el.addEventListener("input", updateBox);
    });

    sizingBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        boxSizing = btn.dataset.boxSizing;
        sizingBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateBox();
      });
    });
    updateBox();

    const bpBtns = document.querySelectorAll("[data-bp]");
    const gridColsEl = document.getElementById("grid-sim-cols");
    const gridSpecEl = document.getElementById("grid-sim-spec");

    const bpConfig = {
      desktop: { cols: 12, label: "Desktop 1440px | 12 cols | Gutter 24px | Hero 8 + 4 split" },
      tablet: { cols: 8, label: "Tablet 768px | 8 cols | Gutter 20px | Hero 5 + 3 split" },
      mobile: { cols: 4, label: "Mobile 390px | 4 cols | Gutter 16px | Stacked 4 / 4" }
    };

    function renderGridSim(key) {
      if (!gridColsEl || !bpConfig[key]) return;
      const cfg = bpConfig[key];
      gridColsEl.style.gridTemplateColumns = `repeat(${cfg.cols}, minmax(0, 1fr))`;
      gridColsEl.innerHTML = Array.from({ length: cfg.cols }, (_, i) =>
        `<div class="grid-sim-col">${i + 1}</div>`
      ).join("");
      if (gridSpecEl) gridSpecEl.textContent = cfg.label;
    }

    bpBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        bpBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderGridSim(btn.dataset.bp);
      });
    });
    renderGridSim("desktop");
  }

  /* ------------------------------------------------------------------------
     4. LAB 3: 60-30-10 MINI UI PREVIEW + EXACT W3C WCAG CONTRAST CALCULATOR
     ------------------------------------------------------------------------ */
  function initLabColor() {
    const fgPicker = document.getElementById("fg-color-picker");
    const fgHex = document.getElementById("fg-hex-input");
    const bgPicker = document.getElementById("bg-color-picker");
    const bgHex = document.getElementById("bg-hex-input");
    const preview = document.getElementById("contrast-preview");
    const previewSurface = document.getElementById("mini-ui-surface");
    const previewCta = document.getElementById("mini-ui-cta");

    const ratioOut = document.getElementById("wcag-ratio");
    const aaNormalOut = document.getElementById("wcag-aa-normal");
    const aaLargeOut = document.getElementById("wcag-aa-large");
    const aaaOut = document.getElementById("wcag-aaa");

    const presetBtns = document.querySelectorAll("[data-palette]");
    const bar60 = document.getElementById("ratio-60");
    const bar30 = document.getElementById("ratio-30");
    const bar10 = document.getElementById("ratio-10");

    const presets = {
      cobalt: { ground: "#F4F7FB", surface: "#FFFFFF", accent: "#1454E6", fg: "#0A1220", bg: "#F4F7FB" },
      carbon: { ground: "#0E1116", surface: "#1B222D", accent: "#4C82FF", fg: "#F4F5F7", bg: "#0E1116" },
      emerald: { ground: "#F2F7F4", surface: "#FFFFFF", accent: "#0F7A47", fg: "#0E1C14", bg: "#F2F7F4" },
      signal: { ground: "#F7F5F2", surface: "#FFFFFF", accent: "#C42527", fg: "#161412", bg: "#F7F5F2" }
    };

    function hexToRgb(hex) {
      const clean = hex.replace("#", "").trim();
      if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16)
      };
    }

    function relativeLuminance({ r, g, b }) {
      const [rs, gs, bs] = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    }

    function contrastRatio(hexA, hexB) {
      const rgbA = hexToRgb(hexA);
      const rgbB = hexToRgb(hexB);
      if (!rgbA || !rgbB) return null;
      const l1 = relativeLuminance(rgbA);
      const l2 = relativeLuminance(rgbB);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    function updateContrast(fg, bg) {
      const ratio = contrastRatio(fg, bg);
      if (!ratio || !preview) return;
      preview.style.color = fg;
      preview.style.backgroundColor = bg;
      ratioOut.textContent = `${ratio.toFixed(2)}:1`;

      const setBadge = (el, pass) => {
        el.textContent = pass ? "PASS" : "FAIL";
        el.className = `metric-val ${pass ? "badge-pass" : "badge-fail"}`;
      };
      setBadge(aaNormalOut, ratio >= 4.5);
      setBadge(aaLargeOut, ratio >= 3.0);
      setBadge(aaaOut, ratio >= 7.0);
    }

    if (fgPicker && bgPicker) {
      fgPicker.addEventListener("input", () => {
        fgHex.value = fgPicker.value.toUpperCase();
        updateContrast(fgPicker.value, bgPicker.value);
      });
      bgPicker.addEventListener("input", () => {
        bgHex.value = bgPicker.value.toUpperCase();
        updateContrast(fgPicker.value, bgPicker.value);
      });
      fgHex.addEventListener("input", () => {
        if (hexToRgb(fgHex.value)) {
          fgPicker.value = fgHex.value;
          updateContrast(fgHex.value, bgPicker.value);
        }
      });
      bgHex.addEventListener("input", () => {
        if (hexToRgb(bgHex.value)) {
          bgPicker.value = bgHex.value;
          updateContrast(fgPicker.value, bgHex.value);
        }
      });

      presetBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = presets[btn.dataset.palette];
          if (!p) return;
          presetBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          if (bar60) { bar60.style.backgroundColor = p.ground; bar60.style.color = p.fg; }
          if (bar30) { bar30.style.backgroundColor = p.surface; bar30.style.color = p.fg; }
          if (bar10) { bar10.style.backgroundColor = p.accent; bar10.style.color = "#FFFFFF"; }
          if (previewSurface) previewSurface.style.backgroundColor = p.surface;
          if (previewCta) { previewCta.style.backgroundColor = p.accent; previewCta.style.color = "#FFFFFF"; }

          fgPicker.value = p.fg;
          fgHex.value = p.fg;
          bgPicker.value = p.bg;
          bgHex.value = p.bg;
          updateContrast(p.fg, p.bg);
        });
      });

      updateContrast(fgPicker.value, bgPicker.value);
    }
  }

  /* ------------------------------------------------------------------------
     5. LAB 5: SEARCH PIPELINE + EXACT THRESHOLD CWV GAUGES
     ------------------------------------------------------------------------ */
  function initLabSearch() {
    const intentBtns = document.querySelectorAll("[data-intent]");
    const queryDisplay = document.getElementById("pipeline-query-display");
    const nodes = {
      seo: document.getElementById("pipe-seo-desc"),
      aio: document.getElementById("pipe-aio-desc"),
      geo: document.getElementById("pipe-geo-desc"),
      ceo: document.getElementById("pipe-ceo-desc")
    };

    const scenarios = {
      informational: {
        query: "Каква е разликата между RGB и CMYK при печат? / RGB vs CMYK for print",
        seo: "H1 + чист HTML + Schema FAQPage класират страницата органично в Топ 3.",
        aio: "Ясен отговор от 40 до 60 думи веднага под H2 вкарва страницата в Google AI Overview.",
        geo: "HTML таблица за сравнение + точни стандарти (Fogra39, 300 PPI) носят цитат в ChatGPT и Perplexity.",
        ceo: "Бързото визуално обяснение задържа читателя (SXO) и предлага полезен чеклист (CRO)."
      },
      commercial: {
        query: "Най-добра платформа за онлайн магазин 2026 / Best e-commerce platform comparison",
        seo: "Сравнителна страница (X срещу Y) с доказан опит (E-E-A-T) и зелени Core Web Vitals.",
        aio: "Google AI Overview синтезира плюсовете и минусите директно от структурираните списъци.",
        geo: "AI асистентите цитират конкретни числа, реални ценови диапазони и бранд споменавания.",
        ceo: "Ясен CTA за безплатна оценка превръща проучващия посетител в реално запитване (SXO + CRO)."
      },
      transactional: {
        query: "Изработка на уеб дизайн и SEO одит София / Web design & SEO studio Sofia",
        seo: "LocalBusiness JSON-LD + Google Business Profile + оптимизирана страница за услуга.",
        aio: "Локалният пакет проверява клиентските отзиви, контактите (NAP) и ясните услуги.",
        geo: "LLM препоръчва студиото заради консистентни Entity връзки (sameAs) и реални кейсове.",
        ceo: "Бърза форма с 3 полета и нула триене удвояват завършените заявки (CRO)."
      }
    };

    function applyScenario(key) {
      const s = scenarios[key];
      if (!s) return;
      if (queryDisplay) queryDisplay.textContent = s.query;
      if (nodes.seo) nodes.seo.textContent = s.seo;
      if (nodes.aio) nodes.aio.textContent = s.aio;
      if (nodes.geo) nodes.geo.textContent = s.geo;
      if (nodes.ceo) nodes.ceo.textContent = s.ceo;
    }

    intentBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        intentBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyScenario(btn.dataset.intent);
      });
    });
    applyScenario("informational");

    // Exact mathematical threshold mapping for Google Core Web Vitals
    const lcpIn = document.getElementById("cwv-lcp"); // 0..55 => 0.0..5.5s
    const inpIn = document.getElementById("cwv-inp"); // 0..700 => 0..700ms
    const clsIn = document.getElementById("cwv-cls"); // 0..40 => 0.00..0.40

    function updateCwv() {
      if (!lcpIn) return;
      const lcp = Number(lcpIn.value) / 10;
      const inp = Number(inpIn.value);
      const cls = Number(clsIn.value) / 100;

      const setMetric = (id, text, pct, state, label) => {
        document.getElementById(`${id}-val`).textContent = text;
        document.getElementById(`${id}-marker`).style.left = `${Math.min(99, Math.max(1, pct))}%`;
        const st = document.getElementById(`${id}-status`);
        st.textContent = label;
        st.className = `cwv-status ${state}`;
      };

      const lcpState = lcp <= 2.5 ? ["ok", "GOOD <= 2.5s"] : lcp <= 4.0 ? ["warn", "NEEDS WORK"] : ["bad", "POOR > 4.0s"];
      setMetric("lcp", `${lcp.toFixed(1)} s`, (lcp / 5.5) * 100, lcpState[0], lcpState[1]);

      const inpState = inp <= 200 ? ["ok", "GOOD <= 200ms"] : inp <= 500 ? ["warn", "NEEDS WORK"] : ["bad", "POOR > 500ms"];
      setMetric("inp", `${inp} ms`, (inp / 700) * 100, inpState[0], inpState[1]);

      const clsState = cls <= 0.1 ? ["ok", "GOOD <= 0.10"] : cls <= 0.25 ? ["warn", "NEEDS WORK"] : ["bad", "POOR > 0.25"];
      setMetric("cls", cls.toFixed(2), (cls / 0.4) * 100, clsState[0], clsState[1]);
    }

    [lcpIn, inpIn, clsIn].forEach((el) => {
      if (el) el.addEventListener("input", updateCwv);
    });
    updateCwv();
  }

  /* ------------------------------------------------------------------------
     6. LAB 6: FLEXBOX VS CSS GRID LIVE SANDBOX
     ------------------------------------------------------------------------ */
  function initLabFlexGrid() {
    const stage = document.getElementById("fg-stage");
    const gapIn = document.getElementById("fg-gap");
    const gapVal = document.getElementById("fg-gap-val");
    const cssOut = document.getElementById("fg-css-out");
    const modeBtns = document.querySelectorAll("[data-fg-mode]");
    if (!stage) return;

    let mode = "flex-between";

    function render() {
      const gap = gapIn ? Number(gapIn.value) : 16;
      if (gapVal) gapVal.textContent = `${gap} px`;
      stage.style.gap = `${gap}px`;
      stage.className = `fg-stage fg-${mode}`;
      const snippets = {
        "flex-between": `display: flex; justify-content: space-between; align-items: center; gap: ${gap}px;`,
        "flex-center": `display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: ${gap}px;`,
        "grid-bento": `display: grid; grid-template-columns: 7fr 5fr; gap: ${gap}px; /* Asymmetric 7+5 Bento */`,
        "grid-3": `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: ${gap}px;`
      };
      if (cssOut) cssOut.textContent = snippets[mode] || "";
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.fgMode;
        modeBtns.forEach((b) => {
          const a = b === btn;
          b.classList.toggle("is-active", a);
          b.setAttribute("aria-pressed", a ? "true" : "false");
        });
        render();
      });
    });
    if (gapIn) gapIn.addEventListener("input", render);
    render();
  }

  /* ------------------------------------------------------------------------
     7. LAB 7: EASING CURVES & MOTION TIMING RACE TRACK
     ------------------------------------------------------------------------ */
  function initLabMotion() {
    const replayBtn = document.getElementById("motion-replay-btn");
    const durIn = document.getElementById("motion-dur");
    const durVal = document.getElementById("motion-dur-val");
    const pucks = document.querySelectorAll(".motion-puck");
    if (!replayBtn || !pucks.length) return;

    let toggled = false;

    function trigger() {
      const ms = durIn ? Number(durIn.value) : 240;
      if (durVal) durVal.textContent = `${ms} ms`;
      toggled = !toggled;
      pucks.forEach((puck) => {
        puck.style.transitionDuration = `${ms}ms`;
        puck.classList.toggle("is-end", toggled);
      });
    }

    replayBtn.addEventListener("click", trigger);
    if (durIn) {
      durIn.addEventListener("input", () => {
        if (durVal) durVal.textContent = `${durIn.value} ms`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. LAB 8: VISUAL HIERARCHY & CRO BEFORE/AFTER TOGGLE
     ------------------------------------------------------------------------ */
  function initLabHierarchy() {
    const btns = document.querySelectorAll("[data-hier-mode]");
    const stage = document.getElementById("hier-stage");
    const note = document.getElementById("hier-note");
    if (!stage) return;

    let isAfter = false;
    function updateNote() {
      if (!note) return;
      const tr = window.CRAFT_T || ((_, f) => f);
      note.textContent = isAfter
        ? tr("lab8NoteAfter", "AFTER: Clear scale contrast, Von Restorff focal tier, 60-30-10 accent restraint, and scannable outcomes.")
        : tr("lab8NoteBefore", "BEFORE: Equal weights, competing borders, zero focal point: visitors freeze (Hick's Law) and leave.");
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        isAfter = btn.dataset.hierMode === "after";
        btns.forEach((b) => {
          const a = b === btn;
          b.classList.toggle("is-active", a);
          b.setAttribute("aria-pressed", a ? "true" : "false");
        });
        stage.classList.toggle("is-polished", isAfter);
        updateNote();
      });
    });
    document.addEventListener("craft:langchange", updateNote);
  }

  /* ------------------------------------------------------------------------
     9. LAB 9: LIVE OKLCH PALETTE & LIGHT/DARK TOKEN GENERATOR
     ------------------------------------------------------------------------ */
  function initLabOklch() {
    const hueIn = document.getElementById("oklch-hue");
    const chromaIn = document.getElementById("oklch-chroma");
    const hueVal = document.getElementById("oklch-hue-val");
    const chromaVal = document.getElementById("oklch-chroma-val");
    const swatches = document.getElementById("oklch-swatches");
    const cssOut = document.getElementById("oklch-css-out");
    const copyBtn = document.getElementById("oklch-copy-btn");
    if (!hueIn || !swatches) return;

    function renderOklch() {
      const h = Number(hueIn.value);
      const c = (Number(chromaIn.value) / 100).toFixed(2);
      if (hueVal) hueVal.textContent = `${h} deg`;
      if (chromaVal) chromaVal.textContent = c;

      const palette = [
        { name: "Paper", val: `oklch(0.97 0.01 ${h})`, fg: "#0a1220" },
        { name: "Surface", val: `oklch(0.99 0.004 ${h})`, fg: "#0a1220" },
        { name: "Accent", val: `oklch(0.62 ${c} ${h})`, fg: "#ffffff" },
        { name: "Accent Hover", val: `oklch(0.54 ${c} ${h})`, fg: "#ffffff" },
        { name: "Dark Canvas", val: `oklch(0.16 0.015 ${h})`, fg: "#f2f6fc" }
      ];

      swatches.innerHTML = palette.map((s) => `
        <div class="oklch-swatch" style="background:${s.val};color:${s.fg};">
          <span>${s.name}</span>
          <span style="opacity:0.8;">${s.val}</span>
        </div>
      `).join("");

      const snippet = `:root {\n  --ground: ${palette[0].val};\n  --surface: ${palette[1].val};\n  --accent: ${palette[2].val};\n  --accent-hover: ${palette[3].val};\n}\nhtml[data-theme="dark"] {\n  --ground: ${palette[4].val};\n  --surface: oklch(0.21 0.016 ${h});\n  --accent: oklch(0.68 ${c} ${h});\n}`;
      if (cssOut) cssOut.textContent = snippet;
    }

    hueIn.addEventListener("input", renderOklch);
    chromaIn.addEventListener("input", renderOklch);
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = cssOut ? cssOut.textContent : "";
        try { await navigator.clipboard.writeText(text); } catch (_) {}
        const tr = window.CRAFT_T || ((_, f) => f);
        copyBtn.textContent = tr("lab9Copied", "Copied CSS Tokens!");
        setTimeout(() => { copyBtn.textContent = tr("lab9Copy", "Copy Light & Dark CSS Tokens"); }, 1600);
      });
    }
    renderOklch();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLabTabs();
    initLabTypography();
    initLabBoxModel();
    initLabColor();
    initLabSearch();
    initLabFlexGrid();
    initLabMotion();
    initLabHierarchy();
    initLabOklch();
  });
})();
