// Turns the proof captures in tools/proof/out into the page's images in public/img.
// Run after audit, gbp capture and screenshots: node tools/proof/build-images.mjs
import sharp from "sharp";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const shots = join(here, "out", "shots");
const gbpDir = join(here, "out", "gbp2x");
const pub = join(root, "public", "img");
for (const d of ["work", "gbp", "archive"]) mkdirSync(join(pub, d), { recursive: true });

const { sites } = JSON.parse(readFileSync(join(root, "lib", "sites.json"), "utf8"));
const gbp = JSON.parse(readFileSync(join(gbpDir, "results.json"), "utf8")).results;
const INK = "#181715";

const featured = sites.filter((s) => s.featured).sort((a, b) => a.featured - b.featured);
const others = sites.filter((s) => !s.featured);

// 1. Featured work tiles (16:10, 2x for a 410px column) and archive tiles for /work.
for (const s of featured) {
  await sharp(join(shots, `${s.domain}.desktop.jpg`)).resize(960, 600, { fit: "cover", position: "top" }).webp({ quality: 80 }).toFile(join(pub, "work", `${s.domain}.webp`));
}
for (const s of sites) {
  await sharp(join(shots, `${s.domain}.desktop.jpg`)).resize(720, 450, { fit: "cover", position: "top" }).webp({ quality: 76 }).toFile(join(pub, "archive", `${s.domain}.webp`));
}

// 2. Hero wall: the other client homepages as a 4 x 4 contact sheet, 2560 x 1600, ink gutters.
const wall = others.slice(0, 16);
const cw = 640, ch = 400, g = 6;
const tiles = [];
for (let i = 0; i < wall.length; i++) {
  const buf = await sharp(join(shots, `${wall[i].domain}.desktop.jpg`)).resize(cw - g, ch - g, { fit: "cover", position: "top" }).toBuffer();
  tiles.push({ input: buf, left: (i % 4) * cw + g / 2, top: Math.floor(i / 4) * ch + g / 2 });
}
const wallImg = sharp({ create: { width: cw * 4, height: ch * 4, channels: 3, background: INK } }).composite(tiles);
const wallBuf = await wallImg.png().toBuffer();
await sharp(wallBuf).webp({ quality: 72 }).toFile(join(pub, "hero-wall.webp"));
await sharp(wallBuf).resize(1440).webp({ quality: 72 }).toFile(join(pub, "hero-wall-1440.webp"));
console.log("hero wall:", wall.map((s) => s.domain).join(", "));

// 3. Google Business Profile cards (2x captures), only listings that link to the client's domain.
// Maps panels: the tall captures (408 x 790 CSS px at 2x, from the listing's cid link) win over the
// first 408 x 330 cards; their top 64 px, where Maps floats its search box, is cut off.
const tallDir = join(here, "out", "gbp-tall");
for (const r of gbp) {
  const tall = join(tallDir, `${r.domain}.png`);
  if (existsSync(tall)) { await sharp(tall).extract({ left: 0, top: 128, width: 816, height: 1452 }).webp({ quality: 80 }).toFile(join(pub, "gbp", `${r.domain}.webp`)); continue; }
  const f = join(gbpDir, `${r.domain}.card.png`);
  if (!existsSync(f)) { console.log("missing gbp card", r.domain); continue; }
  await sharp(f).resize(816).webp({ quality: 82 }).toFile(join(pub, "gbp", `${r.domain}.webp`));
}

// 4. Phones strip for the close: the featured sites' phone screens, top of each, rounded, on the ink ground.
const pw = 360, ph = 640, pg = 40;
const phones = [];
const mask = Buffer.from(`<svg width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="28" ry="28"/></svg>`);
for (let i = 0; i < featured.length; i++) {
  const img = await sharp(join(shots, `${featured[i].domain}.mobile.jpg`)).resize(pw, ph, { fit: "cover", position: "top" })
    .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  phones.push({ input: img, left: pg + i * (pw + pg), top: pg });
}
const stripW = pg + featured.length * (pw + pg);
await sharp({ create: { width: stripW, height: ph + pg, channels: 4, background: INK } })
  .composite(phones).flatten({ background: INK }).webp({ quality: 78 }).toFile(join(pub, "phones-strip.webp"));
console.log("phones strip:", stripW, "x", ph + pg);
console.log("done");
