// Contact sheet of screenshots for a quick visual check.
// Run: node tools/proof/contact-sheet.mjs <dir> <suffix> <out.jpg> [cols] [cellWidth]
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const [dir, suffix, outFile, colsArg = "5", wArg = "320"] = process.argv.slice(2);
const cols = Number(colsArg);
const w = Number(wArg);
const files = readdirSync(dir).filter((f) => f.endsWith(suffix)).sort();
const metas = await Promise.all(files.map((f) => sharp(join(dir, f)).metadata()));
const h = Math.round((w * metas[0].height) / metas[0].width);
const label = 22;
const rows = Math.ceil(files.length / cols);
const comps = [];
for (let i = 0; i < files.length; i++) {
  const x = (i % cols) * (w + 8);
  const y = Math.floor(i / cols) * (h + label + 8);
  const img = await sharp(join(dir, files[i])).resize(w, h, { fit: "cover", position: "top" }).toBuffer();
  const txt = Buffer.from(`<svg width="${w}" height="${label}"><text x="2" y="15" font-size="13" font-family="Arial">${files[i].replace(suffix, "")}</text></svg>`);
  comps.push({ input: txt, left: x, top: y }, { input: img, left: x, top: y + label });
}
await sharp({ create: { width: cols * (w + 8), height: rows * (h + label + 8), channels: 3, background: "#ffffff" } })
  .composite(comps)
  .jpeg({ quality: 80 })
  .toFile(outFile);
console.log(`${files.length} files -> ${outFile}`);
