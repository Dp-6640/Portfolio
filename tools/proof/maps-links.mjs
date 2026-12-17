// For each live client site: the Google Maps links on its homepage and the address in its JSON-LD,
// so Google Business Profile lookups can go straight to the right listing.
// Writes tools/proof/out/maps-links.json. Run: node tools/proof/maps-links.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const audit = JSON.parse(readFileSync(join(here, "out", "audit.json"), "utf8"));
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

function addresses(html) {
  const found = [];
  const names = [];
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let j;
    try { j = JSON.parse(m[1].trim()); } catch { continue; }
    const walk = (n) => {
      if (!n || typeof n !== "object") return;
      if (Array.isArray(n)) return n.forEach(walk);
      if (n.addressLocality || n.addressRegion) found.push([n.streetAddress ? "" : "", n.addressLocality, n.addressRegion, n.addressCountry && (n.addressCountry.name || n.addressCountry)].filter(Boolean).join(", "));
      const t = [].concat(n["@type"] || []);
      if (n.name && t.some((x) => /Business|Service|Store|Contractor|Organization|Spa|Establishment/i.test(x))) names.push(n.name);
      Object.values(n).forEach((v) => v && typeof v === "object" && walk(v));
    };
    walk(j);
  }
  return { places: [...new Set(found)], names: [...new Set(names)] };
}

const rows = [];
for (const s of audit.results) {
  if (s.domain === "sterlingtyres.co.uk" || s.domain === "thedetaildocs.net") continue;
  let html = "";
  try {
    const r = await fetch(s.live ? s.finalUrl : s.href, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(25000) });
    html = await r.text();
  } catch (e) {
    console.log("fetch failed", s.domain, e.message);
  }
  const links = [...new Set([...html.matchAll(/https?:\/\/(?:www\.)?(?:google\.[a-z.]+\/maps[^"'\s<>]*|maps\.app\.goo\.gl\/[^"'\s<>]*|g\.page\/[^"'\s<>]*|goo\.gl\/maps\/[^"'\s<>]*|maps\.google\.[a-z.]+\/[^"'\s<>]*)/gi)].map((m) => m[0].replace(/&amp;/g, "&")))];
  const { places, names } = addresses(html);
  rows.push({ domain: s.domain, title: s.title, links: links.filter((l) => !/\/maps\/embed|maps\/api\/js|staticmap/i.test(l)).slice(0, 4), embeds: links.filter((l) => /embed/i.test(l)).slice(0, 2), places, names });
  console.log(s.domain.padEnd(30), "| names:", names.slice(0, 2).join(" / "), "| places:", places.slice(0, 2).join(" / "), "| links:", links.length);
}
writeFileSync(join(here, "out", "maps-links.json"), JSON.stringify(rows, null, 2));
