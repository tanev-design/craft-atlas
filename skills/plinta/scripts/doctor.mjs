#!/usr/bin/env node
/**
 * Plinta Skill Health & Environment Doctor
 * Usage: node scripts/doctor.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(__dirname, "..");

const required = [
  "SKILL.md",
  "README.md",
  "scripts/route.mjs",
  "scripts/gate.mjs",
  "scripts/doctor.mjs",
  "references/01-art-direction-and-history.md",
  "references/02-design-systems-and-ui.md",
  "references/03-motion-and-3d.md",
  "references/04-frontend-frameworks.md",
  "references/05-backend-and-databases.md",
  "references/06-security-and-auth.md",
  "references/07-seo-aio-geo.md",
  "references/08-debugging-and-perf.md",
  "references/09-testing-and-launch.md",
  "references/10-local-first-web-tools.md",
  "references/11-copywriting-and-i18n.md",
  "references/12-routing-and-modes.md",
  "references/13-motion-editorial-anti-slop.md"
];

let missing = 0;
for (const rel of required) {
  const full = path.join(skillRoot, rel);
  const ok = fs.existsSync(full) && fs.statSync(full).size > 80;
  if (!ok) {
    console.log(`  [FAIL] Missing or empty: ${rel}`);
    missing++;
  }
}

const skillMd = fs.readFileSync(path.join(skillRoot, "SKILL.md"), "utf8");
const lines = skillMd.split(/\r?\n/).length;
const hasFrontmatter = skillMd.startsWith("---\nname: plinta") || skillMd.startsWith("---\r\nname: plinta");

console.log(`Plinta Doctor: ${required.length - missing}/${required.length} files healthy | SKILL.md = ${lines} lines | Frontmatter = ${hasFrontmatter ? "OK" : "BAD"} | Node = ${process.version}`);
process.exit(missing === 0 && hasFrontmatter ? 0 : 1);
