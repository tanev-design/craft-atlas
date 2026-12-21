#!/usr/bin/env node
/**
 * Plinta Local Static Server with Production-Grade Immutable Font & Asset Caching
 * Eliminates F5 font/image re-fetch flashes during local preview.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

const root = path.resolve(process.argv[2] || "D:\\Craft-Atlas");
const port = Number(process.argv[3] || 4400);

function resolveFile(urlPath) {
  const clean = path.normalize(decodeURIComponent((urlPath || "/").split("?")[0])).replace(/^([/\\])+/, "");
  const base = path.join(root, clean);
  if (!base.startsWith(root)) return null;
  for (const cand of [base, path.join(base, "index.html"), base + ".html"]) {
    try { if (fs.statSync(cand).isFile()) return cand; } catch {}
  }
  return null;
}

const server = http.createServer((req, res) => {
  const found = resolveFile(req.url);
  const file = found || path.join(root, "404.html");
  if (!fs.existsSync(file)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(file).toLowerCase();
  let cache = "no-cache";
  if (ext === ".woff2" || path.basename(file) === "fonts.css") cache = "public, max-age=31536000, immutable";
  else if (ext === ".jpg" || ext === ".png" || ext === ".webp" || ext === ".svg") cache = "public, max-age=86400";

  res.writeHead(found ? 200 : 404, {
    "content-type": MIME[ext] || "application/octet-stream",
    "cache-control": cache
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Plinta server running at http://127.0.0.1:${port}/ (immutable fonts enabled)`);
});
