import type { Metadata } from "next";
import { Nav, FooterLinks, Arrow } from "./components";

export const metadata: Metadata = { title: "Page not found | Devendra Patil", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" aria-labelledby="nf-h">
          <div className="wrap">
            <div className="section-head stack-4">
              <h1 id="nf-h">This page is not on the site</h1>
              <p>The address may have changed. The work, the Google listings and the quote form are on the home page.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="/">Go to the home page<Arrow /></a>
                <a className="btn btn--secondary" href="/work">See all client sites</a>
              </div>
            </div>
            <figure className="fill frame--strip">
              <picture>
                <source media="(max-width: 639px)" srcSet="/img/close-phone.webp" width="684" height="1480" />
                <img src="/img/phones-strip.webp" srcSet="/img/phones-strip-1220.webp 1220w, /img/phones-strip.webp 2440w" sizes="(min-width: 1024px) and (max-width: 1279px) 100vw, 1280px" width="2440" height="680" alt="Client sites on a phone: paving, a spa, kitchens, remodelling, catering and bounce houses" />
              </picture>
            </figure>
          </div>
        </section>
      </main>
      <footer className="footer" id="contact">
        <div className="wrap">
          <FooterLinks base="/" />
        </div>
      </footer>
    </>
  );
}
