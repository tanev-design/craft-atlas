/* ==========================================================================
   CRAFT ATLAS — ZERO-TO-GOD-MODE INTERACTIVE ANIMATED TUTORIAL ENGINE
   Powers all 10 live interactive steps + XP tracker + Auto-Routing Skill Sim
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_GM = "craftAtlasGodModeStepsV1";

  function initProgressAndLevels() {
    const levelBtns = document.querySelectorAll("[data-gm-level]");
    const chapters = document.querySelectorAll(".gm-chapter");
    const doneBtns = document.querySelectorAll("[data-gm-done]");
    const xpFill = document.getElementById("gm-xp-fill");
    const xpText = document.getElementById("gm-xp-text");
    const xpRank = document.getElementById("gm-xp-rank");

    let mastered = new Set(JSON.parse(localStorage.getItem(STORAGE_GM) || "[]"));

    function updateXp() {
      const total = doneBtns.length || 10;
      const count = mastered.size;
      const pct = Math.round((count / total) * 100);
      if (xpFill) xpFill.style.width = `${pct}%`;
      if (xpText) xpText.textContent = `${count}/${total} (${pct}%)`;
      if (xpRank) {
        const rank =
          count >= 10 ? "GOD-MODE ARCHITECT" :
          count >= 7 ? "SENIOR ENGINEER" :
          count >= 4 ? "MID-LEVEL BUILDER" :
          count >= 1 ? "JUNIOR EXPLORER" : "START YOUR JOURNEY";
        xpRank.textContent = rank;
      }
      doneBtns.forEach((btn) => {
        const on = mastered.has(btn.dataset.gmDone);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.textContent = on ? "Completed" : "Mark Step Mastered";
        const ch = btn.closest(".gm-chapter");
        if (ch) ch.classList.toggle("is-mastered", on);
      });
    }

    doneBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gmDone;
        if (mastered.has(id)) mastered.delete(id);
        else mastered.add(id);
        try { localStorage.setItem(STORAGE_GM, JSON.stringify(Array.from(mastered))); } catch (_) {}
        updateXp();
      });
    });

    levelBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lvl = btn.dataset.gmLevel;
        levelBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        let firstMatch = null;
        chapters.forEach((ch) => {
          const match = lvl === "all" || ch.dataset.level === lvl;
          ch.classList.toggle("is-highlighted", lvl !== "all" && match);
          if (match && !firstMatch && lvl !== "all") firstMatch = ch;
        });
        if (firstMatch) firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    updateXp();
  }

  /* STEP 01: Live Animated Internet Packet Flow */
  function initStep1Packet() {
    const btn = document.getElementById("gm1-send");
    const dot = document.getElementById("gm1-dot");
    const log = document.getElementById("gm1-log");
    const nodes = Array.from(document.querySelectorAll("#gm1-track .packet-node"));
    if (!btn || !nodes.length) return;

    let timerIds = [];
    const steps = [
      { idx: 0, left: "8%", msg: "1/5 Browser: You click a URL. Browser prepares an HTTPS GET request." },
      { idx: 1, left: "28%", msg: "2/5 DNS + TLS (18ms): Domain resolves to an IP address & encrypts connection via TLS 1.3." },
      { idx: 2, left: "49%", msg: "3/5 Edge CDN (32ms): Static files & cached HTML respond near the user immediately." },
      { idx: 3, left: "70%", msg: "4/5 API Server (68ms): Validates input (Zod), checks Auth, queries database safely." },
      { idx: 4, left: "90%", msg: "5/5 Postgres DB -> Response (94ms): Indexed query returns rows -> Browser paints UI!" }
    ];

    btn.addEventListener("click", () => {
      timerIds.forEach(clearTimeout);
      timerIds = [];
      nodes.forEach((n) => n.classList.remove("is-lit"));
      if (dot) dot.classList.add("is-running");

      steps.forEach((s, i) => {
        const tid = setTimeout(() => {
          nodes.forEach((n, ni) => n.classList.toggle("is-lit", ni <= s.idx));
          if (dot) dot.style.left = s.left;
          if (log) log.textContent = s.msg;
          if (i === steps.length - 1 && dot) {
            setTimeout(() => dot.classList.remove("is-running"), 450);
          }
        }, i * 480);
        timerIds.push(tid);
      });
    });
  }

  /* STEP 02: 3-Layer Web Mental Model (HTML + CSS + JS) */
  function initStep2Layers() {
    const box = document.getElementById("gm2-demo");
    const btnCss = document.getElementById("gm2-css");
    const btnJs = document.getElementById("gm2-js");
    const actionBtn = document.getElementById("gm2-action");
    const log = document.getElementById("gm2-log");
    if (!box) return;

    let cssOn = true;
    let jsOn = true;
    let clicks = 0;

    function sync() {
      box.classList.toggle("no-css", !cssOn);
      if (btnCss) btnCss.setAttribute("aria-pressed", cssOn ? "true" : "false");
      if (btnJs) btnJs.setAttribute("aria-pressed", jsOn ? "true" : "false");
      if (log) {
        log.textContent = !cssOn && !jsOn
          ? "Raw HTML only: structure exists, zero visual polish, button cannot react."
          : !cssOn
          ? "HTML + JS (No CSS): clicks work, but raw browser defaults look broken."
          : !jsOn
          ? "HTML + CSS (No JS): looks crisp, but clicking the button does nothing."
          : `HTML + CSS + JS active! Click count = ${clicks}. All 3 layers working together.`;
      }
    }

    if (btnCss) btnCss.addEventListener("click", () => { cssOn = !cssOn; sync(); });
    if (btnJs) btnJs.addEventListener("click", () => { jsOn = !jsOn; sync(); });
    if (actionBtn) {
      actionBtn.addEventListener("click", () => {
        if (!jsOn) {
          if (log) log.textContent = "JavaScript layer is OFF — click ignored! Turn JS ON to make UI interactive.";
          return;
        }
        clicks++;
        actionBtn.textContent = `Liked (${clicks})`;
        sync();
      });
    }
    sync();
  }

  /* STEP 03: Git Time Machine Visualizer */
  function initStep3Git() {
    const svg = document.getElementById("gm3-svg");
    const log = document.getElementById("gm3-log");
    const btnCommit = document.getElementById("gm3-commit");
    const btnBreak = document.getElementById("gm3-break");
    const btnRollback = document.getElementById("gm3-rollback");
    if (!svg) return;

    let history = [
      { id: "c1", label: "init", ok: true },
      { id: "c2", label: "hero", ok: true },
      { id: "c3", label: "auth", ok: true }
    ];

    function draw() {
      const gap = 82;
      const startX = 48;
      const y = 76;
      let lines = "";
      let nodes = "";
      history.forEach((h, i) => {
        const x = startX + i * gap;
        if (i > 0) {
          const px = startX + (i - 1) * gap;
          lines += `<line x1="${px}" y1="${y}" x2="${x}" y2="${y}" stroke="${h.ok ? "var(--ember)" : "var(--signal-bad)"}" stroke-width="3"/>`;
        }
        const fill = h.ok ? (i === history.length - 1 ? "var(--ember)" : "var(--signal-ok)") : "var(--signal-bad)";
        nodes += `<circle cx="${x}" cy="${y}" r="14" fill="${fill}"/>`;
        nodes += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#ffffff">${h.id}</text>`;
        nodes += `<text x="${x}" y="${y + 34}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--muted)">${h.label}</text>`;
      });
      svg.innerHTML = lines + nodes;
    }

    if (btnCommit) {
      btnCommit.addEventListener("click", () => {
        if (history.length >= 6) history = history.slice(0, 3);
        const n = history.length + 1;
        history.push({ id: `c${n}`, label: `feat-${n}`, ok: true });
        if (log) log.textContent = `git commit -m "feat: safe checkpoint c${n}" -> Saved cleanly!`;
        draw();
      });
    }
    if (btnBreak) {
      btnBreak.addEventListener("click", () => {
        if (history.length >= 6) history.pop();
        history.push({ id: "BAD", label: "broken", ok: false });
        if (log) log.textContent = "Oops! An AI refactor broke the layout. Click 'Rollback' to travel back 1 commit instantly.";
        draw();
      });
    }
    if (btnRollback) {
      btnRollback.addEventListener("click", () => {
        if (history.length > 1) history.pop();
        if (log) log.textContent = `git reset --hard HEAD~1 -> Safely restored to ${history[history.length - 1].id}! Zero lost work.`;
        draw();
      });
    }
    draw();
  }

  /* STEP 04: Visual Craft Level Morph */
  function initStep4Craft() {
    const slider = document.getElementById("gm4-slider");
    const card = document.getElementById("gm4-card");
    const log = document.getElementById("gm4-log");
    if (!slider || !card) return;

    const labels = [
      "Level 0 (Raw): Harsh 2px border, tight padding, zero rhythm.",
      "Level 1 (+8px Spacing): Consistent padding & calm border immediately relieve visual tension.",
      "Level 2 (+Tokens & Shadows): Concentric radii, tinted shadow & clear type scale create gallery calm.",
      "Level 3 (Production Polish): Crisp cobalt focus accent, tabular metrics & 60fps tactile feel!"
    ];

    function update() {
      const v = Number(slider.value);
      card.className = `craft-morph-card${v > 0 ? ` lvl-${v}` : ""}`;
      if (log) log.textContent = labels[v] || labels[0];
    }
    slider.addEventListener("input", update);
    update();
  }

  /* STEP 05: Cache vs Direct DB Speed Race */
  function initStep5Cache() {
    const btn = document.getElementById("gm5-race");
    const barCache = document.getElementById("gm5-bar-cache");
    const barDb = document.getElementById("gm5-bar-db");
    const log = document.getElementById("gm5-log");
    if (!btn || !barCache || !barDb) return;

    btn.addEventListener("click", () => {
      barCache.style.transitionDuration = "0ms";
      barDb.style.transitionDuration = "0ms";
      barCache.style.width = "4%";
      barDb.style.width = "4%";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          barCache.style.transitionDuration = "180ms";
          barDb.style.transitionDuration = "1250ms";
          barCache.style.width = "100%";
          barDb.style.width = "100%";
          if (log) log.textContent = "Redis / Edge Cache HIT: 12ms! Unindexed DB Query: 340ms (28x slower!). Cache hot reads, invalidate on write.";
        });
      });
    });
  }

  /* STEP 06: Interactive Security Shield Arena */
  function initStep6Security() {
    const btns = document.querySelectorAll("[data-gm6-atk]");
    const atkNode = document.getElementById("gm6-atk");
    const defNode = document.getElementById("gm6-def");
    const shield = document.getElementById("gm6-shield");
    const log = document.getElementById("gm6-log");
    if (!btns.length) return;

    const map = {
      sqli: { a: "' OR 1=1 --", d: "Parameterized SQL", m: "BLOCKED SQL Injection: Parameterized queries treat user input strictly as data, never executable SQL." },
      xss: { a: "<script>steal()</script>", d: "CSP + Escaping", m: "BLOCKED XSS: Escaping output + strict Content-Security-Policy prevent injected scripts from running." },
      idor: { a: "GET /orders/other_user", d: "Postgres RLS", m: "BLOCKED IDOR: Supabase Row Level Security enforces (select auth.uid()) = user_id inside Postgres itself." },
      webhook: { a: "Fake Stripe POST", d: "HMAC Signature", m: "BLOCKED Spoofed Webhook: stripe.webhooks.constructEvent() rejects any unsigned payload with HTTP 400." }
    };

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const info = map[btn.dataset.gm6Atk];
        if (!info) return;
        if (atkNode) atkNode.textContent = info.a;
        if (defNode) defNode.textContent = info.d;
        if (log) log.textContent = info.m;
        if (shield) {
          shield.classList.add("is-blocking");
          setTimeout(() => shield.classList.remove("is-blocking"), 420);
        }
      });
    });
  }

  /* STEP 07: Senior 5-Step Debugging Loop */
  function initStep7Debug() {
    const steps = Array.from(document.querySelectorAll("#gm7-pipe .pipe-step"));
    const log = document.getElementById("gm7-log");
    if (!steps.length) return;

    const notes = [
      "1. REPRODUCE: Trigger the bug on demand with exact URL, viewport, and input. Never guess blindly.",
      "2. READ SIGNAL: Read the first real error line in Console / Stack Trace / Network status code.",
      "3. BINARY SEARCH: Cut the system in half (frontend vs API vs DB, or git bisect) to pinpoint the exact file.",
      "4. FIX ROOT CAUSE: Fix the broken invariant cleanly — never slap setTimeout or !important on a symptom.",
      "5. VERIFY & GUARD: Run syntax/type/build checks and add a test so that bug never returns."
    ];

    steps.forEach((el, idx) => {
      el.addEventListener("click", () => {
        steps.forEach((s, i) => {
          s.classList.toggle("is-passed", i < idx);
          s.classList.toggle("is-active", i === idx);
        });
        if (log) log.textContent = notes[idx];
      });
    });
  }

  /* STEP 08: Animated CI/CD Pipeline Runner */
  function initStep8Cicd() {
    const btn = document.getElementById("gm8-deploy");
    const steps = Array.from(document.querySelectorAll("#gm8-pipe .pipe-step"));
    const log = document.getElementById("gm8-log");
    if (!btn || !steps.length) return;

    let timers = [];
    const msgs = [
      "Stage 1: Git push received on PR branch...",
      "Stage 2: Lint, TypeScript strict & syntax checks PASSED.",
      "Stage 3: Playwright 390px/1440px & unit tests PASSED.",
      "Stage 4: Isolated Preview URL built for review.",
      "Stage 5: Atomic Zero-Downtime Edge Deploy LIVE + HTTPS + Monitoring active!"
    ];

    btn.addEventListener("click", () => {
      timers.forEach(clearTimeout);
      timers = [];
      steps.forEach((s) => s.classList.remove("is-active", "is-passed"));
      steps.forEach((el, idx) => {
        timers.push(setTimeout(() => {
          steps.forEach((s, i) => {
            s.classList.toggle("is-passed", i < idx);
            s.classList.toggle("is-active", i === idx);
          });
          if (log) log.textContent = msgs[idx];
          if (idx === steps.length - 1) {
            setTimeout(() => {
              el.classList.remove("is-active");
              el.classList.add("is-passed");
            }, 350);
          }
        }, idx * 450));
      });
    });
  }

  /* STEP 09: Context Rot vs Progressive Disclosure Comparison */
  function initStep9Ai() {
    const btns = document.querySelectorAll("[data-gm9-mode]");
    const bar = document.getElementById("gm9-bar");
    const log = document.getElementById("gm9-log");
    if (!btns.length || !bar) return;

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const good = btn.dataset.gm9Mode === "modular";
        btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        bar.style.width = good ? "18%" : "94%";
        bar.style.background = good ? "#34d399" : "#f87171";
        if (log) {
          log.textContent = good
            ? "AUTO-ROUTED SKILL: Loads only 18% context (39-line router + 1-2 needed playbooks). Sharp focus, fast responses, zero rule collisions."
            : "MONOLITHIC PROMPT DUMP: 94% context filled with unrelated rules before work starts -> Context Rot, missed instructions, slow & expensive!";
        }
      });
    });
  }

  /* STEP 10: LIVE AUTO-ROUTING CRAFT-GODMODE SKILL SIMULATOR */
  function initStep10Router() {
    const input = document.getElementById("gm10-input");
    const mods = Array.from(document.querySelectorAll(".router-mod"));
    const presets = document.querySelectorAll("[data-gm10-preset]");
    const loadedOut = document.getElementById("gm10-loaded");
    const savedOut = document.getElementById("gm10-saved");
    const copyPromptBtn = document.getElementById("gm10-copy-prompt");
    if (!input || !mods.length) return;

    const rules = [
      { id: "m1", keys: /art|history|bauhaus|swiss|brutalis|wabi|deco|nouveau|memphis|sketch|perspective|chiaroscuro|architect|editorial|style|brand|gallery/i },
      { id: "m2", keys: /design|website|landing|hero|color|palette|oklch|font|typo|dark|light|theme|mobile|390|ui|ux|layout|redesign|portfolio|wcag|card|footer/i },
      { id: "m3", keys: /animat|motion|scroll|gsap|lenis|framer|3d|three|webgl|shader|glb|blender|hover|micro-inter|transition|splittext|flip/i },
      { id: "m4", keys: /next|react|tailwind|astro|shadcn|radix|ssr|rsc|hydration|app router|component|vue|svelte/i },
      { id: "m5", keys: /backend|api|database|db|postgres|sql|redis|cache|queue|stripe|payment|checkout|subscription|webhook|email|resend|form|scale|slow query|n\+1/i },
      { id: "m6", keys: /auth|login|signup|supabase|rls|security|cors|csp|hsts|header|owasp|hack|xss|sql inject|rate limit|secret|env|permission|role/i },
      { id: "m7", keys: /seo|aio|geo|google|rank|chatgpt|perplexity|schema|json-ld|sitemap|robots|llms|open graph|meta|citation|search/i },
      { id: "m8", keys: /bug|fix|error|crash|debug|slow|speed|lcp|inp|cls|vitals|flash|fouc|flicker|memory leak|broken|overflow|trace/i },
      { id: "m9", keys: /test|playwright|ci|cd|github action|deploy|vercel|cloudflare|dns|ssl|domain|launch|ship|production|backup|monitor|rollback/i },
      { id: "m10", keys: /local|offline|pwa|service worker|canvas|crypto|audio|pdf|compress|tool|generator|calculator|converter|client-side|dropzone/i },
      { id: "m11", keys: /copy|headline|i18n|translat|language|locale|rtl|slop|tone|voice|readme/i },
      { id: "m12", keys: /audit|polish|bolder|quieter|harden|optimize|teach|critique|review|eli5|newbie|beginner|tutorial/i }
    ];

    function routePrompt() {
      const q = (input.value || "").trim();
      let matched = rules.filter((r) => r.keys.test(q)).map((r) => r.id);
      if (!matched.length && q.length > 0) matched = ["m2", "m8"];
      if (!q.length) matched = ["m1", "m2", "m7"];
      if (matched.length > 3) matched = matched.slice(0, 3); // Progressive disclosure cap per phase!

      mods.forEach((m) => m.classList.toggle("is-loaded", matched.includes(m.dataset.modId)));

      const pctSaved = Math.round(((12 - matched.length) / 12) * 100);
      if (loadedOut) loadedOut.textContent = `${matched.length} / 12 Playbooks Activated`;
      if (savedOut) savedOut.textContent = `~${pctSaved}% Context Tokens Saved`;
    }

    input.addEventListener("input", routePrompt);
    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.gm10Preset;
        routePrompt();
      });
    });

    if (copyPromptBtn) {
      copyPromptBtn.addEventListener("click", async () => {
        const promptText = `Use the plinta skill. Auto-detect my workspace stack, load ONLY the matching playbooks from skills/plinta/references/, execute cleanly, and run scripts/gate.mjs to verify: "${input.value.trim() || "Build a fast, modern production website inspired by Swiss International grids with zero-FOUC dark/light theme and SEO"}"`;
        try { await navigator.clipboard.writeText(promptText); } catch (_) {}
        const prev = copyPromptBtn.textContent;
        copyPromptBtn.textContent = "Copied Universal Skill Prompt!";
        setTimeout(() => { copyPromptBtn.textContent = prev; }, 1800);
      });
    }

    routePrompt();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initProgressAndLevels();
    initStep1Packet();
    initStep2Layers();
    initStep3Git();
    initStep4Craft();
    initStep5Cache();
    initStep6Security();
    initStep7Debug();
    initStep8Cicd();
    initStep9Ai();
    initStep10Router();
  });
})();
