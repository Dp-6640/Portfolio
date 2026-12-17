// Public SEO audit of every client site in lib/projects.ts.
// Fetches each homepage (data only, never executed) plus robots.txt and the sitemap,
// and writes tools/proof/out/audit.json. Run: node tools/proof/audit.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const out = join(here, "out");
mkdirSync(out, { recursive: true });

const src = readFileSync(join(root, "lib", "projects.ts"), "utf8");
const sites = [...src.matchAll(/title:\s*"([^"]+)"[\s\S]*?href:\s*"([^"]+)"[\s\S]*?domain:\s*"([^"]+)"/g)].map(
  (m) => ({ title: m[1], href: m[2], domain: m[3] })
);

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

async function get(url, ms = 25000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { redirect: "follow", signal: ctl.signal, headers: { "user-agent": UA } });
    const body = await r.text();
    return { ok: r.ok, status: r.status, url: r.url, body, type: r.headers.get("content-type") || "" };
  } catch (e) {
    return { ok: false, status: 0, url, body: "", error: String(e.message || e) };
  } finally {
    clearTimeout(t);
  }
}

const attr = (html, re) => {
  const m = html.match(re);
  return m ? m[1].replace(/\s+/g, " ").trim() : null;
};

function jsonLdTypes(html) {
  const types = new Set();
  const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const walk = (n) => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) return n.forEach(walk);
    const t = n["@type"];
    if (t) (Array.isArray(t) ? t : [t]).forEach((x) => types.add(String(x)));
    for (const v of Object.values(n)) if (v && typeof v === "object") walk(v);
  };
  for (const b of blocks) {
    try {
      walk(JSON.parse(b.trim()));
    } catch {
      /* malformed JSON-LD is recorded as unparsed */
      types.add("(unparsed)");
    }
  }
  return { count: blocks.length, types: [...types] };
}

function seoPlugin(html) {
  if (/Rank Math/i.test(html)) return "Rank Math";
  if (/Yoast SEO/i.test(html)) return "Yoast SEO";
  if (/All in One SEO/i.test(html)) return "All in One SEO";
  if (/SEOPress/i.test(html)) return "SEOPress";
  return null;
}

function platform(html) {
  if (/wp-content|wp-includes/i.test(html)) return "WordPress";
  if (/cdn\.shopify\.com|Shopify\.theme/i.test(html)) return "Shopify";
  if (/static\.wixstatic|wix\.com/i.test(html)) return "Wix";
  if (/squarespace/i.test(html)) return "Squarespace";
  return null;
}

const results = [];
for (const s of sites) {
  const page = await get(s.href);
  const h = page.body || "";
  const base = page.ok ? new URL(page.url).origin : new URL(s.href).origin;
  const robots = await get(base + "/robots.txt", 15000);
  const sitemapFromRobots = robots.ok ? attr(robots.body, /^\s*sitemap:\s*(\S+)/im) : null;
  let sitemap = null;
  for (const u of [sitemapFromRobots, base + "/sitemap_index.xml", base + "/sitemap.xml", base + "/wp-sitemap.xml"].filter(Boolean)) {
    const r = await get(u, 15000);
    if (r.ok && /<(urlset|sitemapindex)/i.test(r.body)) {
      sitemap = r.url;
      break;
    }
  }
  const row = {
    ...s,
    status: page.status,
    live: page.ok,
    finalUrl: page.url,
    https: page.url.startsWith("https://"),
    error: page.error || null,
    platform: platform(h),
    seoPlugin: seoPlugin(h),
    title: attr(h, /<title[^>]*>([\s\S]*?)<\/title>/i),
    description: attr(h, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ??
      attr(h, /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i),
    canonical: attr(h, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i),
    ogTitle: attr(h, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i),
    ogImage: attr(h, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i),
    robotsMeta: attr(h, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i),
    h1Count: (h.match(/<h1[\s>]/gi) || []).length,
    viewport: /<meta[^>]+name=["']viewport["']/i.test(h),
    jsonLd: jsonLdTypes(h),
    robotsTxt: robots.ok && !/<html/i.test(robots.body),
    sitemap,
    mapsLink: /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|g\.page\//i.test(h),
  };
  results.push(row);
  console.log(
    `${row.live ? "LIVE" : "DOWN"} ${String(row.status).padEnd(3)} ${s.domain.padEnd(32)} ${row.platform ?? "-"} | ${row.seoPlugin ?? "-"} | ld:${row.jsonLd.types.join(",") || "-"} | sitemap:${row.sitemap ? "y" : "n"} | maps:${row.mapsLink ? "y" : "n"}`
  );
}

writeFileSync(join(out, "audit.json"), JSON.stringify({ checked: new Date().toISOString(), results }, null, 2));
console.log(`\n${results.filter((r) => r.live).length}/${results.length} live. Wrote ${join(out, "audit.json")}`);
