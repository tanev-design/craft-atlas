/* ==========================================================================
   PLINTA GLOBAL SHELL — CTRL+K COMMAND PALETTE, MOBILE 5-SLOT THUMB DOCK,
   OFFLINE PWA SERVICE WORKER & UNIVERSAL QUICK-JUMP SEARCH
   ========================================================================== */

(function () {
  "use strict";

  const BASE = document.documentElement.getAttribute("data-base") || "";

  const STATIC_ITEMS = [
    { title: "Plinta Home & 9 Visual Labs", sub: "Atmospheric showcase, Launch Gate & 660-term encyclopedia", cat: "Page", url: BASE + "index.html" },
    { title: "Plinta Local Tools OS (47 Tools)", sub: "100% browser-local AI/LLM, Image, CSS, Dev, Crypto, Text, Audio & Invoice studios", cat: "OS", url: BASE + "tools.html" },
    { title: "Engineering Articles (EN + BG)", sub: "Local Qwen 4 35B-A3B on 12 GB GPU & Ground-Truth UI Verification via plinta-mcp", cat: "Articles", url: BASE + "articles.html" },
    { title: "Running Qwen 4 35B-A3B Locally on a 12 GB GPU", sub: "llama.cpp Vulkan lazy NVMe streaming: 378 -> 950 tok/s prefill & 12.7 -> 4.8 GB RAM", cat: "Article", url: BASE + "articles/01-qwen4-local-12gb-gpu.html" },
    { title: "Why AI Coding Agents Lie About UI", sub: "How plinta-mcp + Playwright + axe-core + anti-slop checks replace guesswork with proof", cat: "Article", url: BASE + "articles/02-why-ai-agents-lie-about-ui.html" },
    { title: "Design & Art History Museum + Sketching Lab", sub: "13 historical movements, Perspective & Chiaroscuro simulators, Rams & Vitruvius", cat: "History", url: BASE + "history.html" },
    { title: "Zero-to-God-Mode Animated Tutorial", sub: "10 interactive animated engineering steps + live Plinta skill router", cat: "Guide", url: BASE + "godmode.html" },
    { title: "30 Step-by-Step Production AI Prompts", sub: "Live-customizable blueprints for websites, Next.js, GSAP, 3D, Auth & SEO", cat: "Prompts", url: BASE + "prompts.html" },
    { title: "7-Phase Mastery Roadmap", sub: "Tracked self-study curriculum from newbie to production", cat: "Plan", url: BASE + "roadmap.html" },
    { title: "Install Plinta Viral AI Skill (SKILL.md)", sub: "npx skills add tanev-design/plinta — 13 auto-routed playbooks + plinta-mcp", cat: "Skill", url: BASE + "godmode.html#skill-router" }
  ];

  const TOOL_QUICK_LIST = [
    ["ai-vram", "Local LLM VRAM, RAM & KV-Cache Calc", "AI & LLM", "Dense & MoE GGUF presets (Qwen 4 35B-A3B, BgGPT 4) + llama-server flags"],
    ["ai-tokens", "Prompt Token, Context & Cost Estimator", "AI & LLM", "BPE tokens, context fill & 13K mega-prompt vs Plinta routing cost"],
    ["ai-mcp-schema", "MCP Schema & Prompt Injection Tester", "AI & LLM", "Validate MCP JSON Schema, scan tool poisoning & export Hermes/OpenClaw/Claude configs"],
    ["img-compress", "Image Compressor & Converter", "Image", "PNG / JPG / WebP live quality + pipe output"],
    ["img-resize", "Image Resizer & Cropper", "Image", "Exact px, % or 1:1 / 16:9 / OG 1200x630 crop"],
    ["img-filters", "12-Filter & Duotone Effects Studio", "Image", "Duotone, grain, sepia, vignette, blur, posterize"],
    ["img-bg", "Remove Solid / White Background", "Image", "Chroma tolerance knockout to transparent PNG"],
    ["img-mockup", "Device & Browser Mockup Studio", "Image", "macOS / browser / phone frame + 2x PNG export"],
    ["img-favicon", "Favicon & PWA App Icon Generator", "Image", "16/32/180/192/512 PNG icons + HTML tags"],
    ["img-palette", "Color & Palette Extractor from Image", "Image", "Extract dominant swatches + CSS variables"],
    ["img-exif", "Image Inspector & Metadata Stripper", "Image", "Inspect dimensions & strip EXIF/GPS safely"],
    ["img-watermark", "Image Watermark & Caption Studio", "Image", "Tiled or corner brand watermark overlay"],
    ["img-base64", "Image to Base64 / ASCII Art", "Image", "Data URI encoder & monochrome ASCII art"],
    ["css-color", "Color Picker, Harmonies & 50-950 Scale", "Design", "EyeDropper, OKLCH, Tailwind scale & lockable palettes"],
    ["css-gradient", "Gradient & Mesh Generator", "Design", "Linear, radial, conic + shareable URL preset"],
    ["css-surface", "Glass, Neumorphism & Neo-Brutalism Lab", "Design", "Live blur, tactile offset shadow & copy CSS"],
    ["css-shadow", "Layered Shadow & Concentric Radius Builder", "Design", "R_inner = R_outer - padding optical calculator"],
    ["css-clamp", "CSS clamp() Fluid Type & 8px Grid Math", "Design", "Zero-breakpoint fluid typography + Golden Ratio"],
    ["css-font", "Type Scale & Local Font Specimen Tester", "Design", "Drop local .woff2/.ttf font files to preview"],
    ["css-svg", "SVG Inspector, Optimizer & PNG Rasterizer", "Design", "Minify SVG paths & export 1x/2x/4x PNG"],
    ["css-pattern", "CSS Pattern, Noise Grain & Blob Studio", "Design", "Procedural geometric backgrounds & film grain"],
    ["css-social", "Social Banner & OG Image Maker (13 Presets)", "Design", "IG, X, LinkedIn, YouTube, OG 1200x630 PNG export"],
    ["css-cvd", "Color Blindness (CVD) Simulator", "Design", "Test Protanopia, Deuteranopia, Tritanopia live"],
    ["dev-json", "JSON Studio (Format / Tree / TS / CSV)", "Dev", "Beautify, minify, sort keys, JSON to TypeScript & CSV"],
    ["dev-regex", "Regex Live Tester & Replace Studio", "Dev", "Match highlights, capture groups & 12 presets"],
    ["dev-jwt", "JWT Decoder & Claims Inspector", "Dev", "Inspect header/payload/exp & alg:none checks"],
    ["dev-codeimg", "Code-to-Image Carbon Studio", "Dev", "Export crisp 2x syntax-framed code screenshots"],
    ["dev-play", "HTML / CSS / JS Sandboxed Playground", "Dev", "Instant live preview + console log output"],
    ["dev-diff", "Text & Code Side-by-Side Diff Checker", "Dev", "Highlight exact added & removed lines"],
    ["dev-encode", "Base64 / URL / HTML / Hex / Binary Studio", "Dev", "All common developer encodings in one panel"],
    ["dev-cron", "Cron Expression & Unix Timestamp Tool", "Dev", "Human-readable cron & epoch/ISO converter"],
    ["dev-ids", "UUID v4/v7, NanoID, SHA Hash & Commits", "Dev", "Web Crypto SHA-256/512 & Conventional Commits"],
    ["sec-pass", "CSPRNG Password & Passphrase Generator", "Security", "Web Crypto entropy bits & brute-force estimate"],
    ["sec-aes", "AES-256-GCM Local Text Encrypt / Decrypt", "Security", "Zero-server password-authenticated Web Crypto"],
    ["sec-headers", "CSP & HSTS Security Headers Generator", "Security", "Ready-to-paste Vercel & Cloudflare headers"],
    ["sec-redact", "PII Text Redactor (Emails / Cards / Keys)", "Security", "Auto-mask sensitive data before sharing with AI"],
    ["sec-privacy", "Privacy Center & Local Storage Inspector", "Security", "Live browser capability & storage wipe controls"],
    ["txt-md", "Markdown Live Editor, TOC & HTML Export", "Text", "Sanitized GFM preview + .md/.html download"],
    ["txt-stats", "Deep Word, Reading Time & Keyword Analyzer", "Text", "Words, chars, UTF-8 bytes & top 12 frequencies"],
    ["txt-case", "14-Mode Case & URL Slug Converter", "Text", "camelCase, snake_case, kebab-case, Title Case"],
    ["txt-clean", "Line Cleaner, Dedupe & URL/Email Extractor", "Text", "Sort, shuffle, remove blanks, strip HTML"],
    ["txt-qr", "Local QR Code & Wi-Fi / vCard Generator", "Text", "Pure local SVG/PNG QR with zero tracking"],
    ["biz-invoice", "Client-Side Invoice & Receipt PDF Builder", "Business", "Multi-currency, tax, drawn signature & Print/PDF"],
    ["biz-calc", "Unit, Aspect Ratio, DPI & Freelance Calc", "Utilities", "Instant conversions + print DPI & margin math"],
    ["med-timer", "Stopwatch, Countdown & Pomodoro Studio", "Utilities", "Space to pause + Web Audio chime alerts"],
    ["med-synth", "Web Audio Tone, Noise & Metronome Synth", "Media", "Sine/square, white/pink/brown noise + WAV export"],
    ["med-media", "Video Frame Grabber & Voice Recorder", "Media", "Capture crisp PNG video frames & record audio"]
  ];

  function buildSearchIndex() {
    const list = STATIC_ITEMS.slice();
    TOOL_QUICK_LIST.forEach(([id, title, cat, sub]) => {
      list.push({ title, sub, cat: `Tool · ${cat}`, url: `${BASE}tools.html#${id}` });
    });
    if (Array.isArray(window.CRAFT_DESIGN_HISTORY)) {
      window.CRAFT_DESIGN_HISTORY.forEach((era) => {
        list.push({ title: `${era.name} (${era.era})`, sub: `${era.origin} — ${era.eli5}`, cat: "History", url: `${BASE}history.html#${era.id}` });
      });
    }
    const termPools = [
      window.CRAFT_TERMS, window.CRAFT_AI_TERMS, window.CRAFT_EXPANDED_TERMS,
      window.CRAFT_DEEP_TERMS, window.CRAFT_2026_TERMS, window.CRAFT_STACK_TERMS,
      window.CRAFT_BACKEND_TERMS, window.CRAFT_DEVOPS_TERMS, window.CRAFT_AIENG_TERMS,
      window.CRAFT_ART_ARCH_TERMS
    ];
    termPools.forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((t) => {
        list.push({ title: t.en, sub: t.eli5En || t.defEn, cat: t.catLabelEn || "Term", url: `${BASE}index.html#encyclopedia`, query: t.en });
      });
    });
    return list;
  }

  function initCommandPalette() {
    const backdrop = document.createElement("div");
    backdrop.id = "plinta-cmdk";
    backdrop.className = "cmdk-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Plinta Command Palette");
    backdrop.innerHTML = `
      <div class="cmdk-dialog">
        <div class="cmdk-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="plinta-cmdk-input" class="cmdk-input" type="search" placeholder="Search 47 local tools, articles, 13 design eras, 660 terms, or commands..." autocomplete="off">
          <span class="cmdk-kbd">ESC</span>
        </div>
        <div id="plinta-cmdk-list" class="cmdk-list"></div>
        <div class="cmdk-foot">
          <span>↑↓ Navigate · Enter Open · 100% Local</span>
          <span id="plinta-cmdk-count">Plinta OS</span>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    const input = document.getElementById("plinta-cmdk-input");
    const listEl = document.getElementById("plinta-cmdk-list");
    const countEl = document.getElementById("plinta-cmdk-count");

    let index = [];
    let matches = [];
    let activeIdx = 0;

    function open() {
      index = buildSearchIndex();
      backdrop.classList.add("is-open");
      input.value = "";
      activeIdx = 0;
      render("");
      requestAnimationFrame(() => input.focus());
    }

    function close() {
      backdrop.classList.remove("is-open");
    }

    function escapeH(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function activate(item) {
      if (!item) return;
      close();
      if (item.query && window.location.pathname.endsWith("index.html") || (item.query && window.location.pathname === "/")) {
        const gs = document.getElementById("glossary-search");
        if (gs) {
          gs.value = item.query;
          gs.dispatchEvent(new Event("input", { bubbles: true }));
          const sec = document.getElementById("encyclopedia");
          if (sec) sec.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      if (item.url.startsWith("tools.html#") && window.location.pathname.endsWith("tools.html")) {
        window.location.hash = item.url.split("#")[1];
        return;
      }
      window.location.href = item.url;
    }

    function render(raw) {
      const q = (raw || "").trim().toLowerCase();
      matches = q
        ? index.filter((i) => `${i.title} ${i.sub} ${i.cat}`.toLowerCase().includes(q)).slice(0, 24)
        : index.slice(0, 14);
      if (activeIdx >= matches.length) activeIdx = 0;
      if (countEl) countEl.textContent = `${matches.length} shown · ${index.length} indexed`;

      if (!matches.length) {
        listEl.innerHTML = `<div style="padding:24px;text-align:center;color:var(--muted);font-size:13.5px;">No matching tool, era, or term for "${escapeH(raw)}".</div>`;
        return;
      }

      listEl.innerHTML = matches
        .map((m, idx) => `
          <button type="button" class="cmdk-item${idx === activeIdx ? " is-active" : ""}" data-cmdk-idx="${idx}">
            <span class="cmdk-item-main">
              <span class="cmdk-item-title">${escapeH(m.title)}</span>
              <span class="cmdk-item-sub">${escapeH(m.sub)}</span>
            </span>
            <span class="cmdk-cat-pill">${escapeH(m.cat)}</span>
          </button>`)
        .join("");
    }

    input.addEventListener("input", () => { activeIdx = 0; render(input.value); });
    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmdk-idx]");
      if (btn) activate(matches[Number(btn.dataset.cmdkIdx)]);
    });
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) close();
        else open();
        return;
      }
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % Math.max(1, matches.length);
        render(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + Math.max(1, matches.length)) % Math.max(1, matches.length);
        render(input.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        activate(matches[activeIdx]);
      }
    });

    window.PLINTA_OPEN_CMDK = open;
    document.querySelectorAll("[data-open-cmdk]").forEach((btn) => btn.addEventListener("click", open));
  }

  function injectHeaderCmdkAndMobileDock() {
    // Bind static Ctrl+K button (rendered in HTML to prevent ANY header layout shift on reload!)
    const existingBtn = document.getElementById("header-cmdk-trigger");
    if (existingBtn) {
      existingBtn.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
    } else {
      const controls = document.querySelector(".header-controls");
      if (controls) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "header-cmdk-trigger";
        btn.className = "header-cmdk-btn";
        btn.setAttribute("title", "Search everything (Ctrl+K)");
        btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="sr-only">Search everything </span><span>Ctrl K</span>`;
        btn.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
        controls.insertBefore(btn, controls.firstChild);
      }
    }

    // Inject Mobile 5-slot Fixed Bottom Thumb Dock across every page
    if (!document.getElementById("plinta-mobile-dock")) {
      const p = window.location.pathname;
      const isTools = p.endsWith("tools.html");
      const isArticles = p.endsWith("articles.html") || p.includes("/articles/");
      const isHistory = p.endsWith("history.html");
      const isHome = !isTools && !isArticles && !isHistory && !p.endsWith("godmode.html") && !p.endsWith("prompts.html") && !p.endsWith("roadmap.html");

      const dock = document.createElement("nav");
      dock.id = "plinta-mobile-dock";
      dock.className = "plinta-mobile-dock";
      dock.setAttribute("aria-label", "Mobile Quick Dock");
      dock.innerHTML = `
        <a href="${BASE}index.html" class="dock-item${isHome ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>
          <span>Home</span>
        </a>
        <a href="${BASE}tools.html" class="dock-item${isTools ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span>Tools</span>
        </a>
        <button type="button" class="dock-item dock-fab" id="dock-cmdk-btn" aria-label="Search everything">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Search</span>
        </button>
        <a href="${BASE}articles.html" class="dock-item${isArticles ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>
          <span>Articles</span>
        </a>
        <a href="${BASE}history.html" class="dock-item${isHistory ? " is-active" : ""}">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20h16"/><path d="M6 16h12"/><path d="M8 12V6h8v6"/></svg>
          <span>History</span>
        </a>`;
      document.body.appendChild(dock);
      const fab = document.getElementById("dock-cmdk-btn");
      if (fab) fab.addEventListener("click", () => window.PLINTA_OPEN_CMDK && window.PLINTA_OPEN_CMDK());
    }
  }

  function initPwaOffline() {
    if (!("serviceWorker" in navigator)) return;
    const isLocal = location.hostname === "127.0.0.1" || location.hostname === "localhost";
    if (isLocal) {
      // Drop async SW interception on localhost so F5 reloads hit Chromium's synchronous RAM cache with ZERO flash
      navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {});
      if (window.caches && caches.keys) {
        caches.keys().then((keys) => keys.filter((k) => k.startsWith("plinta-os-")).forEach((k) => caches.delete(k))).catch(() => {});
      }
      return;
    }
    if (location.protocol === "https:") {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.querySelectorAll("[data-install-pwa]").forEach((btn) => {
        btn.style.display = "inline-flex";
        btn.addEventListener("click", async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCommandPalette();
    injectHeaderCmdkAndMobileDock();
    initPwaOffline();
  });
})();
