import { featured, where, EMAIL, WHATSAPP, GITHUB, LINKEDIN } from "@/lib/data";

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** nav-split: four links left, the name in the middle, the main action right. `base` is "" on the
 *  home page (links are #ids) and "/" on other pages. */
export function Nav({ base = "" }: { base?: string }) {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/">
          <span className="mark" data-mark="dots" aria-hidden="true" />
          Devendra Patil
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={`${base}#work`}>
              Websites <Chev />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {featured.slice(0, 4).map((s) => (
                  <a key={s.domain} className="menu-card span-3" href={s.url} target="_blank" rel="noopener">
                    <div className="panel">
                      <img className="frame__img" src={`/img/archive/${s.domain}.webp`} srcSet={`/img/archive/s/${s.domain}.webp 400w, /img/archive/${s.domain}.webp 720w`} sizes="(max-width: 1023px) 100vw, 320px" alt={`The ${s.name} homepage`} width="720" height="450" loading="lazy" />
                    </div>
                    <span className="t-card">{s.name}</span>
                    <span className="t-small muted">{where(s)}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={`${base}#maps`}>Google Maps</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}#services`}>Services</a></div>
          <div className="nav__item"><a className="nav__link" href={`${base}#about`}>About</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={`${base}#quote`}>Get a quote<Arrow /></a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

/** The footer's link rows and legal line (footer-columns). */
export function FooterLinks({ base = "" }: { base?: string }) {
  return (
    <div className="closing__links">
      <div className="grid">
        <div className="span-4 stack-4">
          <a className="nav__logo" href="/">
            <span className="mark" data-mark="dots" aria-hidden="true" />
            Devendra Patil
          </a>
          <p className="footer__lede">Websites and Google listings for local businesses</p>
        </div>
        <div className="span-2 footer__col">
          <h3>Work</h3>
          <ul>
            <li><a href={`${base}#work`}>Six sites</a></li>
            <li><a href="/work">All 24 sites</a></li>
          </ul>
        </div>
        <div className="span-2 footer__col">
          <h3>Proof</h3>
          <ul>
            <li><a href={`${base}#maps`}>Google listings</a></li>
            <li><a href={`${base}#seo`}>Lighthouse scores</a></li>
          </ul>
        </div>
        <div className="span-2 footer__col">
          <h3>About</h3>
          <ul>
            <li><a href={`${base}#about`}>Experience</a></li>
            <li><a href={`${base}#faq`}>Questions</a></li>
          </ul>
        </div>
        <div className="span-2 footer__col">
          <h3>Contact</h3>
          <ul>
            <li><a href={`${base}#quote`}>Quote form</a></li>
            <li><a href={EMAIL}>Email</a></li>
            <li><a href={WHATSAPP} target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__legal">
        <span>&copy; 2026 Devendra Patil</span>
        <div className="socials">
          <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
            <svg className="ic ic-svg ic-20" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          {/* LinkedIn's own mark (Gil Barbara's logos, CC0), one colour like the GitHub mark */}
          <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg className="ic ic-svg ic-20" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor">
              <path d="M218.123122,218.127392 L180.191928,218.127392 L180.191928,158.724263 C180.191928,144.559023 179.939053,126.323993 160.463756,126.323993 C140.707926,126.323993 137.685284,141.757585 137.685284,157.692986 L137.685284,218.123441 L99.7540894,218.123441 L99.7540894,95.9665207 L136.168036,95.9665207 L136.168036,112.660562 L136.677736,112.660562 C144.102746,99.9650027 157.908637,92.3824528 172.605689,92.9280076 C211.050535,92.9280076 218.138927,118.216023 218.138927,151.114151 L218.123122,218.127392 Z M56.9550587,79.2685282 C44.7981969,79.2707099 34.9413443,69.4171797 34.9391618,57.260052 C34.93698,45.1029244 44.7902948,35.2458562 56.9471566,35.2436736 C69.1040185,35.2414916 78.9608713,45.0950217 78.963054,57.2521493 C78.9641017,63.090208 76.6459976,68.6895714 72.5186979,72.8184433 C68.3913982,76.9473153 62.7929898,79.26748 56.9550587,79.2685282 M75.9206558,218.127392 L37.94995,218.127392 L37.94995,95.9665207 L75.9206558,95.9665207 L75.9206558,218.127392 Z M237.033403,0.0182577091 L18.8895249,0.0182577091 C8.57959469,-0.0980923971 0.124827038,8.16056231 -0.001,18.4706066 L-0.001,237.524091 C0.120519052,247.839103 8.57460631,256.105934 18.8895249,255.9977 L237.033403,255.9977 C247.368728,256.125818 255.855922,247.859464 255.999,237.524091 L255.999,18.4548016 C255.851624,8.12438979 247.363742,-0.133792868 237.033403,0.000790807055" />
            </svg>
          </a>
        </div>
        <span className="credits">Screenshots of client sites and Google Maps, 16 December 2026. Product names and logos are trademarks of their owners.</span>
      </div>
    </div>
  );
}
