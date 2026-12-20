# Craft Atlas

**Free, open-source visual guide, 264-term encyclopedia, 8 precision visual laboratories, 24 copy-ready AI prompt blueprints (including 8 Full-Send Awwwards-grade prompts), and 7-phase self-study roadmap for modern AI-native web, graphic, UI/UX, and SEO/AIO/GEO designers.**

Built so anyone can learn real design craft, exact technical vocabulary, and senior AI direction for free without paying thousands of dollars for gated courses.

---

## What Is Inside

- **8 Precision Visual Laboratories (`index.html#labs`)**
  1. **Typography Anatomy & Print Prepress:** Live Canvas-measured `Ascender`, `Cap Height`, `x-Height`, `Baseline`, and `Descender` guides, fluid Tracking/Leading/Measure controls, and `Bleed / Trim / Safe Area` CMYK diagram.
  2. **CSS Box Model & Responsive Grid:** Real geometric `border-box` vs. `content-box` simulation + 12 / 8 / 4 column responsive grid visualizer.
  3. **60-30-10 Color Balance & WCAG 2.2 Contrast:** Live mini UI surface preview + exact W3C luminance AA/AAA contrast calculator.
  4. **Gestalt Psychology, Fitts's Law & Design Tokens:** 6 textbook Gestalt SVG diagrams, 3-tier token cascade (`Primitive -> Semantic -> Component`), and `20px FAIL` vs `44px PASS` touch target comparison.
  5. **SEO -> AIO -> GEO -> CEO/SXO & Core Web Vitals:** Query intent pipeline simulator + mathematically exact Google `LCP`, `INP`, and `CLS` threshold gauges.
  6. **Flexbox vs. CSS Grid Sandbox:** Live toggle between 1D Flex rows and 2D Bento/3-column CSS Grid with live gap slider and copy-ready CSS output.
  7. **Easing Curves & Motion Race Track:** Side-by-side interactive race comparing `linear`, `ease-in`, `ease-out`, and tactile overshoot curves with adjustable duration.
  8. **Visual Hierarchy & CRO Before/After:** Instant toggle comparing a cluttered equal-weight pricing block against a polished Von Restorff focal hierarchy.
- **264-Term Interactive Encyclopedia (`index.html#encyclopedia`)**
  - Covers **7 disciplines**: Graphic Design, Web & Motion Craft, UI/UX, SEO, AIO/GEO/CEO, Zero-Code AI Web Design, and One Folder / ICM & Agentic OS.
  - Instant search, category filtering, practical AI prompt rules on every entry, and persisted local mastery tracking (`localStorage`).
- **24 Copy-Ready AI Prompt Blueprints (`prompts.html`)**
  - Original engineering-grade English prompts ready to copy into Antigravity, Claude, Cursor, Lovable, or Bolt — including **8 Full-Send / Awwwards Mode** prompts.
- **7-Phase Step-by-Step Curriculum (`roadmap.html`)**
  - 28 actionable deliverables from graphic foundations to zero-code Vercel/Cloudflare launch, DNS, GDPR, and client handover.
- **14 Languages + Dark/Light Mode Switch**
  - Default `EN`, plus `BG`, `DE`, `ES`, `FR`, `IT`, `PT`, `NL`, `PL`, `TR`, `EL`, `RO`, `UK`, `JA` with crisp inline SVG flags.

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

## Official Standards & Open References

Craft Atlas synthesizes real industry craft grounded in official free documentation:
- MDN Web Docs (HTML, CSS, Layout, Accessibility)
- Google web.dev & Google Search Central (Core Web Vitals, SEO, Structured Data)
- W3C WCAG 2.2 (Contrast, Keyboard Focus, Target Size)
- Laws of UX (Fitts, Hick, Jakob, Gestalt, Von Restorff)
- Schema.org (JSON-LD Entity Graphs)
- Practical Typography & Figma Learn

---

## Contributing & License

Pull requests for new terms, accuracy fixes, translations, and original prompt blueprints are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

Released under the [MIT License](LICENSE).

