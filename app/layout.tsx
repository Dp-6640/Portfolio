import type { Metadata, Viewport } from "next";

const SITE = "https://devendra-patil.vercel.app";
const TITLE = "Devendra Patil: websites, SEO and Google Business Profiles for local businesses";
const DESCRIPTION =
  "Freelance web developer in Mumbai. 24 live sites on WordPress, Shopify and Wix, 18 Google Business Profiles rated 4.8 to 5.0, Lighthouse scores you can rerun.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    url: SITE,
    title: "Devendra Patil, web developer for local businesses",
    description: "Websites, Google Business Profiles and on-page SEO, with the live sites and listings to check.",
    images: [{ url: "/share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e8e8e3",
};

// The design kit (public/assets) reads these before the first paint: the hero's entrance and the
// moments' guard. Both fall back on their own timers if a script is late.
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

// Rethink Sans (SIL Open Font License, public/fonts/OFL.txt) is served from this site and the latin file is
// preloaded. Until it arrives, text is set in a local font resized to its metrics (size-adjust and the
// vertical overrides, computed from the woff2 and Arial's own file; Roboto's from Capsize's metrics), so the
// swap changes the letters but moves no line or button.
const FONT_CSS = `@font-face {
  font-family: "Rethink Sans"; font-style: normal; font-weight: 400 700; font-display: swap;
  src: url(/fonts/rethink-sans-latin-ext.woff2) format("woff2");
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: "Rethink Sans"; font-style: normal; font-weight: 400 700; font-display: swap;
  src: url(/fonts/rethink-sans-latin.woff2) format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: "Rethink Sans Fallback"; src: local("Arial"), local("ArialMT");
  size-adjust: 102.71%; ascent-override: 96.58%; descent-override: 30.18%; line-gap-override: 0%;
}
@font-face {
  font-family: "Rethink Sans Fallback Roboto"; src: local("Roboto"), local("Roboto-Regular");
  size-adjust: 102.94%; ascent-override: 96.37%; descent-override: 30.12%; line-gap-override: 0%;
}`;
const FONT_STACK = `"Rethink Sans", "Rethink Sans Fallback", "Rethink Sans Fallback Roboto", system-ui, sans-serif`;

const ROOT_CSS = `${FONT_CSS}
:root {
  --p-bg: #e8e8e3; --p-surface: #dcdcd6; --p-ink: #181715; --p-muted: #5c5b56;
  --p-accent: #bfb21a; --p-accent-ink: #181715; --p-action: #181715; --p-action-ink: #e8e8e3;
  --p-inv-bg: #181715; --p-inv-surface: #242321; --p-inv-ink: #e8e8e3; --p-inv-muted: #91908d;
  --p-inv-accent: #bfb21a; --p-inv-accent-ink: #181715; --p-inv-action: #bfb21a; --p-inv-action-ink: #181715;
  --font-display: ${FONT_STACK};
  --font-text: ${FONT_STACK};
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/rethink-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <style dangerouslySetInnerHTML={{ __html: ROOT_CSS }} />
        <link rel="stylesheet" href="/site.css" />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/picture-develops/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body>
        {children}
        <script type="module" src="/assets/system.js" />
        <script type="module" src="/assets/motion/motion.js" />
        <script type="module" src="/assets/layout/layout.js" />
        <script type="module" src="/assets/diagrams/mount.js" />
      </body>
    </html>
  );
}
