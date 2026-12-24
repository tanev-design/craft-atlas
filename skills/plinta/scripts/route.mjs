#!/usr/bin/env node
/**
 * Plinta Deterministic Auto-Router (Zero Dependencies)
 * Usage: node scripts/route.mjs "<user prompt>" [workspace-dir]
 * Classifies prompt intent + scans workspace stack -> returns ONLY the 1-3 exact playbooks needed.
 */
import fs from "node:fs";
import path from "node:path";

const prompt = process.argv[2] || "";
const cwd = process.argv[3] || process.cwd();

const PLAYBOOKS = [
  { id: "01", file: "references/01-art-direction-and-history.md", name: "Art Direction & Design History", rx: /\b(art|history|bauhaus|swiss|brutalis|wabi|deco|nouveau|memphis|renaissance|vitruv|rams|sketch|perspective|chiaroscuro|composition|architect|editorial|aesthetic|style|brand|visual identity|gallery)\b/i },
  { id: "02", file: "references/02-design-systems-and-ui.md", name: "Design Systems & Zero-FOUC UI", rx: /\b(website|landing|hero|ui|ux|design|color|palette|oklch|font|typo|dark mode|light mode|theme|fouc|mobile|390|wcag|contrast|a11y|accessible|radius|card|layout|grid|navbar|footer|redesign|portfolio|dashboard)\b/i },
  { id: "03", file: "references/03-motion-and-3d.md", name: "60fps Motion, GSAP & 3D", rx: /\b(animat|motion|scroll|gsap|lenis|framer|3d|three|r3f|webgl|shader|glb|blender|hover|micro-?inter|transition|splittext|flip|spring|easing|parallax)\b/i },
  { id: "04", file: "references/04-frontend-frameworks.md", name: "Next.js, React, Astro & Tailwind v4", rx: /\b(next\.?js|react|tailwind|astro|shadcn|radix|ssr|rsc|hydration|app router|component|vue|svelte|vite|typescript)\b/i },
  { id: "05", file: "references/05-backend-and-databases.md", name: "Backend APIs, Postgres, Cache & Payments", rx: /\b(backend|api|rest|graphql|database|db|postgres|sql|prisma|drizzle|redis|cache|queue|worker|stripe|payment|checkout|subscription|webhook|email|resend|zod|n\+1|pagination|scale)\b/i },
  { id: "06", file: "references/06-security-and-auth.md", name: "Auth, RLS, OWASP & Security Headers", rx: /\b(auth|login|signup|oauth|jwt|session|supabase|rls|security|cors|csp|hsts|header|owasp|xss|sqli|csrf|idor|rate limit|secret|env|encrypt|crypto|permission|role)\b/i },
  { id: "07", file: "references/07-seo-aio-geo.md", name: "SEO, AIO, GEO & JSON-LD", rx: /\b(seo|aio|geo|google|rank|chatgpt|perplexity|schema|json-ld|sitemap|robots|llms\.txt|open graph|meta|canonical|citation|search|sxo)\b/i },
  { id: "08", file: "references/08-debugging-and-perf.md", name: "Root Debugging & Core Web Vitals", rx: /\b(bug|fix|error|crash|debug|slow|speed|lcp|inp|cls|vitals|flash|flicker|memory leak|broken|overflow|stack trace|profil|perf)\b/i },
  { id: "09", file: "references/09-testing-and-launch.md", name: "Playwright, CI/CD & Zero-Downtime Deploy", rx: /\b(test|playwright|vitest|jest|ci|cd|github action|docker|deploy|vercel|cloudflare|dns|ssl|domain|launch|ship|production|monitor|rollback|health)\b/i },
  { id: "10", file: "references/10-local-first-web-tools.md", name: "Local-First Browser Tools & Offline PWA", rx: /\b(local-?first|offline|pwa|service worker|indexeddb|canvas|web crypto|web audio|mediarecorder|pdf|image compress|tool|generator|calculator|converter|client-side|wasm|dropzone)\b/i },
  { id: "11", file: "references/11-copywriting-and-i18n.md", name: "Copywriting, Anti-Slop Prose & i18n", rx: /\b(copy|copywrit|headline|microcopy|i18n|translat|language|locale|rtl|tone|voice|readme|docs)\b/i },
  { id: "12", file: "references/12-routing-and-modes.md", name: "Steering Modes (Build/Audit/Polish/Teach)", rx: /\b(\/?audit|\/?polish|\/?bolder|\/?quieter|\/?harden|\/?optimize|\/?teach|\/?ship|critique|review|explain|eli5|newbie|beginner|tutorial)\b/i },
  { id: "13", file: "references/13-motion-editorial-anti-slop.md", name: "Motion-First Editorial & Anti-Slop Craft", rx: /\b(motionsites|kinetic|editorial motion|motion-?first|anti-?slop|ai slop|slop|scroll choreography|masked reveal|kinetic type|typography reveal|pinned scroll|awwwards|purple blob)\b/i }
];

function detectStack(dir) {
  const stack = [];
  if (!fs.existsSync(dir)) return stack;
  const has = (f) => fs.existsSync(path.join(dir, f));
  if (has("package.json")) {
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      if (deps.next) stack.push("Next.js");
      if (deps.react) stack.push("React");
      if (deps.astro) stack.push("Astro");
      if (deps.tailwindcss) stack.push("Tailwind CSS");
      if (deps.gsap) stack.push("GSAP");
      if (deps.three) stack.push("Three.js");
      if (deps["@supabase/supabase-js"]) stack.push("Supabase");
      if (deps.stripe) stack.push("Stripe");
      if (deps["@playwright/test"]) stack.push("Playwright");
    } catch {}
  }
  if (has("index.html") && !stack.length) stack.push("Static HTML/CSS/JS");
  if (has("manifest.webmanifest") || has("sw.js")) stack.push("Offline PWA");
  if (has("Dockerfile")) stack.push("Docker");
  return stack;
}

const scored = PLAYBOOKS.map((p) => {
  const matches = prompt.match(new RegExp(p.rx.source, "gi")) || [];
  return { ...p, score: matches.length, hits: [...new Set(matches.map((m) => m.toLowerCase()))] };
})
  .filter((p) => p.score > 0)
  .sort((a, b) => b.score - a.score);

let selected = scored.slice(0, 3);
if (!selected.length) {
  selected = [PLAYBOOKS[1], PLAYBOOKS[7]].map((p) => ({ ...p, score: 1, hits: ["default"] }));
}

const savedPct = Math.round(((PLAYBOOKS.length - selected.length) / PLAYBOOKS.length) * 100);
const result = {
  skill: "plinta",
  prompt,
  detectedStack: detectStack(cwd),
  playbooksToLoad: selected.map((s) => ({ id: s.id, name: s.name, file: s.file, matched: s.hits })),
  tokenSavingsEstimate: `~${savedPct}% (${selected.length}/${PLAYBOOKS.length} playbooks loaded)`
};

console.log(JSON.stringify(result, null, 2));
