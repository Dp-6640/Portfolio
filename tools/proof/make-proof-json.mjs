// Collects the measured proof into lib/proof.json for the page: Google Business Profile listings,
// Lighthouse scores and the structured-data counts from the audit. Run: node tools/proof/make-proof-json.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const read = (p) => JSON.parse(readFileSync(p, "utf8"));

const { sites } = read(join(root, "lib", "sites.json"));
const domains = new Set(sites.map((s) => s.domain));
const gbpRaw = read(join(here, "out", "gbp2x", "results.json"));
const audit = read(join(here, "out", "audit.json"));
const lh = read(join(here, "out", "lighthouse", "summary.json"));

// A Maps place link carries the listing's coordinates; its customer id (the second half of the feature id
// 0x...:0x...) opens the same listing without them: https://maps.google.com/?cid=<decimal>
const cidLink = (url) => {
  const m = /!1s0x[0-9a-f]+:0x([0-9a-f]+)/i.exec(url);
  if (!m) throw new Error("no feature id in " + url);
  return "https://maps.google.com/?cid=" + BigInt("0x" + m[1]).toString();
};

const gbp = gbpRaw.results
  .filter((r) => domains.has(r.domain))
  .map(({ domain, name, rating, reviews, category, mapsUrl }) => ({ domain, name, rating, reviews, category, mapsUrl: cidLink(mapsUrl) }))
  .sort((a, b) => b.reviews - a.reviews);

const LOCAL = /LocalBusiness|GeneralContractor|AccountingService|MedicalOrganization|EmergencyService|HomeAndConstructionBusiness|DaySpa|FurnitureStore|^Store$|FoodEstablishment|LegalService/;
const rows = audit.results.filter((r) => domains.has(r.domain));
const schema = {
  total: rows.length,
  localBusiness: rows.filter((r) => r.jsonLd.types.some((t) => LOCAL.test(t))).length,
  faq: rows.filter((r) => r.jsonLd.types.includes("FAQPage")).length,
  anyJsonLd: rows.filter((r) => r.jsonLd.count > 0).length,
  sitemap: rows.filter((r) => r.sitemap).length,
  https: rows.filter((r) => r.https).length,
};

const lighthouse = {};
for (const d of domains) {
  const v = lh[d];
  if (!v) continue;
  const pick = (f) => (f && f.seo != null ? { performance: f.performance, accessibility: f.accessibility, bestPractices: f["best-practices"], seo: f.seo, fetchTime: f.fetchTime } : null);
  lighthouse[d] = { desktop: pick(v.desktop), mobile: pick(v.mobile) };
}

const out = {
  checked: "2026-12-16",
  gbp,
  gbpTotals: {
    count: gbp.length,
    reviews: gbp.reduce((n, g) => n + g.reviews, 0),
    minRating: Math.min(...gbp.map((g) => g.rating)),
    maxRating: Math.max(...gbp.map((g) => g.rating)),
  },
  schema,
  lighthouse,
};
writeFileSync(join(root, "lib", "proof.json"), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ gbpTotals: out.gbpTotals, schema, lighthouseSites: Object.keys(lighthouse).length }, null, 2));
