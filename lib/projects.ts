export type Project = {
  title: string;
  description: string;
  category: string;
  tags: string[];
  href: string;
  screenshot: string;
  domain: string;
  featured?: boolean;
};

export const allProjects: Project[] = [
  // ── Featured picks ──────────────────────────────────────────────────────────
  {
    title: "Art Deco Walking Tours",
    description:
      "Guided art deco architecture walking tour company — tour listings, booking, and rich photography to bring the architectural heritage to life online.",
    category: "Tourism & Travel",
    tags: ["WordPress", "Booking", "Tourism"],
    href: "https://www.artdecowalkingtours.com/",
    screenshot: "/screenshots/artdecowalkingtours.jpg",
    domain: "artdecowalkingtours.com",
    featured: true,
  },
  {
    title: "Ride Black UK",
    description:
      "Premium executive black cab and private hire transport service in the UK — sleek booking flow, fleet showcase, and corporate account enquiries.",
    category: "Transport",
    tags: ["WordPress", "Booking", "Premium"],
    href: "https://www.rideblack.uk/",
    screenshot: "/screenshots/rideblack.jpg",
    domain: "rideblack.uk",
    featured: true,
  },
  {
    title: "Butler & Rose",
    description:
      "Lifestyle and premium retail brand site — product showcases, brand story, and a refined aesthetic with smooth navigation and editorial imagery.",
    category: "Retail",
    tags: ["WordPress", "E-Commerce", "Lifestyle"],
    href: "https://butlerandrose.com/",
    screenshot: "/screenshots/butlerandrose.jpg",
    domain: "butlerandrose.com",
    featured: true,
  },
  {
    title: "Eternal City Tours",
    description:
      "Walking and food tours of Rome and ancient landmarks — multilingual tour listings, booking integration, and immersive destination photography.",
    category: "Tourism & Travel",
    tags: ["WordPress", "Booking", "Multi-language"],
    href: "https://eternal-city-tours.it/",
    screenshot: "/screenshots/eternalcitytours.jpg",
    domain: "eternal-city-tours.it",
    featured: true,
  },
  {
    title: "VSA Construction",
    description:
      "General contractor website for residential and commercial construction — project portfolio, services overview, and lead generation forms.",
    category: "Construction",
    tags: ["WordPress", "Portfolio", "Lead Gen"],
    href: "https://www.vsaconstruction.com/",
    screenshot: "/screenshots/vsaconstruction.jpg",
    domain: "vsaconstruction.com",
    featured: true,
  },
  {
    title: "Nunez Law Offices",
    description:
      "Immigration law firm site — practice area pages, attorney profiles, case inquiry forms, and multilingual content for diverse client base.",
    category: "Professional",
    tags: ["WordPress", "Legal", "Lead Gen"],
    href: "https://www.nunezlawoffices.com/",
    screenshot: "/screenshots/nunezlawoffices.jpg",
    domain: "nunezlawoffices.com",
  },

  // ── All others ──────────────────────────────────────────────────────────────
  {
    title: "Brave Warrior Security",
    description:
      "Security guard services website for a Southern California firm — full service listings, industry verticals, licensing credentials, and a quote request flow.",
    category: "Security",
    tags: ["WordPress", "Lead Gen", "Multi-page"],
    href: "https://bravewarriorsecurity.com/",
    screenshot: "/screenshots/bravewarriorsecurity.jpg",
    domain: "bravewarriorsecurity.com",
  },
  {
    title: "MTA Accountants",
    description:
      "Professional accountancy firm website in the UK — services, team, and client resources with a clean corporate identity and contact enquiry flow.",
    category: "Professional",
    tags: ["WordPress", "Professional", "UK"],
    href: "https://www.mtaaccountants.co.uk/",
    screenshot: "/screenshots/mtaaccountants.jpg",
    domain: "mtaaccountants.co.uk",
  },
  {
    title: "Seabreeze Bouncers",
    description:
      "Inflatable bounce house and party equipment rental company — product catalog, availability calendar, and online booking for events.",
    category: "Events",
    tags: ["WordPress", "Online Booking", "Events"],
    href: "https://seabreezebouncers.com/",
    screenshot: "/screenshots/seabreezebouncers.jpg",
    domain: "seabreezebouncers.com",
  },
  {
    title: "Cleanify Pros",
    description:
      "Commercial and residential cleaning service with online booking — service packages, pricing, and a bilingual (EN/FR) experience for Canadian clients.",
    category: "Cleaning",
    tags: ["WordPress", "Bilingual", "Online Booking"],
    href: "https://cleanifypros.ca/en/",
    screenshot: "/screenshots/cleanifypros.jpg",
    domain: "cleanifypros.ca",
  },
  {
    title: "Caramel Tan ATX",
    description:
      "Airbrush and spray tanning salon in Austin, Texas — service menu, before/after gallery, appointment booking, and seasonal package promotions.",
    category: "Wellness",
    tags: ["WordPress", "Beauty", "Online Booking"],
    href: "https://www.carameltanatx.com/",
    screenshot: "/screenshots/carameltanatx.jpg",
    domain: "carameltanatx.com",
  },
  {
    title: "FSCCO",
    description:
      "UK-based facilities and security consultancy — service descriptions, sector experience, credentials, and contact flow for B2B clients.",
    category: "Security",
    tags: ["WordPress", "B2B", "UK"],
    href: "http://fscco.uk",
    screenshot: "/screenshots/fscco.jpg",
    domain: "fscco.uk",
  },
  {
    title: "Remodart",
    description:
      "Home remodeling and interior renovation services — project gallery, service breakdown, and estimate request form for residential clients.",
    category: "Construction",
    tags: ["WordPress", "Portfolio", "Home Services"],
    href: "https://remodart.com/",
    screenshot: "/screenshots/remodart.jpg",
    domain: "remodart.com",
  },
  {
    title: "Highway Masters Paving",
    description:
      "Asphalt and paving contractor — driveway and commercial lot services, project examples, and instant quote form with service area mapping.",
    category: "Construction",
    tags: ["WordPress", "Lead Gen", "Local SEO"],
    href: "https://highwaymasterspaving.com/",
    screenshot: "/screenshots/highwaymasterspaving.jpg",
    domain: "highwaymasterspaving.com",
  },
  {
    title: "The Detail Docs",
    description:
      "Mobile auto detailing service — package tiers, add-ons, before/after showcases, and a streamlined booking flow for vehicle appointments.",
    category: "Automotive",
    tags: ["WordPress", "Online Booking", "Automotive"],
    href: "https://thedetaildocs.net/",
    screenshot: "/screenshots/thedetaildocs.jpg",
    domain: "thedetaildocs.net",
  },
  {
    title: "Lehigh Furniture",
    description:
      "Furniture retail store — product catalog, room inspiration galleries, financing options, and in-store visit CTA for a regional furniture dealer.",
    category: "Retail",
    tags: ["WordPress", "Retail", "Catalog"],
    href: "https://lehighfurniture.com/",
    screenshot: "/screenshots/lehighfurniture.jpg",
    domain: "lehighfurniture.com",
  },
  {
    title: "Infinity Wedding DJ",
    description:
      "Professional wedding and events DJ — package pricing, music genres, testimonials, photo/video gallery, and a quote request wizard.",
    category: "Events",
    tags: ["WordPress", "Wedding", "Events"],
    href: "https://www.infinityweddingdj.com/",
    screenshot: "/screenshots/infinityweddingdj.jpg",
    domain: "infinityweddingdj.com",
  },
  {
    title: "Sterling Tyres",
    description:
      "Tyre sales and fitting service in the UK — tyre search, brand listings, fitting centre locator, and online booking for tyre appointments.",
    category: "Automotive",
    tags: ["WordPress", "UK", "Automotive"],
    href: "https://sterlingtyres.co.uk/",
    screenshot: "/screenshots/sterlingtyres.jpg",
    domain: "sterlingtyres.co.uk",
  },
  {
    title: "Good Back Care",
    description:
      "Chiropractic and back pain treatment clinic — condition pages, treatment plans, practitioner profiles, and appointment booking.",
    category: "Wellness",
    tags: ["WordPress", "Healthcare", "Online Booking"],
    href: "https://www.goodbackcare.com/",
    screenshot: "/screenshots/goodbackcare.jpg",
    domain: "goodbackcare.com",
  },
  {
    title: "M4 Roadside",
    description:
      "24/7 roadside assistance and vehicle recovery across the M4 corridor UK — emergency call-out, service area, and real-time availability.",
    category: "Automotive",
    tags: ["WordPress", "Emergency", "UK"],
    href: "https://m4roadside.com/",
    screenshot: "/screenshots/m4roadside.jpg",
    domain: "m4roadside.com",
  },
  {
    title: "Elite Horticulture",
    description:
      "Professional landscaping and garden design service — portfolio of completed projects, seasonal service packages, and online enquiry form.",
    category: "Cleaning",
    tags: ["WordPress", "Landscaping", "Portfolio"],
    href: "https://elitehorticulture.com/",
    screenshot: "/screenshots/elitehorticulture.jpg",
    domain: "elitehorticulture.com",
  },
  {
    title: "Trash Can Cleaning Solutions",
    description:
      "Residential bin and trash can cleaning subscription service — service plans, coverage map, and recurring booking with SMS notifications.",
    category: "Cleaning",
    tags: ["WordPress", "Local Service", "Subscription"],
    href: "http://www.trashcancleaningsolutions.com",
    screenshot: "/screenshots/trashcancleaningsolutions.jpg",
    domain: "trashcancleaningsolutions.com",
  },
  {
    title: "AA Breastfeeding",
    description:
      "Lactation consulting and breastfeeding support — resource library, virtual consultation booking, and support group scheduling for new mothers.",
    category: "Wellness",
    tags: ["WordPress", "Healthcare", "Resources"],
    href: "http://aabreastfeeding.com",
    screenshot: "/screenshots/aabreastfeeding.jpg",
    domain: "aabreastfeeding.com",
  },
  {
    title: "Display Group Inc",
    description:
      "Custom retail display and fixture manufacturer — product catalog, industry verticals, custom quote requests, and trade partner resources.",
    category: "Retail",
    tags: ["WordPress", "B2B", "Manufacturing"],
    href: "https://displaygroupinc.com/",
    screenshot: "/screenshots/displaygroupinc.jpg",
    domain: "displaygroupinc.com",
  },
  {
    title: "Suns Out Buns Out Pools",
    description:
      "Pool maintenance, cleaning, and opening/closing service — recurring plan pricing, service area map, and seasonal scheduling.",
    category: "Events",
    tags: ["WordPress", "Local Service", "Seasonal"],
    href: "https://www.sunsoutbunsoutpools.com/",
    screenshot: "/screenshots/sunsoutbunsoutpools.jpg",
    domain: "sunsoutbunsoutpools.com",
  },
  {
    title: "Sliding Doors Repair FL",
    description:
      "Local service site for a Fort Lauderdale sliding door repair company — service area pages, structured FAQ, appointment scheduling, and click-to-call.",
    category: "Construction",
    tags: ["WordPress", "Local SEO", "Service Pages"],
    href: "https://slidingdoorsrepairfl.com/",
    screenshot: "/screenshots/slidingdoorsrepairfl.jpg",
    domain: "slidingdoorsrepairfl.com",
  },
  {
    title: "Virginia Vapes",
    description:
      "Shopify e-commerce store for a Virginia vape and tobacco retailer — product catalog, category collections, age-gate, and seamless checkout.",
    category: "Retail",
    tags: ["Shopify", "E-Commerce"],
    href: "https://virginiavapes.com/",
    screenshot: "/screenshots/virginiavapes.jpg",
    domain: "virginiavapes.com",
    featured: true,
  },
  {
    title: "MI Kitchen Design",
    description:
      "Premium kitchen design and cabinet dealer site — rich photo gallery, brand showcases, services breakdown, and an estimate request flow.",
    category: "Construction",
    tags: ["WordPress", "Gallery", "Home Services"],
    href: "https://mikitchendesign.com/",
    screenshot: "/screenshots/mikitchendesign.jpg",
    domain: "mikitchendesign.com",
  },
  {
    title: "Revive Therapy Spa",
    description:
      "Wellness booking site for a Texas massage therapy spa — online appointment scheduling, membership plans, gift card sales, and blog.",
    category: "Wellness",
    tags: ["WordPress", "Online Booking", "Wellness"],
    href: "https://www.revivetherapyspa.com/",
    screenshot: "/screenshots/revivetherapyspa.jpg",
    domain: "revivetherapyspa.com",
  },
];

export const featuredProjects = allProjects.filter((p) => p.featured);

export const allCategories = [
  "All",
  ...Array.from(new Set(allProjects.map((p) => p.category))).sort(),
] as const;
