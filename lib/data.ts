import sitesJson from "./sites.json";
import proofJson from "./proof.json";

export type Site = {
  domain: string;
  url: string;
  name: string;
  trade: string;
  place: string | null;
  platform: string | null;
  featured?: number;
};

export type Listing = {
  domain: string;
  name: string;
  rating: number;
  reviews: number;
  category: string;
  mapsUrl: string;
};

type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number; fetchTime: string } | null;

export const sites: Site[] = sitesJson.sites;
export const featured = sites.filter((s) => s.featured).sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
export const listings: Listing[] = proofJson.gbp;
export const gbpTotals = proofJson.gbpTotals;
export const schema = proofJson.schema;
export const lighthouse = proofJson.lighthouse as Record<string, { desktop: Scores; mobile: Scores }>;
export const checked = "16 December 2026";

export const siteByDomain = (d: string) => sites.find((s) => s.domain === d);
export const where = (s: Site) => [s.trade, s.place].filter(Boolean).join(", ");
export const fmt = (n: number) => n.toLocaleString("en-US");

export const EMAIL = "mailto:patildevendrar@gmail.com?subject=Website%20quote";
export const WHATSAPP = "https://wa.me/919890906829?text=Hi%20Devendra%2C%20I%20would%20like%20a%20quote%20for%20a%20website.";
export const GITHUB = "https://github.com/Dp-6640";
export const LINKEDIN = "https://www.linkedin.com/in/devendra-patil-44b33137b/";
