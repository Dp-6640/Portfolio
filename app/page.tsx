import type { CSSProperties } from "react";
import { Nav, FooterLinks, Arrow } from "./components";
import { sites, featured, listings, gbpTotals, schema, lighthouse, siteByDomain, where, fmt, EMAIL, WHATSAPP, GITHUB, LINKEDIN, type Site } from "@/lib/data";

/* type: service (a freelancer is hired)
   deal: hero photo, nav-split, close-photo, footer-columns, rhythm surface-pairs, buttons arrow, mark dots,
         palette paper-grey-brass, type rethink, radius soft, no grounds (kind other)
   moments: picture-develops in #services (the Maps listing comes up out of grey), word-highlight in the statement
   phone: the split sections stack to two screens (--hm: 2) */

const v = (o: Record<string, string>) => o as CSSProperties;

// the six most reviewed listings, each with its own Maps panel screenshot
const peek = listings.slice(0, 6);

// the best mobile Lighthouse runs, highest performance first
const best = Object.entries(lighthouse)
  .filter(([, s]) => s.mobile && s.mobile.seo === 100 && s.mobile.performance >= 70)
  .sort((a, b) => b[1].mobile!.performance - a[1].mobile!.performance)
  .slice(0, 4);
const seo100 = Object.values(lighthouse).filter((s) => s.mobile?.seo === 100).length;
const tested = Object.values(lighthouse).filter((s) => s.mobile).length; // two sites turn Lighthouse away

const onPlatform = (p: string) => sites.filter((s) => s.platform === p).length;
const rating = (n: number) => n.toFixed(1);
const city = (s: Site) => (s.place ?? "").split(",")[0];

// the About diagram: a business in the middle, the tools I set it up with around it (held still: kind other)
const hub = {
  layout: "hub",
  alt: "A local business linked to the tools I set it up with: WordPress, Elementor, Shopify, Wix, Figma, Google Maps, Search Console and Google Analytics.",
  center: { label: "Your business" },
  spokes: [
    { label: "WordPress", icon: "wordpress" },
    { label: "Elementor", icon: "elementor" },
    { label: "Shopify", icon: "shopify" },
    { label: "Wix", icon: "wix" },
    { label: "Figma", icon: "figma" },
    { label: "Google Maps", icon: "google-maps" },
    { label: "Search Console", icon: "google-search-console" },
    { label: "Analytics", icon: "google-analytics" },
  ],
  ground: "none",
  motion: { pulse: "none" },
};

function WorkTile({ s, phone, wide }: { s: Site; phone?: boolean; wide?: boolean }) {
  // the third tile of a row of three takes the whole row below 1024px
  const img = <img className={phone ? "frame__img" : undefined} src={`/img/work/${s.domain}.webp`} srcSet={`/img/work/s/${s.domain}.webp 480w, /img/work/${s.domain}.webp 960w`} sizes={wide ? "(max-width: 1023px) 100vw, 420px" : "(max-width: 1023px) 50vw, 420px"} alt={`The ${s.name} homepage`} width="960" height="600" loading="lazy" />;
  return (
    <a className="tile span-4" href={s.url} target="_blank" rel="noopener">
      <div className="tile__media">
        {phone ? (
          <picture>
            <source media="(max-width: 639px)" srcSet={`/img/work/m/${s.domain}-400.webp 400w, /img/work/m/${s.domain}.webp 684w`} sizes="100vw" width="684" height="1480" />
            {img}
          </picture>
        ) : img}
      </div>
      <div className="tile__head"><h3>{s.trade} website</h3>{s.platform && <span className="tile__price">{s.platform}</span>}</div>
      <p className="tile__facts">{s.name}, {city(s)}</p>
    </a>
  );
}

// structured data: only facts the page itself states
const SITE = "https://devendra-patil.vercel.app/";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}#person`,
      name: "Devendra Patil",
      jobTitle: "Web developer",
      url: SITE,
      image: `${SITE}share.jpg`,
      email: "mailto:patildevendrar@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Mumbai" },
      knowsAbout: ["Website design", "WordPress", "Elementor", "Shopify", "Wix", "Local SEO", "Google Business Profile", "Schema markup"],
      sameAs: [GITHUB, LINKEDIN],
    },
    {
      // the business the page sells: the four services as #services words them, for the countries the FAQ names
      "@type": "ProfessionalService",
      "@id": `${SITE}#business`,
      name: "Devendra Patil",
      description: "Website design and build, Google Business Profile work, local SEO, and fixes and speed for local businesses.",
      url: SITE,
      image: `${SITE}share.jpg`,
      email: "mailto:patildevendrar@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
      areaServed: ["United States", "United Kingdom", "Canada", "Italy", "India"].map((name) => ({ "@type": "Country", name })),
      founder: { "@id": `${SITE}#person` },
      sameAs: [GITHUB, LINKEDIN],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          ["Website design and build", "WordPress with Elementor, Shopify or Wix, laid out for the phone first."],
          ["Google Business Profile", "Categories, services, photos and posts, with a tagged website link."],
          ["Local SEO", "Page titles, LocalBusiness and FAQ schema, sitemaps, Search Console."],
          ["Fixes and speed", "Broken layouts, slow pages and new pages on a site you already have."],
        ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: "Devendra Patil",
      publisher: { "@id": `${SITE}#person` },
      about: { "@id": `${SITE}#business` },
      inLanguage: "en",
    },
  ],
};

export default function Home() {
  const hm = siteByDomain("highwaymasterspaving.com")!;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />

      <main id="top">
        <section className="hero hero--photo" data-enter="" data-calm="left" aria-labelledby="hero-h">
          <img
            className="hero__bg"
            src="/img/hero-wall.webp"
            srcSet="/img/hero-wall-1440.webp 1440w, /img/hero-wall.webp 2560w"
            sizes="(max-width: 639px) 160vw, (max-aspect-ratio: 16/10) 160vh, 100vw"
            alt="Sixteen client homepages I built, from pool cleaning and security guards to a law office and a furniture store"
            width="2560"
            height="1600"
            style={v({ "--ly-pos": "100% 50%", "--ly-pos-phone": "80% 50%" })}
            fetchPriority="high"
            data-source="client"
            data-subject="client websites"
          />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Local business websites and SEO</h1>
                <p className="hero__lead">
                  I&rsquo;m Devendra Patil in Mumbai, with {sites.length} live client sites on WordPress, Shopify and Wix and their Google listings.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#quote">Get a quote<Arrow /></a>
                  <a className="btn btn--secondary" href="#work">See the work</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section g2m fit-t" id="services" aria-labelledby="services-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="services-h">Four services for local businesses</h2>
                <p>One person from the first sketch to the Maps listing.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">Website design and build</span><p>WordPress with Elementor, Shopify or Wix, laid out for the phone first.</p></li>
                <li><span className="rows__name">Google Business Profile</span><p>Categories, services, photos and posts, with a tagged website link.</p></li>
                <li><span className="rows__name">Local SEO</span><p>Page titles, LocalBusiness and FAQ schema, sitemaps, Search Console.</p></li>
                <li><span className="rows__name">Fixes and speed</span><p>Broken layouts, slow pages and new pages on a site you already have.</p></li>
              </ul>
              <p><a className="link" href="#quote">Ask about your business</a></p>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <img src="/img/maps-listing.webp" alt="The Sea Breeze Bouncers listing on Google Maps: 5.0 stars from 58 reviews, open 24 hours, with its website" width="1020" height="900" loading="lazy" />
            </figure>
          </div>
        </section>

        <section className="section g2m g2t" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head section-head--row">
                <h2 id="work-h">Client websites, live today</h2>
                <a className="link" href="/work">See all {sites.length} sites</a>
              </div>
              <div className="grid">
                {featured.slice(0, 3).map((s, i) => <WorkTile key={s.domain} s={s} wide={i === 2} />)}
              </div>
            </div>
            <div className="grid">
              {featured.slice(3, 6).map((s, i) => <WorkTile key={s.domain} s={s} phone={i === 2} wide={i === 2} />)}
            </div>
          </div>
        </section>

        <section className="section g2m fit-t ground-surface" id="maps" aria-labelledby="maps-h">
          <div className="wrap grid grid--top" data-peek="">
            <div className="span-5">
              <div className="section-head">
                <h2 id="maps-h">Google Business Profiles I optimised</h2>
                <p>{gbpTotals.count} listings with {fmt(gbpTotals.reviews)} reviews between them, rated {rating(gbpTotals.minRating)} to {rating(gbpTotals.maxRating)}.</p>
              </div>
              <ul className="rows">
                {peek.map((l) => (
                  <li key={l.domain} data-peek-to={l.domain} tabIndex={0}>
                    <span className="rows__name">{siteByDomain(l.domain)?.name ?? l.name}</span>
                    <span className="rows__value">{rating(l.rating)} stars, {fmt(l.reviews)} reviews</span>
                  </li>
                ))}
              </ul>
              <p><a className="link" href="/work#maps">See all {gbpTotals.count} listings</a></p>
            </div>
            <div className="frame--maps span-6 start-7">
                {peek.map((l, i) => (
                  <img key={l.domain} data-peek-for={l.domain} src={`/img/gbp/${l.domain}.webp`} alt={`${l.name} on Google Maps: ${rating(l.rating)} stars from ${fmt(l.reviews)} reviews`} width="816" height="1452" loading="lazy" hidden={i > 0} />
                ))}
            </div>
          </div>
        </section>

        <section className="section g2m fit-t ground-surface" id="seo" aria-labelledby="seo-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="seo-h">Lighthouse scores you can rerun</h2>
                <p>{seo100} of the {tested} sites I could test score 100 for SEO on mobile. {schema.sitemap} of {sites.length} have an XML sitemap; {schema.localBusiness} carry LocalBusiness schema.</p>
              </div>
              <ul className="rows">
                {best.map(([d, s]) => {
                  const site = siteByDomain(d)!;
                  return (
                    <li key={d}>
                      <span className="rows__name">{site.name}<small>{where(site)}</small></span>
                      <span className="rows__value">{s.mobile!.performance} / {s.mobile!.accessibility} / {s.mobile!.seo}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="t-small muted">Mobile performance / accessibility / SEO, Lighthouse 12, 16 December 2026.</p>
              <p><a className="link" href={`https://pagespeed.web.dev/report?url=${encodeURIComponent(hm.url)}`} target="_blank" rel="noopener">Test {hm.name} in PageSpeed</a></p>
            </div>
            <figure className="frame--shot span-6 start-7">
              <picture>
                <source media="(max-width: 639px)" srcSet="/img/lighthouse-report-phone.webp" />
                <img src="/img/lighthouse-report.webp" alt={`The Lighthouse mobile report for ${hm.domain}: performance 94, accessibility 100, best practices 100, SEO 100`} width="1280" height="1512" loading="lazy" />
              </picture>
            </figure>
          </div>
        </section>

        <section className="section statement" id="approach" data-moment="word-highlight" aria-label="How I work">
          <div className="wrap">
            <p className="mo-wh__text">
              Customers often meet a spa or a paving crew on Google Maps before its website. So I treat the two as <strong>one job</strong>: the same name, services and hours on both, and pages quick enough to keep the visit.
            </p>
          </div>
        </section>

        <section className="section g2m" id="faq" aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="faq-h">Questions before a quote</h2>
              <p className="muted">The platforms behind the {sites.length} live sites.</p>
              <ul className="ic-list">
                {[["wordpress", "WordPress", ""], ["wix", "Wix", " ic-wide ic-ink"], ["shopify", "Shopify", ""]].map(([f, n, c]) => (
                  <li key={f} className="ic-row">
                    <span className="ic-row__main"><span className="ic-row__title">{n}</span><span className="ic-row__meta">{onPlatform(n)} live sites</span></span>
                    <span className="ic-tile ic-tile--40"><img className={`ic ic-24${c}`} src={`/assets/icons/${f}.svg`} alt="" width="24" height="24" loading="lazy" /></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="faq faq-panel span-6 start-7">
              <div className="faq__item"><h3>Do you work with businesses outside India?</h3><p>Yes. Every site on this page is for a business in the US, the UK, Canada or Italy.</p></div>
              <div className="faq__item"><h3>Which platform should my website be on?</h3><p>WordPress for most service businesses, Shopify to sell online, Wix to edit it yourself.</p></div>
              <div className="faq__item"><h3>What do you need for my Google listing?</h3><p>Manager access, added from your own Google account. You stay the owner.</p></div>
              <div className="faq__item"><h3>How much does a website cost?</h3><p>It depends on the pages, the platform and selling online. Send the form for a price.</p></div>
            </div>
          </div>
        </section>

        <section className="section g2m" id="about" aria-labelledby="about-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="about-h">Building websites since 2022</h2>
                <p>B.Tech in computer engineering, University of Mumbai, 2023.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">LG Home Comfort<small>Web developer</small></span><span className="rows__value">2026 to now</span></li>
                <li><span className="rows__name">GoAhead Digital<small>Full stack developer</small></span><span className="rows__value">2023 to 2026</span></li>
                <li><span className="rows__name">Gradeup<small>Software engineering intern</small></span><span className="rows__value">2022 to 2023</span></li>
                <li><span className="rows__name">Shahu Technologies<small>Web development intern</small></span><span className="rows__value">2022</span></li>
              </ul>
              <p><a className="link" href={GITHUB} target="_blank" rel="noopener">See my code on GitHub</a></p>
            </div>
            <div className="panel panel--tools span-6 start-7">
              <div className="dg" data-diagram="" data-dg-still="" data-icon-base="/assets/icons/">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hub) }} />
              </div>
            </div>
          </div>
        </section>

        <section className="section g2m" id="quote" aria-labelledby="quote-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="quote-h">Tell me about your business</h2>
              <p>Its name, its town and what you need: a new site, a redesign, a Google listing or SEO. The form opens your email app with the details filled in.</p>
              <ul className="ic-list">
                <li className="ic-row">
                  <span className="ic-row__main"><a className="link" href={EMAIL}>Email me</a></span>
                  <span className="ic-tile ic-tile--40"><img className="ic ic-24 ic-land" src="/assets/icons/gmail.svg" alt="" width="24" height="24" loading="lazy" /></span>
                </li>
                <li className="ic-row">
                  <span className="ic-row__main"><a className="link" href={WHATSAPP} target="_blank" rel="noopener">Message on WhatsApp</a></span>
                  <span className="ic-tile ic-tile--40"><img className="ic ic-24" src="/assets/icons/whatsapp.svg" alt="" width="24" height="24" loading="lazy" /></span>
                </li>
              </ul>
            </div>
            <div className="form-panel span-6 start-7">
              <form className="form" action="mailto:patildevendrar@gmail.com?subject=Website%20quote" method="post" encType="text/plain" data-endpoint="" noValidate>
                <div className="field">
                  <label htmlFor="f-name">Your name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write your name.</p>
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write your email.</p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-site">Business name or website</label>
                  <input id="f-site" name="business" type="text" autoComplete="organization" required aria-describedby="f-site-err" />
                  <p className="field__error" id="f-site-err" hidden>Write the business or website.</p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-need">What you need</label>
                  <textarea id="f-need" name="need" rows={4} required aria-describedby="f-need-err" />
                  <p className="field__error" id="f-need-err" hidden>Write what you need.</p>
                </div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">Get a quote<Arrow /></button></div>
                <p className="form__status" role="status" data-form-status=""></p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--photo">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">A website and a Maps listing, together</h2>
                <p className="t-lead">Based in Mumbai, working by email and WhatsApp.</p>
              </div>
              <a className="btn btn--primary" href="#quote">Get a quote<Arrow /></a>
            </div>
            <div className="close__media">
              <picture>
                <source media="(max-width: 639px)" srcSet="/img/close-phone.webp" width="684" height="1480" />
                <img className="frame__img" src="/img/phones-strip.webp" srcSet="/img/phones-strip-1220.webp 1220w, /img/phones-strip.webp 2440w" sizes="(min-width: 1024px) and (max-width: 1279px) 100vw, 1280px" width="2440" height="680" alt="Client sites on a phone: paving, a spa, kitchens, remodelling, catering and bounce houses" loading="lazy" data-source="client" data-subject="client websites on a phone" />
              </picture>
            </div>
          </div>
          <FooterLinks />
        </div>
      </footer>
    </>
  );
}
