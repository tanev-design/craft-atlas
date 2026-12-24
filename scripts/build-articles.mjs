#!/usr/bin/env node
/**
 * Plinta Zero-Dependency Markdown Articles Builder
 * Reads articles/*.md -> builds:
 *   - articles.html (Bilingual BG+EN index matching Plinta tokens & zero-FOUC boot)
 *   - articles/<slug>.html (Full bilingual article pages with TOC, copyable code, TechArticle JSON-LD)
 *   - rss.xml (Valid RSS 2.0 feed)
 * Usage: node scripts/build-articles.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ARTICLES_DIR = path.join(ROOT, "articles");
const SITE_URL = (process.env.PLINTA_SITE_URL || "https://tanev-design.github.io/plinta").replace(/\/+$/, "");

function escHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escXml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function slugify(str) {
  const s = String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "section";
}

function parseFrontmatter(raw) {
  const text = raw.replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) return { meta: {}, body: text };
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return { meta: {}, body: text };
  const header = text.slice(4, end);
  const body = text.slice(end + 5).trim();
  const meta = {};
  for (const line of header.split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    meta[key] = val;
  }
  return { meta, body };
}

function splitBilingual(body) {
  const enMarker = "<!-- lang:en -->";
  const bgMarker = "<!-- lang:bg -->";
  const enIdx = body.indexOf(enMarker);
  const bgIdx = body.indexOf(bgMarker);

  if (enIdx !== -1 && bgIdx !== -1) {
    if (enIdx < bgIdx) {
      return {
        en: body.slice(enIdx + enMarker.length, bgIdx).trim(),
        bg: body.slice(bgIdx + bgMarker.length).trim()
      };
    }
    return {
      bg: body.slice(bgIdx + bgMarker.length, enIdx).trim(),
      en: body.slice(enIdx + enMarker.length).trim()
    };
  }
  if (bgIdx !== -1) {
    return { en: body.slice(0, bgIdx).trim(), bg: body.slice(bgIdx + bgMarker.length).trim() };
  }
  return { en: body.replace(enMarker, "").trim(), bg: "" };
}

function renderInline(text) {
  const codeSpans = [];
  let s = String(text || "").replace(/`([^`]+)`/g, (_, code) => {
    const id = codeSpans.length;
    codeSpans.push(`<code>${escHtml(code)}</code>`);
    return `@@CODE_${id}@@`;
  });

  s = escHtml(s);

  // Links [label](href)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const safeHref = href.replace(/&amp;/g, "&");
    const isExt = /^https?:\/\//i.test(safeHref);
    const attrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escHtml(safeHref)}"${attrs}>${label}</a>`;
  });

  // Bold **...** and Italic *...*
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");

  // Restore inline code
  s = s.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeSpans[Number(idx)] || "");
  return s;
}

function renderMarkdown(md, idPrefix) {
  const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const toc = [];
  const usedIds = new Set();
  let i = 0;

  function uniqueId(title) {
    const base = `${idPrefix}-${slugify(title)}`;
    let id = base;
    let n = 2;
    while (usedIds.has(id)) {
      id = `${base}-${n++}`;
    }
    usedIds.add(id);
    return id;
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "text";
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      const codeText = codeLines.join("\n");
      out.push(
        `<div class="art-code-wrap">` +
          `<div class="art-code-bar"><span>${escHtml(lang)}</span><button type="button" class="art-copy-btn" data-art-copy>Copy</button></div>` +
          `<pre class="art-pre" tabindex="0"><code>${escHtml(codeText)}</code></pre>` +
        `</div>`
      );
      continue;
    }

    // Headings (## -> h2, ### -> h3, #### -> h4; never emit duplicate h1)
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = Math.min(4, Math.max(2, hMatch[1].length));
      const rawTitle = hMatch[2].trim();
      const id = uniqueId(rawTitle);
      if (level === 2) toc.push({ id, title: rawTitle.replace(/`/g, "") });
      out.push(`<h${level} id="${escHtml(id)}">${renderInline(rawTitle)}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      out.push("<hr>");
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<blockquote class="art-quote"><p>${renderInline(qLines.join(" "))}</p></blockquote>`);
      continue;
    }

    // Markdown table
    if (trimmed.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const parseRow = (row) =>
        row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${headers.map((_, ci) => `<td>${renderInline(r[ci] || "")}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`<div class="art-table-wrap" tabindex="0"><table class="art-table">${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      out.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      out.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,})$/.test(lines[i].trim()) &&
      !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1]))
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length) {
      out.push(`<p>${renderInline(pLines.join(" "))}</p>`);
    } else {
      i++;
    }
  }

  return { html: out.join("\n"), toc };
}

function estimateReadMin(text) {
  const words = String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

function formatDateEn(iso) {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

function formatDateBg(iso) {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("bg-BG", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

function formatRssDate(iso) {
  const d = new Date(`${iso}T09:00:00Z`);
  return Number.isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

function renderHeadBoot(base) {
  return `  <script>
    (function(){
      try {
        var t = localStorage.getItem("craftAtlasTheme");
        if (t !== "dark" && t !== "light") {
          t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
        var d = document.documentElement;
        d.classList.add("no-theme-anim");
        d.setAttribute("data-theme", t);
        d.style.colorScheme = t;
        var l = localStorage.getItem("craftAtlasLangV4") || "en";
        d.setAttribute("lang", l);
        d.setAttribute("data-lang", l);
        d.setAttribute("data-dual", l === "bg" ? "true" : "false");
        d.setAttribute("data-base", "${base}");
      } catch(e) {}
    })();
  </script>`;
}

const ARTICLE_STYLES = `  <style>
    /* Scoped Plinta Articles Surface (100% Plinta Tokens, Zero-FOUC BG+EN, 390px Safe) */
    .art-lang-bg { display: none !important; }
    html[data-lang="bg"] .art-lang-en { display: none !important; }
    html[data-lang="bg"] .art-lang-bg { display: block !important; }
    html[data-lang="bg"] span.art-lang-bg { display: inline !important; }
    html[data-lang="bg"] ul.art-toc-list.art-lang-bg { display: grid !important; }
    html[data-article-lang="en"] .art-lang-en { display: block !important; }
    html[data-article-lang="en"] span.art-lang-en { display: inline !important; }
    html[data-article-lang="en"] ul.art-toc-list.art-lang-en { display: grid !important; }
    html[data-article-lang="en"] .art-lang-bg,
    html[data-article-lang="en"] ul.art-toc-list.art-lang-bg { display: none !important; }
    html[data-article-lang="bg"] .art-lang-en,
    html[data-article-lang="bg"] ul.art-toc-list.art-lang-en { display: none !important; }
    html[data-article-lang="bg"] .art-lang-bg { display: block !important; }
    html[data-article-lang="bg"] span.art-lang-bg { display: inline !important; }
    html[data-article-lang="bg"] ul.art-toc-list.art-lang-bg { display: grid !important; }

    .art-page-main {
      padding-top: calc(var(--header-h) + 28px);
      padding-bottom: 72px;
    }

    .art-index-head {
      display: grid;
      gap: 14px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--hair);
    }

    .art-kicker-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .art-kicker {
      font-family: var(--font-mono);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--accent);
    }

    .art-head-tools {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .art-lang-switch {
      display: inline-flex;
      padding: 3px;
      border-radius: 10px;
      background: var(--surface-alt);
      border: 1px solid var(--hair);
      gap: 2px;
    }

    .art-lang-btn {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--muted);
      min-height: 34px;
      min-width: 44px;
      padding: 0 11px;
      border-radius: 7px;
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
    }

    .art-lang-btn.is-active {
      background: var(--surface);
      color: var(--ink);
      box-shadow: var(--ring);
    }

    .art-rss-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 40px;
      padding: 0 13px;
      border-radius: 10px;
      border: 1px solid var(--line-strong);
      background: var(--surface);
      color: var(--ink);
      text-decoration: none;
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 600;
      transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out);
    }

    .art-rss-pill:hover {
      background: var(--accent-soft);
      border-color: var(--ember);
      color: var(--accent);
    }

    .art-h1 {
      margin: 0;
      font-family: var(--font-display);
      font-size: clamp(1.85rem, 4.2vw, 3rem);
      font-weight: 700;
      letter-spacing: -0.035em;
      line-height: 1.08;
      max-width: 24ch;
    }

    .art-lead {
      margin: 0;
      font-size: clamp(1rem, 1.4vw, 1.12rem);
      line-height: 1.6;
      color: var(--muted);
      max-width: 65ch;
    }

    .art-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin-top: 28px;
    }

    .art-card {
      background: var(--surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-card);
      padding: clamp(20px, 2.8vw, 28px);
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-decoration: none;
      color: var(--ink);
      transition: transform 160ms var(--ease-out), box-shadow 160ms var(--ease-out);
    }

    .art-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 0 1.5px var(--ember), var(--shadow-lift);
    }

    .art-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--muted);
    }

    .art-cat-badge {
      padding: 3px 9px;
      border-radius: var(--radius-pill);
      background: var(--accent-soft);
      color: var(--rust);
      font-weight: 600;
    }

    html[data-theme="dark"] .art-cat-badge {
      color: #93b8ff;
    }

    .art-card-title {
      margin: 0;
      font-family: var(--font-display);
      font-size: clamp(1.22rem, 2vw, 1.5rem);
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.22;
    }

    .art-card-desc {
      margin: 0;
      font-size: 14.5px;
      line-height: 1.58;
      color: var(--muted);
    }

    .art-tag-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
      padding-top: 8px;
    }

    .art-tag {
      font-family: var(--font-mono);
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 6px;
      background: var(--surface-alt);
      color: var(--muted);
    }

    .art-card-cta {
      margin-top: 4px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--accent);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    /* Single Article Reader Layout */
    .art-breadcrumb {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      font-family: var(--font-mono);
      font-size: 12.5px;
      color: var(--muted);
      text-decoration: none;
    }

    .art-breadcrumb:hover {
      color: var(--accent);
    }

    .art-reader-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 248px;
      gap: clamp(24px, 4vw, 48px);
      align-items: start;
      margin-top: 28px;
    }

    .art-prose {
      min-width: 0;
      max-width: 68ch;
      font-size: 1.03rem;
      line-height: 1.68;
      color: var(--ink);
    }

    .art-prose h2 {
      margin: 2.1em 0 0.65em;
      font-family: var(--font-display);
      font-size: clamp(1.32rem, 2.2vw, 1.68rem);
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.22;
      scroll-margin-top: 84px;
    }

    .art-prose h2:first-child {
      margin-top: 0;
    }

    .art-prose h3 {
      margin: 1.6em 0 0.5em;
      font-family: var(--font-display);
      font-size: 1.12rem;
      font-weight: 700;
      letter-spacing: -0.015em;
      scroll-margin-top: 84px;
    }

    .art-prose p {
      margin: 0 0 1.15em;
    }

    .art-prose ul,
    .art-prose ol {
      margin: 0 0 1.2em;
      padding-left: 1.35em;
      display: grid;
      gap: 7px;
    }

    .art-prose a {
      color: var(--accent);
      text-decoration: underline;
      text-underline-offset: 0.22em;
    }

    .art-prose code {
      font-family: var(--font-mono);
      font-size: 0.87em;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--surface-alt);
      color: var(--ink);
      word-break: break-word;
    }

    .art-quote {
      margin: 1.4em 0;
      padding: 14px 18px;
      border-left: 3px solid var(--ember);
      border-radius: 0 12px 12px 0;
      background: var(--surface);
      box-shadow: var(--ring);
      color: var(--ink);
    }

    .art-quote p {
      margin: 0;
      font-size: 0.98rem;
      line-height: 1.6;
    }

    .art-code-wrap {
      margin: 1.35em 0;
      border-radius: 14px;
      overflow: hidden;
      background: var(--obsidian);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
    }

    .art-code-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 14px;
      background: var(--obsidian-2);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-family: var(--font-mono);
      font-size: 11px;
      text-transform: uppercase;
      color: #a1a1aa;
    }

    .art-copy-btn {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: #fafafa;
      min-height: 28px;
      padding: 0 10px;
      border-radius: 6px;
      font-family: var(--font-mono);
      font-size: 11px;
      cursor: pointer;
      transition: background-color 140ms var(--ease-out);
    }

    .art-copy-btn:hover {
      background: rgba(47, 123, 246, 0.35);
    }

    .art-pre {
      margin: 0;
      padding: 14px 16px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.6;
      color: #e4ecff;
    }

    .art-pre code {
      padding: 0;
      background: transparent;
      color: inherit;
      font-size: inherit;
      word-break: normal;
    }

    .art-table-wrap {
      margin: 1.4em 0;
      overflow-x: auto;
      border-radius: 14px;
      background: var(--surface);
      box-shadow: var(--shadow-card);
      max-width: 100%;
    }

    .art-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13.5px;
      line-height: 1.48;
      text-align: left;
    }

    .art-table th,
    .art-table td {
      padding: 10px 13px;
      border-bottom: 1px solid var(--hair);
      vertical-align: top;
    }

    .art-table th {
      font-family: var(--font-mono);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--muted);
      background: var(--surface-alt);
      white-space: normal;
    }

    .art-table code {
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    .art-table tbody tr:last-child td {
      border-bottom: 0;
    }

    .art-toc {
      position: sticky;
      top: 84px;
      padding: 16px;
      border-radius: 16px;
      background: var(--surface);
      box-shadow: var(--shadow-card);
      display: grid;
      gap: 10px;
    }

    .art-toc-title {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
    }

    .art-toc-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 6px;
    }

    .art-toc-list a {
      display: block;
      padding: 4px 0;
      font-size: 13px;
      line-height: 1.4;
      color: var(--muted);
      text-decoration: none;
      transition: color 140ms var(--ease-out);
    }

    .art-toc-list a:hover {
      color: var(--accent);
    }

    .art-nav-footer {
      margin-top: 40px;
      padding-top: 24px;
      border-top: 1px solid var(--hair);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
    }

    .art-nav-card {
      padding: 16px 18px;
      border-radius: 14px;
      background: var(--surface);
      box-shadow: var(--shadow-card);
      text-decoration: none;
      color: var(--ink);
      display: grid;
      gap: 4px;
      transition: transform 160ms var(--ease-out), box-shadow 160ms var(--ease-out);
    }

    .art-nav-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 0 1.5px var(--ember), var(--shadow-md);
    }

    .art-nav-card span {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--accent);
    }

    .art-nav-card strong {
      font-size: 14.5px;
      line-height: 1.35;
    }

    @media (max-width: 960px) {
      .art-reader-grid {
        grid-template-columns: 1fr;
      }
      .art-toc {
        position: static;
        order: -1;
      }
    }

    @media (max-width: 767px) {
      .art-grid,
      .art-nav-footer {
        grid-template-columns: 1fr;
      }
    }
  </style>`;

function renderHeader(base, currentIsArticles) {
  return `  <header class="site-header is-scrolled">
    <div class="header-inner">
      <a href="${base}index.html" class="brand-mark">
        <span class="brand-glyph" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="plintaHdrWarm" x1="10" y1="12" x2="36" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffb800"/>
                <stop offset="55%" stop-color="#ff9a3c"/>
                <stop offset="100%" stop-color="#e87918"/>
              </linearGradient>
              <linearGradient id="plintaHdrCool" x1="54" y1="10" x2="28" y2="52" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#29abe2"/>
                <stop offset="52%" stop-color="#2f7bf6"/>
                <stop offset="100%" stop-color="#1a5fdf"/>
              </linearGradient>
            </defs>
            <path d="M13 33.5L23.5 14.5C24.4 12.9 26.1 12 27.9 12H34.5L24.2 31H30.8L25.5 41.2H16.2C12.8 41.2 11.1 37 13 33.5Z" fill="url(#plintaHdrWarm)"/>
            <path d="M15.5 41.2H31.2L26.8 52H18.4C14.8 52 12.6 48.2 14.1 44.8L15.5 41.2Z" fill="#d97706"/>
            <path d="M51 30.5L40.5 49.5C39.6 51.1 37.9 52 36.1 52H29.5L39.8 33H33.2L38.5 22.8H47.8C51.2 22.8 52.9 27 51 30.5Z" fill="url(#plintaHdrCool)"/>
            <path d="M48.5 22.8H32.8L37.2 12H45.6C49.2 12 51.4 15.8 49.9 19.2L48.5 22.8Z" fill="#1a5fdf"/>
          </svg>
        </span>
        <span>Plinta</span>
      </a>

      <nav aria-label="Primary Navigation">
        <ul id="primary-nav-list" class="nav-links">
          <li><a href="${base}tools.html" class="nav-link" data-i18n="navTools">Tools (47)</a></li>
          <li><a href="${base}articles.html" class="nav-link"${currentIsArticles ? ' aria-current="page"' : ""} data-i18n="navArticles">Articles</a></li>
          <li><a href="${base}history.html" class="nav-link" data-i18n="navHistory">History</a></li>
          <li><a href="${base}godmode.html" class="nav-link" data-i18n="navGodMode">God-Mode</a></li>
          <li><a href="${base}prompts.html" class="nav-link" data-i18n="navAiPrompts">Prompts</a></li>
          <li><a href="${base}index.html#encyclopedia" class="nav-link" data-i18n="navGlossary">Glossary</a></li>
          <li><a href="${base}roadmap.html" class="nav-link" data-i18n="navRoadmap">Roadmap</a></li>
        </ul>
      </nav>

      <div class="header-controls">
        <button type="button" id="header-cmdk-trigger" class="header-cmdk-btn" title="Search everything (Ctrl+K)"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="sr-only">Search everything </span><span>Ctrl K</span></button>
        <button type="button" id="theme-toggle" class="theme-switch" aria-pressed="false" aria-label="Toggle dark theme" data-i18n-title="themeTitle" title="Switch Dark / Light Theme">
          <span class="theme-switch-thumb" aria-hidden="true"></span>
          <span class="theme-icon theme-icon-sun" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          </span>
          <span class="theme-icon theme-icon-moon" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </span>
        </button>

        <div class="lang-dropdown">
          <button type="button" id="lang-trigger" class="lang-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="lang-menu">
            <span id="lang-trigger-flag" class="flag-wrap"><svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.6"/><path d="M12 0V16M0 8H24" stroke="#fff" stroke-width="4.5"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.5"/></svg></span>
            <span id="lang-trigger-name">English</span>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
          <div id="lang-menu" class="lang-menu" role="listbox" aria-label="Choose Language"></div>
        </div>

        <button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-expanded="false" aria-controls="primary-nav-list" aria-label="Menu">
          <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true"><line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" stroke-width="1.8"/><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" stroke-width="1.8"/></svg>
        </button>
      </div>
    </div>
    <div id="scroll-progress-bar" class="scroll-progress-bar" aria-hidden="true"></div>
  </header>`;
}

function renderFooter(base) {
  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-top-grid">
        <div>
          <h2 class="footer-cta-title" data-i18n="supportTitle">Build &amp; ship better sites for free</h2>
          <p class="footer-cta-sub" data-i18n="supportDesc">Open-source visual craft education, 47 browser-local tools, bilingual engineering notes, and the Plinta auto-routing AI skill.</p>
        </div>

        <div>
          <h3 class="footer-col-title" data-i18n="footerResources">Resources</h3>
          <ul class="footer-col-links">
            <li><a href="${base}tools.html" data-i18n="navTools">Tools (47)</a></li>
            <li><a href="${base}articles.html" data-i18n="navArticles">Articles</a></li>
            <li><a href="${base}history.html" data-i18n="navHistory">History</a></li>
            <li><a href="${base}godmode.html" data-i18n="navGodMode">God-Mode</a></li>
            <li><a href="${base}prompts.html" data-i18n="navAiPrompts">Prompts</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title" data-i18n="footerProject">Project</h3>
          <ul class="footer-col-links">
            <li><a href="${base}roadmap.html" data-i18n="navRoadmap">Roadmap</a></li>
            <li><a href="${base}rss.xml">RSS Feed</a></li>
            <li><a href="${base}llms.txt">llms.txt</a></li>
            <li><a href="https://github.com/tanev-design/plinta" target="_blank" rel="noopener noreferrer">GitHub (MIT)</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-meta-bar">
        <span data-i18n="footerTag">Open 14-Language Visual Reference for Modern AI Web Designers</span>
        <span data-i18n="footerLegal">MIT License &middot; Zero Tracking &middot; Zero Paywalls</span>
      </div>
    </div>

    <div class="footer-wordmark-stage">
      <div class="footer-ember-glow" aria-hidden="true"></div>
      <a href="#top" class="footer-wordmark" aria-label="Back to top of Plinta">Plinta</a>
    </div>
  </footer>`;
}

const ARTICLE_INLINE_SCRIPT = `  <script>
    (function(){
      var root = document.documentElement;
      var btns = document.querySelectorAll("[data-set-art-lang]");
      function syncBtns(active) {
        btns.forEach(function(b){
          var on = b.getAttribute("data-set-art-lang") === active;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }
      var initial = root.getAttribute("data-lang") === "bg" ? "bg" : "en";
      syncBtns(initial);
      btns.forEach(function(b){
        b.addEventListener("click", function(){
          var code = b.getAttribute("data-set-art-lang");
          root.setAttribute("data-article-lang", code);
          syncBtns(code);
        });
      });
      var obs = new MutationObserver(function(){
        var g = root.getAttribute("data-lang") === "bg" ? "bg" : "en";
        root.removeAttribute("data-article-lang");
        syncBtns(g);
      });
      obs.observe(root, { attributes: true, attributeFilter: ["data-lang"] });

      document.querySelectorAll("[data-art-copy]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var wrap = btn.closest(".art-code-wrap");
          var code = wrap ? wrap.querySelector("pre code") : null;
          var txt = code ? code.textContent : "";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).catch(function(){});
          }
          var prev = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(function(){ btn.textContent = prev; }, 1600);
        });
      });
    })();
  </script>`;

function renderArticlePage(article, prevArticle, nextArticle) {
  const base = "../";
  const ld = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title_en,
    description: article.description_en,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: ["en", "bg"],
    author: { "@type": "Organization", name: "Plinta", url: "https://github.com/tanev-design/plinta" },
    publisher: { "@type": "Organization", name: "Plinta", url: "https://github.com/tanev-design/plinta" },
    url: `${SITE_URL}/articles/${article.slug}.html`
  };

  const tocEnHtml = article.tocEn.map((t) => `<li><a href="#${escHtml(t.id)}">${escHtml(t.title)}</a></li>`).join("");
  const tocBgHtml = (article.tocBg.length ? article.tocBg : article.tocEn)
    .map((t) => `<li><a href="#${escHtml(t.id)}">${escHtml(t.title)}</a></li>`)
    .join("");

  const tagsHtml = article.tags.map((tag) => `<span class="art-tag">${escHtml(tag)}</span>`).join("");

  const navCards = [];
  if (prevArticle) {
    navCards.push(
      `<a href="${escHtml(prevArticle.slug)}.html" class="art-nav-card">` +
        `<span><span class="art-lang-en">&larr; Previous Article</span><span class="art-lang-bg">&larr; Предишна статия</span></span>` +
        `<strong><span class="art-lang-en">${escHtml(prevArticle.title_en)}</span><span class="art-lang-bg">${escHtml(prevArticle.title_bg)}</span></strong>` +
      `</a>`
    );
  }
  if (nextArticle) {
    navCards.push(
      `<a href="${escHtml(nextArticle.slug)}.html" class="art-nav-card">` +
        `<span><span class="art-lang-en">Next Article &rarr;</span><span class="art-lang-bg">Следваща статия &rarr;</span></span>` +
        `<strong><span class="art-lang-en">${escHtml(nextArticle.title_en)}</span><span class="art-lang-bg">${escHtml(nextArticle.title_bg)}</span></strong>` +
      `</a>`
    );
  }

  return `<!DOCTYPE html>
<html lang="en" data-lang="en" data-base="${base}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
${renderHeadBoot(base)}
  <title>${escHtml(article.title_en)} | Plinta Articles</title>
  <meta name="description" content="${escHtml(article.description_en)}">
  <meta property="og:title" content="${escHtml(article.title_en)} | Plinta">
  <meta property="og:description" content="${escHtml(article.description_en)}">
  <meta property="og:type" content="article">
  <meta property="og:image" content="../assets/plinta/hero-plinth.jpg">
  <link rel="alternate" type="application/rss+xml" title="Plinta Engineering Articles" href="../rss.xml">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <link rel="preload" href="../fonts/golos-text-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../fonts/golos-text-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="../css/fonts.css">
  <link rel="stylesheet" href="../css/tokens.css">
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="../css/plinta-os.css">
${ARTICLE_STYLES}
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
</head>
<body id="top">
  <a href="#main-content" class="skip-link" data-i18n="skipLink">Skip to content</a>
${renderHeader(base, true)}

  <main id="main-content" class="art-page-main">
    <div class="container">
      <div class="art-index-head">
        <div class="art-kicker-row">
          <a href="../articles.html" class="art-breadcrumb">
            <span class="art-lang-en">&larr; All Engineering Articles</span>
            <span class="art-lang-bg">&larr; Всички инженерни статии</span>
          </a>
          <div class="art-head-tools">
            <div class="art-lang-switch" role="group" aria-label="Article language">
              <button type="button" class="art-lang-btn is-active" data-set-art-lang="en" aria-pressed="true">EN</button>
              <button type="button" class="art-lang-btn" data-set-art-lang="bg" aria-pressed="false">BG</button>
            </div>
            <a href="../rss.xml" class="art-rss-pill">RSS</a>
          </div>
        </div>

        <div class="art-meta-row">
          <span class="art-cat-badge"><span class="art-lang-en">${escHtml(article.category_en)}</span><span class="art-lang-bg">${escHtml(article.category_bg)}</span></span>
          <time datetime="${escHtml(article.date)}"><span class="art-lang-en">${escHtml(formatDateEn(article.date))}</span><span class="art-lang-bg">${escHtml(formatDateBg(article.date))}</span></time>
          <span>&middot;</span>
          <span><span class="art-lang-en">${article.readMinEn} min read</span><span class="art-lang-bg">${article.readMinBg} мин четене</span></span>
        </div>

        <h1 class="art-h1"><span class="art-lang-en">${escHtml(article.title_en)}</span><span class="art-lang-bg">${escHtml(article.title_bg)}</span></h1>
        <p class="art-lead"><span class="art-lang-en">${escHtml(article.description_en)}</span><span class="art-lang-bg">${escHtml(article.description_bg)}</span></p>
        <div class="art-tag-row">${tagsHtml}</div>
      </div>

      <div class="art-reader-grid">
        <article class="art-prose">
          <div class="art-lang-en">
${article.htmlEn}
          </div>
          <div class="art-lang-bg">
${article.htmlBg || article.htmlEn}
          </div>
        </article>

        <aside class="art-toc" aria-label="Table of contents">
          <div class="art-toc-title"><span class="art-lang-en">On This Page</span><span class="art-lang-bg">Съдържание</span></div>
          <ul class="art-toc-list art-lang-en">${tocEnHtml}</ul>
          <ul class="art-toc-list art-lang-bg">${tocBgHtml}</ul>
          <div style="border-top:1px solid var(--hair);padding-top:10px;display:grid;gap:6px;">
            <a href="../tools.html#ai-vram" style="font-size:12.5px;color:var(--accent);text-decoration:none;font-weight:600;">Local LLM VRAM Calc &rarr;</a>
            <a href="../tools.html#ai-tokens" style="font-size:12.5px;color:var(--accent);text-decoration:none;font-weight:600;">Token &amp; Cost Estimator &rarr;</a>
            <a href="../tools.html#ai-mcp-schema" style="font-size:12.5px;color:var(--accent);text-decoration:none;font-weight:600;">MCP Schema Tester &rarr;</a>
          </div>
        </aside>
      </div>

      <nav class="art-nav-footer" aria-label="Related articles">
        <a href="../articles.html" class="art-nav-card">
          <span><span class="art-lang-en">Index</span><span class="art-lang-bg">Индекс</span></span>
          <strong><span class="art-lang-en">Back to all Plinta Articles</span><span class="art-lang-bg">Обратно към всички статии в Plinta</span></strong>
        </a>
        ${navCards.join("\n        ")}
      </nav>
    </div>
  </main>

${renderFooter(base)}

  <script src="../js/config.js" defer></script>
  <script src="../js/flags-and-icons.js" defer></script>
  <script src="../js/plinta-i18n.js" defer></script>
  <script src="../js/app.js" defer></script>
  <script src="../js/plinta-shell.js" defer></script>
${ARTICLE_INLINE_SCRIPT}
</body>
</html>
`;
}

function renderIndexPage(articles) {
  const base = "";
  const cardsHtml = articles
    .map((a) => {
      const tagsHtml = a.tags.slice(0, 4).map((t) => `<span class="art-tag">${escHtml(t)}</span>`).join("");
      return `        <a href="articles/${escHtml(a.slug)}.html" class="art-card">
          <div class="art-meta-row">
            <span class="art-cat-badge"><span class="art-lang-en">${escHtml(a.category_en)}</span><span class="art-lang-bg">${escHtml(a.category_bg)}</span></span>
            <time datetime="${escHtml(a.date)}"><span class="art-lang-en">${escHtml(formatDateEn(a.date))}</span><span class="art-lang-bg">${escHtml(formatDateBg(a.date))}</span></time>
            <span>&middot;</span>
            <span><span class="art-lang-en">${a.readMinEn} min</span><span class="art-lang-bg">${a.readMinBg} мин</span></span>
          </div>
          <h2 class="art-card-title"><span class="art-lang-en">${escHtml(a.title_en)}</span><span class="art-lang-bg">${escHtml(a.title_bg)}</span></h2>
          <p class="art-card-desc"><span class="art-lang-en">${escHtml(a.description_en)}</span><span class="art-lang-bg">${escHtml(a.description_bg)}</span></p>
          <div class="art-tag-row">${tagsHtml}</div>
          <span class="art-card-cta"><span class="art-lang-en">Read article &rarr;</span><span class="art-lang-bg">Прочети статията &rarr;</span></span>
        </a>`;
    })
    .join("\n");

  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Plinta Engineering Articles",
    description: "Measured, zero-filler engineering notes on local LLMs, deterministic UI verification, MCP tool craft, and anti-slop frontend systems.",
    url: `${SITE_URL}/articles.html`,
    inLanguage: ["en", "bg"]
  };

  return `<!DOCTYPE html>
<html lang="en" data-lang="en" data-base="">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
${renderHeadBoot(base)}
  <title>Engineering Articles (Local AI, MCP &amp; Ground-Truth UI) | Plinta</title>
  <meta name="description" content="Zero-filler bilingual engineering notes (EN & BG) on running local MoE models on 12 GB GPUs, deterministic Playwright + axe-core verification, and anti-slop web craft.">
  <meta property="og:title" content="Plinta Engineering Articles">
  <meta property="og:description" content="Real hardware measurements, local AI workflows, and deterministic browser verification notes in English and Bulgarian.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/plinta/hero-plinth.jpg">
  <link rel="alternate" type="application/rss+xml" title="Plinta Engineering Articles" href="rss.xml">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">

  <link rel="preload" href="fonts/golos-text-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/golos-text-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>

  <link rel="stylesheet" href="css/fonts.css">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/plinta-os.css">
${ARTICLE_STYLES}
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
</head>
<body id="top">
  <a href="#main-content" class="skip-link" data-i18n="skipLink">Skip to content</a>
${renderHeader(base, true)}

  <main id="main-content" class="art-page-main">
    <div class="container">
      <div class="art-index-head">
        <div class="art-kicker-row">
          <span class="art-kicker">PLINTA &middot; ENGINEERING ARTICLES &middot; EN + BG</span>
          <div class="art-head-tools">
            <div class="art-lang-switch" role="group" aria-label="Article language">
              <button type="button" class="art-lang-btn is-active" data-set-art-lang="en" aria-pressed="true">EN</button>
              <button type="button" class="art-lang-btn" data-set-art-lang="bg" aria-pressed="false">BG</button>
            </div>
            <a href="rss.xml" class="art-rss-pill">RSS Feed</a>
          </div>
        </div>
        <h1 class="art-h1">
          <span class="art-lang-en">Field Notes: Local AI &amp; Verified Web Craft</span>
          <span class="art-lang-bg">Инженерни бележки: Локален AI и проверен уеб занаят</span>
        </h1>
        <p class="art-lead">
          <span class="art-lang-en">Measured hardware experiments, deterministic browser verification workflows, and honest engineering notes built straight from Markdown. Zero hype, zero filler.</span>
          <span class="art-lang-bg">Измерени хардуерни експерименти, детерминистични браузър проверки и честни инженерни бележки, компилирани директно от Markdown. Без празни приказки.</span>
        </p>
      </div>

      <section aria-label="Published articles" class="art-grid">
${cardsHtml}
      </section>
    </div>
  </main>

${renderFooter(base)}

  <script src="js/config.js" defer></script>
  <script src="js/flags-and-icons.js" defer></script>
  <script src="js/plinta-i18n.js" defer></script>
  <script src="js/app.js" defer></script>
  <script src="js/plinta-shell.js" defer></script>
${ARTICLE_INLINE_SCRIPT}
</body>
</html>
`;
}

function renderRss(articles) {
  const items = articles
    .map((a) => {
      const link = `${SITE_URL}/articles/${a.slug}.html`;
      return `    <item>
      <title>${escXml(a.title_en)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <pubDate>${escXml(formatRssDate(a.date))}</pubDate>
      <category>${escXml(a.category_en)}</category>
      <description>${escXml(a.description_en)}</description>
    </item>`;
    })
    .join("\n");

  const latestDate = articles.length ? formatRssDate(articles[0].date) : new Date().toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Plinta Engineering Articles</title>
    <link>${escXml(SITE_URL + "/articles.html")}</link>
    <atom:link href="${escXml(SITE_URL + "/rss.xml")}" rel="self" type="application/rss+xml"/>
    <description>Measured, zero-filler engineering notes on local LLMs, deterministic UI verification, MCP tool craft, and anti-slop frontend systems.</description>
    <language>en</language>
    <lastBuildDate>${escXml(latestDate)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function main() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    throw new Error(`Articles directory not found: ${ARTICLES_DIR}`);
  }
  const mdFiles = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b));

  const articles = mdFiles.map((file) => {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const { en, bg } = splitBilingual(body);
    const slug = meta.slug || file.replace(/\.md$/i, "");
    const renderedEn = renderMarkdown(en, "en");
    const renderedBg = bg ? renderMarkdown(bg, "bg") : { html: "", toc: [] };
    return {
      slug,
      date: meta.date || "2026-12-24",
      category_en: meta.category_en || "Engineering",
      category_bg: meta.category_bg || meta.category_en || "Инженерство",
      title_en: meta.title_en || slug,
      title_bg: meta.title_bg || meta.title_en || slug,
      description_en: meta.description_en || "",
      description_bg: meta.description_bg || meta.description_en || "",
      tags: (meta.tags || "").split(",").map((s) => s.trim()).filter(Boolean),
      htmlEn: renderedEn.html,
      tocEn: renderedEn.toc,
      htmlBg: renderedBg.html,
      tocBg: renderedBg.toc,
      readMinEn: estimateReadMin(en),
      readMinBg: estimateReadMin(bg || en)
    };
  });

  // Write individual article HTML pages
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    const prev = i > 0 ? articles[i - 1] : null;
    const next = i < articles.length - 1 ? articles[i + 1] : null;
    const html = renderArticlePage(a, prev, next);
    fs.writeFileSync(path.join(ARTICLES_DIR, `${a.slug}.html`), html, "utf8");
  }

  // Write articles.html index and rss.xml
  fs.writeFileSync(path.join(ROOT, "articles.html"), renderIndexPage(articles), "utf8");
  fs.writeFileSync(path.join(ROOT, "rss.xml"), renderRss(articles), "utf8");

  console.log(`Built ${articles.length} articles -> articles.html, articles/*.html, rss.xml`);
}

main();
