# Craft Atlas

**Free, open-source visual guide, 204-term encyclopedia, 5 precision visual laboratories, 16 copy-ready AI prompt blueprints, and 7-phase self-study roadmap for modern AI-native web, graphic, UI/UX, and SEO/AIO/GEO designers.**

Built so anyone can learn real design craft, exact technical vocabulary, and senior AI direction for free — without paying thousands of dollars for gated influencer courses.

---

## What Is Inside

- **5 Precision Visual Laboratories (`index.html#labs`)**
  1. **Typography Anatomy & Print Prepress:** Live Canvas-measured `Ascender`, `Cap Height`, `x-Height`, `Baseline`, and `Descender` guides, fluid Tracking/Leading/Measure controls, and `Bleed / Trim / Safe Area` CMYK diagram.
  2. **CSS Box Model & Responsive Grid:** Real geometric `border-box` vs. `content-box` simulation + 12 / 8 / 4 column responsive grid visualizer.
  3. **60-30-10 Color Balance & WCAG 2.2 Contrast:** Live mini UI surface preview + exact W3C luminance AA/AAA contrast calculator.
  4. **Gestalt Psychology, Fitts's Law & Design Tokens:** 6 textbook Gestalt SVG diagrams, 3-tier token cascade (`Primitive -> Semantic -> Component`), and `20px FAIL` vs `44px PASS` touch target comparison.
  5. **SEO -> AIO -> GEO -> CEO/SXO & Core Web Vitals:** Query intent pipeline simulator + mathematically exact Google `LCP`, `INP`, and `CLS` threshold gauges.
- **204-Term Interactive Encyclopedia (`index.html#encyclopedia`)**
  - Covers **7 disciplines**: Graphic Design, Web & Motion Craft, UI/UX, SEO, AIO/GEO/CEO, Zero-Code AI Web Design, and One Folder / ICM & Agentic OS.
  - Instant search, category filtering, practical AI prompt rules on every entry, and persisted local mastery tracking (`localStorage`).
- **16 Copy-Ready AI Prompt Blueprints (`prompts.html`)**
  - Original engineering-grade prompts ready to copy into Antigravity, Claude, Cursor, Lovable, or Bolt.
- **7-Phase Step-by-Step Curriculum (`roadmap.html`)**
  - 28 actionable deliverables from graphic foundations to zero-code Vercel/Cloudflare launch, DNS, GDPR, and client handover.
- **14 Languages with Crisp Inline SVG Flags**
  - `BG` (Bulgarian refined via BgGPT 3.0 INSAIT), `EN`, `DE`, `ES`, `FR`, `IT`, `PT`, `NL`, `PL`, `TR`, `EL`, `RO`, `UK`, `JA`.

---

## Run Locally (Zero Build Step)

Craft Atlas is 100% static HTML, CSS, and vanilla JavaScript with self-hosted subsetted `.woff2` fonts.

```bash
# Option 1: Open directly in any browser
# Double-click index.html

# Option 2: Run any static local server
npx serve . -p 4400
# or
python -m http.server 4400
```

Then open `http://127.0.0.1:4400/`.

---

## Enabling Optional Donation Links

Open `js/config.js` and paste your own links into `window.CRAFT_CONFIG.donations`:

```js
window.CRAFT_CONFIG = {
  repoUrl: "https://github.com/tanev-design/craft-atlas",
  donations: {
    enabled: true,
    buyMeACoffee: "https://buymeacoffee.com/yourhandle",
    githubSponsors: "https://github.com/sponsors/tanev-design",
    kofi: ""
  }
};
```

Empty strings stay hidden automatically so no broken or placeholder links ever appear.

---

## Free Creators & Primary Documentation Credited

Craft Atlas synthesizes publicly available knowledge from outstanding free educators and official standards:
- [Satori Graphics](https://www.youtube.com/@SatoriGraphics) (Graphic Design, Typography, Color, Grids)
- [Viktor Oddy](https://www.youtube.com/@ViktorOddy) (Modern AI Web & Motion Design)
- [Jake Van Clief](https://www.youtube.com/watch?v=KLRIjQHptxo) (One Folder / Interpretable Context Methodology)
- [Chase H AI](https://www.youtube.com/@Chase-H-AI) (Agentic OS & Solo AI Workflows)
- [David Ondrej](https://www.youtube.com/@DavidOndrej) (Agentic Engineering & Modular Skills)
- [Julian Goldie SEO](https://www.youtube.com/@JulianGoldieSEO) (SEO, AIO & GEO Playbooks)
- Official standards: MDN Web Docs, Google web.dev, Google Search Central, W3C WCAG 2.2, Laws of UX, Schema.org, Practical Typography, Figma Learn.

---

## Contributing & License

Pull requests for new terms, accuracy fixes, translations, and original prompt blueprints are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

Released under the [MIT License](LICENSE).
