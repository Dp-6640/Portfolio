import type { Metadata } from "next";
import { Nav, FooterLinks, Arrow } from "../components";
import { sites, listings, gbpTotals, lighthouse, siteByDomain, where, fmt, checked } from "@/lib/data";

export const metadata: Metadata = {
  title: "All 24 client sites, Google listings and Lighthouse scores | Devendra Patil",
  description: "Every live site Devendra Patil built, the Google Business Profiles behind them and their Lighthouse scores, checked on 16 December 2026.",
  alternates: { canonical: "/work" },
};

const rating = (n: number) => n.toFixed(1);
const dash = "–";

export default function Work() {
  const byName = [...sites].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <Nav base="/" />

      <main id="top" className="archive">
        <section className="section" id="sites" aria-labelledby="sites-h">
          <div className="wrap">
            <div className="section-head section-head--row">
              <div>
                <h1 id="sites-h">All {sites.length} client sites</h1>
                <p>Every site here was live on {checked}. Each opens in a new tab.</p>
              </div>
              <a className="btn btn--primary" href="/#quote">Get a quote<Arrow /></a>
            </div>
            <div className="grid">
              {byName.map((s) => (
                <a key={s.domain} className="tile span-3" href={s.url} target="_blank" rel="noopener">
                  <div className="tile__media"><img src={`/img/archive/${s.domain}.webp`} srcSet={`/img/archive/s/${s.domain}.webp 400w, /img/archive/${s.domain}.webp 720w`} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px" alt={`The ${s.name} homepage`} width="720" height="450" loading="lazy" /></div>
                  <div className="tile__head"><h2 className="t-card">{s.name}</h2>{s.platform && <span className="tile__price">{s.platform}</span>}</div>
                  <p className="tile__facts">{where(s)}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="maps" aria-labelledby="maps-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="maps-h">Google Business Profiles</h2>
              <p>{gbpTotals.count} listings with {fmt(gbpTotals.reviews)} reviews between them, read from Google Maps on {checked}.</p>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Business</th><th className="opt">Category</th><th className="num">Rating</th><th className="num">Reviews</th><th>Listing</th></tr>
                </thead>
                <tbody>
                  {listings.map((l) => (
                    <tr key={l.domain}>
                      <td>{siteByDomain(l.domain)?.name ?? l.name}</td>
                      <td className="opt">{l.category}</td>
                      <td className="num">{rating(l.rating)}</td>
                      <td className="num">{fmt(l.reviews)}</td>
                      <td><a className="link" href={l.mapsUrl} target="_blank" rel="noopener">Open in Maps</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section" id="scores" aria-labelledby="scores-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="scores-h">Lighthouse scores</h2>
              <p>Lighthouse 12 on {checked}, mobile and desktop. Two sites turn automated tests away and show no score.</p>
            </div>
            <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="scores-h">
              <table className="table table--wide">
                <thead>
                  <tr>
                    <th>Site</th>
                    <th className="num">Mobile performance</th><th className="num">Accessibility</th><th className="num">Best practices</th><th className="num">SEO</th>
                    <th className="num">Desktop performance</th>
                  </tr>
                </thead>
                <tbody>
                  {byName.map((s) => {
                    const m = lighthouse[s.domain]?.mobile;
                    const d = lighthouse[s.domain]?.desktop;
                    return (
                      <tr key={s.domain}>
                        <td>{s.name}</td>
                        <td className="num">{m?.performance ?? dash}</td>
                        <td className="num">{m?.accessibility ?? dash}</td>
                        <td className="num">{m?.bestPractices ?? dash}</td>
                        <td className="num">{m?.seo ?? dash}</td>
                        <td className="num">{d?.performance ?? dash}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Your business could be next on this list</h2>
              <p>Based in Mumbai, working by email and WhatsApp.</p>
            </div>
            <a className="btn btn--primary btn--xl" href="/#quote">Get a quote<Arrow /></a>
          </div>
          <FooterLinks base="/" />
        </div>
      </footer>
    </>
  );
}
