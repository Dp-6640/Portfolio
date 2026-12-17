// Runs Lighthouse (desktop and mobile) on every live client site and keeps the JSON and HTML reports.
// Reads tools/proof/out/audit.json. Run: node tools/proof/lighthouse.mjs [--only domain,domain]
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "out", "lighthouse");
mkdirSync(out, { recursive: true });

const audit = JSON.parse(readFileSync(join(here, "out", "audit.json"), "utf8"));
const onlyArg = process.argv.indexOf("--only");
const only = onlyArg > 0 ? process.argv[onlyArg + 1].split(",") : null;
const skip = new Set(["sterlingtyres.co.uk", "thedetaildocs.net"]); // unreachable on 2026-12-16

const sites = audit.results.filter((r) => !skip.has(r.domain) && (!only || only.includes(r.domain)));
const summary = existsSync(join(out, "summary.json")) ? JSON.parse(readFileSync(join(out, "summary.json"), "utf8")) : {};

for (const s of sites) {
  const url = s.live ? s.finalUrl : s.href;
  for (const form of ["desktop", "mobile"]) {
    const base = join(out, `${s.domain}.${form}`);
    const args = [
      "--yes", "lighthouse@12", url,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json", "--output=html", `--output-path=${base}`,
      "--chrome-flags=--headless=new --no-first-run --disable-extensions",
      "--quiet",
    ];
    if (form === "desktop") args.push("--preset=desktop");
    const t0 = Date.now();
    const r = spawnSync("npx", args, { shell: true, encoding: "utf8", timeout: 240000 });
    let scores = null;
    try {
      const j = JSON.parse(readFileSync(`${base}.report.json`, "utf8"));
      scores = Object.fromEntries(Object.entries(j.categories).map(([k, v]) => [k, v.score == null ? null : Math.round(v.score * 100)]));
      scores.fetchTime = j.fetchTime;
      scores.finalUrl = j.finalDisplayedUrl || j.finalUrl;
    } catch {
      scores = { error: (r.stderr || "").slice(-400) };
    }
    summary[s.domain] = { ...(summary[s.domain] || {}), [form]: scores };
    writeFileSync(join(out, "summary.json"), JSON.stringify(summary, null, 2));
    console.log(`${s.domain.padEnd(32)} ${form.padEnd(7)} ${JSON.stringify(scores)} ${(Date.now() - t0) / 1000}s`);
  }
}
console.log("done");
