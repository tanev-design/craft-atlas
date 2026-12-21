#!/usr/bin/env node
/**
 * Builds fast single-request runtime bundles (plinta-i18n.js & plinta-terms.js)
 * from clean modular source files so pages reload in 1 parallel burst with zero waterfall.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.argv[2] || "D:\\Craft-Atlas");

const I18N_FILES = [
  "js/i18n-ui.js",
  "js/i18n-locales-a.js",
  "js/i18n-locales-b.js",
  "js/i18n-locales-c.js"
];

const TERM_FILES = [
  "js/data-terms.js",
  "js/data-ai-terms.js",
  "js/data-expanded-terms.js",
  "js/data-deep-terms.js",
  "js/data-2026-terms.js",
  "js/data-stack-terms.js",
  "js/data-backend-terms.js",
  "js/data-devops-terms.js",
  "js/data-aieng-terms.js",
  "js/data-art-arch-terms.js"
];

function bundle(list, outRel, header) {
  const joined = [header]
    .concat(list.map((rel) => `/* --- ${rel} --- */\n` + fs.readFileSync(path.join(ROOT, rel), "utf8")))
    .join("\n;\n");
  fs.writeFileSync(path.join(ROOT, outRel), joined, "utf8");
  const kb = Math.round(Buffer.byteLength(joined, "utf8") / 1024);
  console.log(`Built ${outRel} (${list.length} modules -> ${kb} KB)`);
}

bundle(I18N_FILES, "js/plinta-i18n.js", "/* Plinta Combined 14-Language Bundle (Auto-built) */");
bundle(TERM_FILES, "js/plinta-terms.js", "/* Plinta Combined 650-Term Lexicon Bundle (Auto-built) */");
