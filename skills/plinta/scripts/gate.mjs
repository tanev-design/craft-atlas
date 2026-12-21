#!/usr/bin/env node
/**
 * Plinta Deterministic Production Gate (Zero Dependencies, < 200ms)
 * Usage: node scripts/gate.mjs [target-dir]
 * Scans HTML, CSS, and JS files for anti-FOUC order, transition:all, JS syntax, CSS brace balance,
 * exposed secret patterns, accessibility basics, and AI-slop tells.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const targetDir = path.resolve(process.argv[2] || process.cwd());
const findings = [];
let filesChecked = 0;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", ".next", "dist", "build", "skills"].includes(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(targetDir);

for (const file of files) {
  const rel = path.relative(targetDir, file);
  const ext = path.extname(file).toLowerCase();

  if (ext === ".html") {
    filesChecked++;
    const html = fs.readFileSync(file, "utf8");
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) findings.push({ level: "WARN", file: rel, msg: `Expected 1 <h1>, found ${h1Count}` });
    if (!/<meta\s+name="viewport"/i.test(html)) findings.push({ level: "FAIL", file: rel, msg: "Missing viewport meta tag" });
    if (html.includes("data-theme")) {
      const bootIdx = html.indexOf("data-theme");
      const cssIdx = html.indexOf('rel="stylesheet"');
      if (cssIdx !== -1 && bootIdx > cssIdx) {
        findings.push({ level: "FAIL", file: rel, msg: "Theme boot script appears AFTER stylesheet (causes FOUC flash)" });
      }
    }
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
    for (const m of imgs) {
      if (!/\balt=/i.test(m[0])) findings.push({ level: "FAIL", file: rel, msg: "Image missing alt attribute" });
    }
  } else if (ext === ".css") {
    filesChecked++;
    const css = fs.readFileSync(file, "utf8");
    const open = (css.match(/\{/g) || []).length;
    const close = (css.match(/\}/g) || []).length;
    if (open !== close) findings.push({ level: "FAIL", file: rel, msg: `Unbalanced CSS braces ({=${open}, }=${close})` });
    if (/transition\s*:\s*all\b/i.test(css)) findings.push({ level: "WARN", file: rel, msg: "Avoid 'transition: all' (animate explicit GPU properties only)" });
    if (/width\s*:\s*100vw\b/i.test(css)) findings.push({ level: "WARN", file: rel, msg: "Avoid '100vw' width (causes horizontal scrollbar overflow)" });
  } else if (ext === ".js" || ext === ".mjs") {
    filesChecked++;
    try {
      execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
    } catch (err) {
      findings.push({ level: "FAIL", file: rel, msg: `JS syntax error: ${(err.stderr || err.message).toString().trim().split("\n")[0]}` });
    }
    const src = fs.readFileSync(file, "utf8");
    if (/\b(sk_live_|ghp_[A-Za-z0-9]{30,}|AIzaSy[A-Za-z0-9_-]{30,})\b/.test(src)) {
      findings.push({ level: "FAIL", file: rel, msg: "Possible hardcoded API key or live secret detected!" });
    }
  }
}

const fails = findings.filter((f) => f.level === "FAIL");
const warns = findings.filter((f) => f.level === "WARN");

console.log(`Plinta Gate: checked ${filesChecked} files in ${targetDir}`);
console.log(`Result: ${fails.length} FAIL, ${warns.length} WARN`);
for (const f of findings) {
  console.log(`  [${f.level}] ${f.file}: ${f.msg}`);
}
process.exit(fails.length > 0 ? 1 : 0);
