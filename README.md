# Devendra Patil: freelance portfolio

Websites, Google Business Profiles and local SEO for small businesses. Live at
https://devendra-patil.vercel.app.

## How it is built

- Next.js 16 App Router with `output: "export"`: every page is static HTML in `out/`.
- No client components. After `next build`, `tools/strip-runtime.mjs` removes Next's client
  runtime from the exported HTML; the page's behaviour (nav, form checks, hover states, the two
  scroll moments) comes from the plain scripts in `public/assets`.
- Page styles: `public/assets/*.css` (the design system) plus `public/site.css`.

```bash
npm install
npm run build        # next build + strip-runtime, output in out/
npx serve out        # or any static server
```

## Where the numbers come from

Every figure on the site is read from `lib/proof.json`, which `npm run proof` builds from the raw
captures in `tools/proof/out/` (not committed):

| Script | What it does |
|---|---|
| `tools/proof/audit.mjs` | Fetches each client site: status, platform, meta tags, JSON-LD, sitemap |
| `tools/proof/lighthouse.mjs` | Lighthouse 12, mobile and desktop, for every live site (`--only a.com,b.com`) |
| `tools/proof/build-images.mjs` | Builds the WebP screenshots in `public/img` |
| `tools/proof/make-proof-json.mjs` | Writes `lib/proof.json` (listings, scores, schema counts) |

The client list is `lib/sites.json`. Google Business Profile data was read from Google Maps on
16 December 2026, keeping only listings whose website link points at the client's domain.
