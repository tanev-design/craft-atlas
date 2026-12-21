<p align="center">
  <img src="assets/plinta/hero-plinth.jpg" alt="Plinta — Sculptural mineral plinth with cobalt light prism" width="100%" />
</p>

<h1 align="center">Plinta</h1>

<p align="center">
  <strong>The universal local-first browser OS, Design &amp; Art History Museum, 650-term craft &amp; senior dev encyclopedia, animated engineering school, and progressive-disclosure AI Agent Skill.</strong>
</p>

<p align="center">
  <a href="#install-the-plinta-ai-skill">Install Skill (1 Command)</a> &bull;
  <a href="#44-zero-upload-browser-local-tools-toolshtml">44 Local Tools OS</a> &bull;
  <a href="#design--art-history-museum-historyhtml">Design History Museum</a> &bull;
  <a href="#zero-to-god-mode-animated-tutorial-godmodehtml">Animated Tutorial</a> &bull;
  <a href="#run-locally-or-install-as-offline-pwa">Offline PWA</a>
</p>

---

## Why Plinta Exists

Designers, artists, architects, and developers currently bounce across **50 paywalled utility sites**, **15 fragmented AI coding skills**, and **\$2,000 courses** repackaging open knowledge.

**Plinta** (*from the architectural plinth — the solid bedrock every structure stands on*) unifies **all of it** into one free, MIT-licensed, offline-installable workspace that runs **100% locally in your browser** (zero uploads, zero accounts, zero tracking) — paired with a single auto-routing Agent Skill built on the exact three-tier Progressive Disclosure architecture used by the top skills on `skills.sh`.

---

## Install the `plinta` AI Skill

Works out of the box with **Antigravity, Claude Code, Cursor, Codex CLI, Windsurf, GitHub Copilot, and OpenCode**.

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

Instead of dumping 15,000 conflicting tokens into every chat, Plinta's **55-line router (`SKILL.md`)** + **zero-dependency deterministic router (`scripts/route.mjs`)** detects your workspace stack and loads **ONLY the 1–3 exact playbooks needed** from `skills/plinta/references/` — saving **75–92% context tokens** and preventing Context Rot.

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

### Deterministic Zero-Dependency CLI Scripts (`skills/plinta/scripts/`)

```bash
# Test auto-routing on any plain-English prompt
node skills/plinta/scripts/route.mjs "Build a Swiss-grid SaaS with Supabase RLS, Stripe, and SEO"

# Run the instant static production craft/security/anti-FOUC gate (<200ms)
node skills/plinta/scripts/gate.mjs .

# Verify skill integrity & environment health
node skills/plinta/scripts/doctor.mjs
```

---

## What Is Inside the Plinta Browser OS

### 44 Zero-Upload Browser-Local Tools (`tools.html`)
- **App-Shell OS + `Ctrl+K` Global Command Palette + Mobile 5-Slot Thumb Dock**
- **Universal "Drop Anything" Auto-Router:** Drag & drop any Image, SVG, JSON, CSV, Markdown, Audio, Video, or Font and jump straight to the matching studio.
- **Cross-Tool Output Piping ("Send Output To..."):** Pipe a compressed/cropped/background-removed image straight into the Device Mockup Studio, Favicon Pack Generator, Palette Extractor, or Base64 encoder in 1 click without re-uploading.
- **6 Complete Local Tool Suites:**
  - **Image Studio (10):** Compressor/Converter, Resizer/Cropper, 12-Filter & Duotone Lab, Solid/White BG Remover, Device/Browser Mockups, Favicon/PWA Icon Pack, Palette Extractor, EXIF Stripper, Watermark Studio, Base64/ASCII.
  - **Design & CSS (10):** Color Picker + 50–950 Scale + EyeDropper, Gradient/Mesh Generator, Glass/Neu/Neo-Brutalism Lab, Concentric Radius & Shadow Builder, `clamp()` Fluid Type + 8px Grid + Golden Ratio, Local Font Specimen Tester, SVG Optimizer/PNG Rasterizer, Pattern/Grain/Blob Studio, 13-Preset Social/OG Banner Maker, Color Blindness (CVD) Simulator.
  - **Developer & Code (9):** JSON Studio (Format/Tree/TS/CSV), Regex Live Tester, JWT Decoder, Code-to-Image Carbon Studio, HTML/CSS/JS Playground, Line Diff Checker, Multi-Encoder, Cron & Unix Timestamp Tool, UUID/NanoID/SHA/Commits.
  - **Privacy & Security (5):** Web Crypto CSPRNG Password/Passphrase Generator, AES-256-GCM Local Text Encryptor, CSP/HSTS Headers Generator, PII Text Redactor, Privacy & Storage Inspector.
  - **Text & QR (5):** Markdown Live Editor + TOC, Deep Word/Readability Analyzer, 14-Mode Case & Slug Converter, Line Cleaner & Extractor, Pure Local QR Code / Wi-Fi / vCard Generator.
  - **Business, Utils & Media (5):** Client-Side Invoice/Receipt PDF Builder with Drawn Signature, Unit/DPI/Freelance Margin Calculator, Stopwatch/Pomodoro Studio, Web Audio Tone/Noise/Metronome Synth + WAV export, Video Frame Grabber & Voice Recorder.

### Design & Art History Museum (`history.html`)
- **13 Chronological Movements:** Classical Antiquity & Vitruvius -> Renaissance Perspective -> Japanese Wabi-Sabi & Ma -> Arts & Crafts -> Art Nouveau -> De Stijl -> Bauhaus -> Art Deco -> Swiss International Style -> Brutalism -> Scandinavian Functionalism & Dieter Rams -> Postmodernism & Memphis -> Digital to Bento & Spatial UI.
- **3 Live Interactive Fine-Art & Sketching Canvases (Zero Faces / People):**
  1. Live **1-Point & 2-Point Perspective Horizon Simulator**
  2. Live **Chiaroscuro & Value Physics Light Direction Studio**
  3. Live **Composition Grid Overlay Lab** (Rule of Thirds, Golden Spiral, Dynamic Symmetry, Swiss 12-Col Grid)
- **Vitruvian Triad & Dieter Rams' 10 Principles** translated directly to modern software engineering.

### Zero-to-God-Mode Animated Tutorial (`godmode.html`)
- 10 live interactive animated tutorials (Packet Simulator, 3-Layer Web Toggle, Git Time Machine, Visual Craft Morph Slider, Cache vs DB Race, Security Shield Arena, 5-Step Senior Debugging Loop, CI/CD Pipeline Runner, Context Rot Meter, and Live 12-Playbook `plinta` Auto-Router).

### 650-Term Encyclopedia + 9 Visual Labs + 30 Prompts + 14 Languages (`index.html`, `prompts.html`, `roadmap.html`)
- **650 unique terms** across **13 disciplines** (including 100 Fine Art, Sketching, Architecture & Design History terms and 150 Backend, DevOps, Security & AI Engineering terms) with **3-second ELI5 analogies** and **Newbie / Junior / Senior** level filters.
- **14 Languages:** `EN`, `BG`, `DE`, `ES`, `FR`, `IT`, `PT`, `NL`, `PL`, `TR`, `EL`, `RO`, `UK`, `JA`.

---

## Run Locally or Install as Offline PWA

Zero build step required:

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
│   ├── SKILL.md                  # Canonical auto-routing Plinta skill
│   ├── README.md                 # Skill documentation
│   ├── references/01..12.md      # 12 focused progressive-disclosure playbooks
│   └── scripts/                  # Deterministic zero-dep CLI (route.mjs, gate.mjs, doctor.mjs)
├── index.html                    # Home OS, 9 Visual Labs, Launch Gate & 650-Term Encyclopedia
├── tools.html                    # 44 Zero-Upload Browser-Local Tools OS + Cross-Tool Piping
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
