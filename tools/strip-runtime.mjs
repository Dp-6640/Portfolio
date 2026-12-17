// After `next build` (output: "export"), remove Next's client runtime from the exported pages.
// The pages are server-rendered HTML with no client components; their behaviour comes from the plain
// scripts in public/assets. Without React hydrating the same DOM, those scripts never fight React,
// and each page ships far less JavaScript. Run: node tools/strip-runtime.mjs [outDir]
import { readFileSync, writeFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const out = process.argv[2] || "out";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let pages = 0;
let removed = 0;
for (const file of walk(out)) {
  if (extname(file) !== ".html") continue;
  let html = readFileSync(file, "utf8");
  const before = html.length;
  html = html
    // the framework's chunks, and the preloads for them
    .replace(/<script\b[^>]*\bsrc="\/_next\/[^"]*"[^>]*>\s*<\/script>/g, "")
    .replace(/<link\b[^>]*\bhref="\/_next\/[^"]*"[^>]*\/?>/g, "")
    // the React Server Components payload pushed into self.__next_f
    .replace(/<script\b[^>]*>\s*\(?self\.__next_f[\s\S]*?<\/script>/g, "")
    // the empty markers React leaves between server-rendered siblings
    .replace(/<!--\/?\$[!?]?-->/g, "");
  // React hoists a copy of each modulepreload and keeps the original: keep the first of each
  const seen = new Set();
  html = html.replace(/<link rel="modulepreload" href="([^"]+)"\/?>/g, (m, href) => (seen.has(href) ? "" : (seen.add(href), m)));
  if (/_next\/static|__next_f/.test(html)) throw new Error(`runtime left in ${file}`);
  writeFileSync(file, html);
  pages++;
  removed += before - html.length;
}

// the RSC payload files and the framework's static folder are no longer referenced
for (const file of walk(out)) if (extname(file) === ".txt" && !file.endsWith("llms.txt") && !file.endsWith("robots.txt")) rmSync(file);
rmSync(join(out, "_next"), { recursive: true, force: true });
// and the per-route folders that only held those payload files
for (const name of readdirSync(out)) {
  const p = join(out, name);
  if (statSync(p).isDirectory() && walk(p).length === 0) rmSync(p, { recursive: true });
}

console.log(`strip-runtime: ${pages} pages, ${(removed / 1024).toFixed(1)} KB of runtime markup removed, out/_next deleted`);
