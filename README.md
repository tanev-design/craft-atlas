# Craft Atlas

**Free, open-source 14-language full-stack visual hub: 550 craft & senior engineering terms with 3-second ELI5 analogies, a 10-step animated Zero-to-God-Mode tutorial, 9 interactive visual laboratories, an Interactive Production Launch Gate, 30 live-customizable production AI prompts, 7-phase curriculum, and the open-source `craft-godmode` auto-routing Agent Skill.**

Styled in a **Mineral Paper + Glacial Cobalt Horizon** design language with a **Zero-FOUC Abyssal Blueprint Dark Theme** across every page. Built so total beginners, juniors, and senior builders alike can master modern design, full-stack engineering, security, AI agents, and production shipping for free.

---

## What Is Inside

- **Zero-to-God-Mode Animated Tutorial (`godmode.html`)**
  - 10 live interactive visual tutorials covering how the internet works (animated packet simulator), HTML/CSS/JS layers, Git commit & rollback graph, Visual Craft morph slider, Redis Cache vs. Postgres DB speed race, interactive Security Attack Defense Arena (SQLi, XSS, IDOR, Fake Stripe), 5-Step Senior Debugging Loop, animated CI/CD pipeline runner, Context Rot vs. Progressive Disclosure, and a live `craft-godmode` Auto-Routing Simulator.
  - Built-in Experience Level Selector (`All`, `Total Newbie`, `Junior -> Mid`, `Senior / God-Mode`) + localStorage XP tracker.
- **Open-Source Auto-Routing Skill (`skills/craft-godmode/`)**
  - A unique 3-tier Progressive Disclosure Agent Skill (`SKILL.md` 39-line router + 8 focused on-demand engineering playbooks in `references/01-*.md`..`08-*.md`).
  - Users write one plain-English prompt and the agent auto-detects the stack and loads ONLY the 1–3 exact playbooks needed, saving 65–88% context tokens and preventing Context Rot.
  - Compatible with Antigravity, Claude Code, Cursor, Codex, Windsurf, and any Agent Skills-compatible coding assistant.
- **550-Term Full-Stack & Design Encyclopedia (`index.html#encyclopedia`)**
  - Covers 11 disciplines: **Backend & Systems**, **Security, Git & DevOps**, **AI Engineering & Senior Mindset**, **Next.js / GSAP / 3D**, **Graphic Design**, **Web & Motion**, **UI / UX & CRO**, **Technical SEO**, **AIO / GEO / CEO**, **Production & AI**, and **Workspace / ICM**.
  - Features **3-second plain-English & Bulgarian ELI5 analogies ("Think of it like...")** and **Experience Level filters (`Newbie`, `Junior`, `Senior`)**.
- **Zero-FOUC Light & Abyssal Blueprint Dark Theme Engine**
  - Synchronous `<head>` boot script + `pageshow` (`bfcache`) + multi-tab `storage` sync + theme-native SVGs across every page (`index.html`, `godmode.html`, `prompts.html`, `roadmap.html`, `404.html`).
- **9 Interactive Visual Laboratories (`index.html#labs`)**
  1. Typography Anatomy & Print Prepress
  2. CSS Box Model & Responsive Grid
  3. 60-30-10 Color Balance & WCAG 2.2 Contrast
  4. Gestalt Psychology, Fitts's Law & Design Tokens
  5. SEO -> AIO -> GEO -> CEO/SXO & Core Web Vitals
  6. Flexbox vs. CSS Grid Sandbox
  7. Easing Curves & Motion Race Track
  8. Visual Hierarchy & CRO Before/After
  9. Live OKLCH Palette & Light/Dark Token Generator
- **Interactive Production Launch Gate (`index.html#launch-gate`)**
  - 16 pre-launch engineering checks with live Readiness Score (`0-100%`) and 1-click **"Copy AI Fix Prompt for Unchecked Gates"**.
- **30 Step-by-Step Production Website Prompts (`prompts.html`)**
  - Organized across 7 workflow stages with a **Live Project Variable Customizer** (`[PROJECT]`, `[NICHE]`, `[AUDIENCE]`, `[MOOD]`).
- **14 Languages + 7-Phase Curriculum (`roadmap.html`)**
  - Default `EN`, plus `BG`, `DE`, `ES`, `FR`, `IT`, `PT`, `NL`, `PL`, `TR`, `EL`, `RO`, `UK`, `JA` with crisp inline SVG flags.

---

## Install the `craft-godmode` Skill

Copy `skills/craft-godmode/` into your agent's global skills folder (e.g. `~/.gemini/config/skills/craft-godmode/`, `~/.claude/skills/craft-godmode/`, or `.cursor/skills/craft-godmode/`), or read [skills/craft-godmode/README.md](skills/craft-godmode/README.md).

---

## Run Locally (Zero Build Step)

```bash
npx serve . -p 4400
# or
python -m http.server 4400
```

Then open `http://127.0.0.1:4400/` or `http://127.0.0.1:4400/godmode.html`.

---

## Enabling Optional Donation Links

Edit `js/config.js` (`window.CRAFT_CONFIG.donations`). Empty strings stay hidden automatically so no broken links ever appear.

---

## Contributing & License

Pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Released under the [MIT License](LICENSE).
