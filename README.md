<p align="center">
  <img src="assets/plinta/hero-plinth.jpg" alt="Plinta — Sculptural mineral plinth with cobalt light prism" width="100%" />
</p>

<h1 align="center">Plinta</h1>

<p align="center">
  <strong>The universal local-first browser OS (47 tools incl. Local AI/LLM), bilingual engineering articles, Design &amp; Art History Museum, 660-term craft &amp; dev encyclopedia, animated engineering school, and progressive-disclosure AI Agent Skill paired with <code>plinta-mcp</code>.</strong>
</p>

<p align="center">
  <a href="#install-the-plinta-ai-skill">Install Skill (1 Command)</a> &bull;
  <a href="#ground-truth-verification-via-plinta-mcp">plinta-mcp</a> &bull;
  <a href="#47-zero-upload-browser-local-tools-toolshtml">47 Local Tools OS</a> &bull;
  <a href="#bilingual-engineering-articles-articleshtml">Engineering Articles</a> &bull;
  <a href="#design--art-history-museum-historyhtml">Design History Museum</a> &bull;
  <a href="#run-locally-or-install-as-offline-pwa">Offline PWA</a>
</p>

---

## Why Plinta Exists

Designers, artists, architects, and developers bounce across **50 paywalled utility sites**, **15 fragmented AI coding skills**, and bloated mega-prompts that hallucinate *"looks great"* on broken layouts.

**Plinta** (*from the architectural plinth, the solid bedrock every structure stands on*) unifies **all of it** into one free, MIT-licensed, offline-installable workspace that runs **100% locally in your browser** (zero uploads, zero accounts, zero tracking), paired with an auto-routing Agent Skill (`SKILL.md`, 13 focused playbooks) and the deterministic **`plinta-mcp`** Ground-Truth Workbench (`Route -> Build -> Verify`).

---

## Install the `plinta` AI Skill

Works out of the box with **Antigravity, Claude Code, Cursor, Codex CLI, Windsurf, GitHub Copilot, Hermes Agent, and OpenCode**.

```bash
# Option 1: Open Agent Skills CLI (skills.sh)
npx skills add tanev-design/plinta

# Option 2: Claude Code Plugin Marketplace
/plugin marketplace add tanev-design/plinta

# Option 3: Local one-liner (installs across all 5 agent folders at once)
# macOS / Linux:
./install.sh
# Windows PowerShell:
.\install.ps1
```

### How Plinta Auto-Routing Beats Giant Mega-Prompts

Instead of dumping 13,000+ conflicting tokens into every chat, Plinta's **<60-line router (`SKILL.md`)** + **zero-dependency deterministic router (`scripts/route.mjs`)** detects your workspace stack and loads **ONLY the 1-3 exact playbooks needed** from `skills/plinta/references/`, saving **77-92% context tokens** and preventing Context Rot.

| Playbook (`skills/plinta/references/`) | Auto-Loads When Prompt Involves... |
| :--- | :--- |
| `01-art-direction-and-history.md` | Bauhaus, Swiss Grid, Brutalism, Wabi-Sabi, Art Deco, composition, zero-face bespoke visuals |
| `02-design-systems-and-ui.md` | OKLCH 60-30-10 tokens, concentric radii, zero-FOUC dark/light theme, WCAG 2.2 AA, 390px mobile |
| `03-motion-and-3d.md` | 60fps GPU motion, GSAP ScrollTrigger/SplitText/Flip, Lenis, Three.js / R3F Draco + KTX2 |
| `04-frontend-frameworks.md` | Next.js App Router, React RSC, Astro Islands, Tailwind v4 `@theme`, shadcn/Radix |
| `05-backend-and-databases.md` | REST/GraphQL, Zod validation, Postgres B-tree indexing, N+1 elimination, Redis, queues, Stripe webhooks |
| `06-security-and-auth.md` | AuthN/AuthZ, OAuth 2.0 PKCE, Supabase RLS, OWASP Top 10, CSP/HSTS headers, zero secret leakage |
| `07-seo-aio-geo.md` | Technical SEO, Answer-First AIO/GEO, connected JSON-LD `@graph`, AI bot rules, `/llms.txt` |
| `08-debugging-and-perf.md` | 5-step binary-search debugging, Core Web Vitals (`LCP <= 1.8s`, `INP <= 200ms`, `CLS = 0.00`) |
| `09-testing-and-launch.md` | Playwright E2E (1440px + 390px), GitHub Actions CI/CD, Docker, zero-downtime deploy |
| `10-local-first-web-tools.md` | Browser-local Canvas, Web Crypto, Web Audio, IndexedDB, cross-tool piping, offline PWA |
| `11-copywriting-and-i18n.md` | Crisp human copy, anti-slop prose guardrails, multi-language parity, RTL logical CSS |
| `12-routing-and-modes.md` | Explicit steering modes: `build`, `audit`, `polish`, `bolder`, `quieter`, `harden`, `optimize`, `teach`, `ship` |
| `13-motion-editorial-anti-slop.md` | Motion-first editorial craft, single-clock GPU motion, kinetic hero type, scroll choreography, anti-slop guardrails, `prefers-reduced-motion`, live browser QA |

### Ground-Truth Verification via `plinta-mcp`

Pair the Plinta skill with the modular **`plinta-mcp`** server (`--modules=verify,llm,craft` + optional `bg`) so agents verify rendered reality instead of guessing from code:

- **`verify` module:** `plinta_gate` (static `<200ms` gate) + `plinta_verify_page` (Playwright `1440x900` & `390x844` overflow, console/network errors, `axe-core` WCAG 2.2 AA contrast & a11y, anti-slop checks, screenshots).
- **`llm` module:** `plinta_hardware_fit` (Dense/MoE GGUF VRAM & KV-cache planner), `plinta_llm_probe` (live local endpoint probe), `plinta_llm_eval`.
- **`craft` module:** `plinta_route`, `plinta_get_playbook`, `plinta_search_terms`, `plinta_get_prompt`, `plinta_budget_report`, plus always-on `plinta_doctor`.

### Deterministic Zero-Dependency CLI Scripts (`skills/plinta/scripts/`)

```bash
# Test auto-routing on any plain-English prompt
node skills/plinta/scripts/route.mjs "Build a kinetic editorial hero with anti-slop guardrails"

# Run the instant static production craft/security/anti-FOUC gate (<200ms)
node skills/plinta/scripts/gate.mjs .

# Verify skill integrity & all 18 files
node skills/plinta/scripts/doctor.mjs

# Rebuild static Markdown articles + RSS feed
node scripts/build-articles.mjs
```

---

## What Is Inside the Plinta Browser OS

### 47 Zero-Upload Browser-Local Tools (`tools.html`)
- **App-Shell OS + `Ctrl+K` Global Command Palette + Mobile 5-Slot Thumb Dock**
- **Universal "Drop Anything" Auto-Router** & **Cross-Tool Output Piping ("Send Output To...")**
- **7 Complete Local Tool Suites:**
  - **AI & Local LLM (3):**
    1. **Local LLM VRAM, RAM & KV-Cache Calculator** (`#ai-vram`): Dense & MoE GGUF presets including Qwen 4 35B-A3B (4-bit & 2-bit lazy NVMe) and BgGPT 4 27B, outputting exact `llama-server` flags and `.bat` launchers.
    2. **Prompt Token, Context Window & API/Local Cost Estimator** (`#ai-tokens`): BPE token heuristic, context utilization bar, and live comparison of a 13K mega-prompt vs Plinta progressive routing vs local GPU.
    3. **MCP Tool JSON-Schema & Prompt Injection Tester** (`#ai-mcp-schema`): Validates MCP tool schemas, detects tool-poisoning prompt injections & BiDi spoofing, and generates ready-to-paste Hermes YAML, OpenClaw JSON, and Claude MCP configs.
  - **Image Studio (10):** Compressor/Converter, Resizer/Cropper, 12-Filter & Duotone Lab, Solid/White BG Remover, Device/Browser Mockups, Favicon/PWA Icon Pack, Palette Extractor, EXIF Stripper, Watermark Studio, Base64/ASCII.
  - **Design & CSS (10):** Color Picker + 50-950 Scale + EyeDropper, Gradient/Mesh Generator, Glass/Neu/Neo-Brutalism Lab, Concentric Radius & Shadow Builder, `clamp()` Fluid Type + 8px Grid + Golden Ratio, Local Font Specimen Tester, SVG Optimizer/PNG Rasterizer, Pattern/Grain/Blob Studio, 13-Preset Social/OG Banner Maker, Color Blindness (CVD) Simulator.
  - **Developer & Code (9):** JSON Studio (Format/Tree/TS/CSV), Regex Live Tester, JWT Decoder, Code-to-Image Carbon Studio, HTML/CSS/JS Playground, Line Diff Checker, Multi-Encoder, Cron & Unix Timestamp Tool, UUID/NanoID/SHA/Commits.
  - **Privacy & Security (5):** Web Crypto CSPRNG Password/Passphrase Generator, AES-256-GCM Local Text Encryptor, CSP/HSTS Headers Generator, PII Text Redactor, Privacy & Storage Inspector.
  - **Text & QR (5):** Markdown Live Editor + TOC, Deep Word/Readability Analyzer, 14-Mode Case & Slug Converter, Line Cleaner & Extractor, Pure Local QR Code / Wi-Fi / vCard Generator.
  - **Business, Utils & Media (5):** Client-Side Invoice/Receipt PDF Builder with Drawn Signature, Unit/DPI/Freelance Margin Calculator, Stopwatch/Pomodoro Studio, Web Audio Tone/Noise/Metronome Synth + WAV export, Video Frame Grabber & Voice Recorder.

### Bilingual Engineering Articles (`articles.html` + `rss.xml`)
Zero-dependency Markdown pipeline (`scripts/build-articles.mjs`) compiling bilingual (`EN` + `BG`) engineering notes matching Plinta's zero-FOUC theme tokens:
1. **`articles/01-qwen4-local-12gb-gpu.md`**: Running Qwen 4 35B-A3B locally on an AMD RX 7700 XT (12 GB VRAM) + 32 GB RAM + Samsung 980 PRO NVMe with `llama.cpp` Vulkan `--load-mode none --lazy-mode on` (~378 -> ~950 tok/s prefill, ~12.7 GB -> ~4.8 GB RAM) wired into Hermes Agent with 64K context.
2. **`articles/02-why-ai-agents-lie-about-ui.md`**: Why AI coding agents hallucinate *"looks great"* on broken CSS/mobile layouts and how `plinta-mcp` + Playwright + `axe-core` + anti-slop checks replace guesswork with proof.

### Design & Art History Museum (`history.html`)
- **13 Chronological Movements** (Antiquity through Spatial UI 2026) + **3 Live Interactive Fine-Art Canvases** (1pt/2pt Perspective, Chiaroscuro Light Physics, Framing Grids) + Vitruvius & Dieter Rams.

### Zero-to-God-Mode Animated Tutorial (`godmode.html`)
- 10 live interactive animated engineering lessons + live Plinta auto-routing simulator.

### 660-Term Encyclopedia + 9 Visual Labs + 30 Prompts + 14 Languages (`index.html`, `prompts.html`, `roadmap.html`)
- **660 unique terms** across **13 disciplines** with **3-second ELI5 analogies** and **Newbie / Junior / Senior** filters across **14 languages** (`EN`, `BG`, `DE`, `ES`, `FR`, `IT`, `PT`, `NL`, `PL`, `TR`, `EL`, `RO`, `UK`, `JA`).

---

## Run Locally or Install as Offline PWA

Zero build step required to serve static files:

```bash
npx serve . -p 4400
# or
python -m http.server 4400
```

Open `http://127.0.0.1:4400/` on desktop or mobile and click **"Install App"** (powered by `manifest.webmanifest` + `sw.js`) for full offline access on any device.

---

## Repository Structure

```text
plinta/
├── SKILL.md                      # Root Agent Skill entry point (`npx skills add`)
├── marketplace.json              # Open agentskills.io / skills.sh registry manifest
├── .claude-plugin/
│   └── marketplace.json          # Native Claude Code marketplace manifest
├── .skills.json                  # Skill manifest
├── install.sh / install.ps1      # 1-line cross-IDE installers (Antigravity, Claude, Cursor, Codex)
├── skills/plinta/
│   ├── SKILL.md                  # Canonical slim (<60 lines) auto-routing Plinta skill
│   ├── README.md                 # Skill & plinta-mcp documentation
│   ├── references/01..13.md      # 13 focused progressive-disclosure playbooks
│   └── scripts/                  # Deterministic zero-dep CLI (route.mjs, gate.mjs, doctor.mjs)
├── articles/                     # Bilingual (EN+BG) Markdown source + built HTML articles
├── scripts/
│   ├── build-articles.mjs        # Zero-dep Markdown -> articles.html + articles/*.html + rss.xml
│   └── build-bundles.mjs         # Fast runtime i18n & lexicon bundler
├── index.html                    # Home OS, 9 Visual Labs, Launch Gate & 660-Term Encyclopedia
├── tools.html                    # 47 Zero-Upload Browser-Local Tools OS (7 suites incl. AI & LLM)
├── articles.html                 # Bilingual Engineering Articles index
├── rss.xml                       # RSS 2.0 feed for articles
├── history.html                  # 13-Era Design & Art History Museum + Sketching Studios
├── godmode.html                  # 10-Step Animated Zero-to-God-Mode Engineering Tutorial
├── prompts.html                  # 30 Live-Customizable Production Prompts
├── roadmap.html                  # 7-Phase Mastery Roadmap
├── manifest.webmanifest & sw.js  # Offline-first PWA support
└── assets/plinta/                # Bespoke zero-face architectural & design-history visuals
```

---

## License

Released under the [MIT License](LICENSE). Zero paywalls, zero tracking, zero ads.
