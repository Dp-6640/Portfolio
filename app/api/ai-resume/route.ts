import { sites, listings, gbpTotals, lighthouse, where, checked } from "@/lib/data";

export const dynamic = "force-static";

const resume = {
  meta: {
    generated: new Date().toISOString(),
    source: "https://devendra-patil.vercel.app",
    checked,
    format_version: "1.0",
  },
  person: {
    name: "Devendra Patil",
    alias: "Dp",
    title: "Web Developer: websites, local SEO and Google Business Profiles for local businesses",
    location: "Mumbai, India",
    phone: "+91 98909 06829",
    email: "patildevendrar@gmail.com",
    summary:
      "Results-driven Full Stack Developer with 4+ years of experience building, customizing, and maintaining high-performance WordPress websites, web applications, REST APIs, and landing pages. Proficient in React.js, Python, FastAPI, PHP, JavaScript, and responsive front-end development. Proven track record of delivering measurable performance improvements, securing production environments, and collaborating cross-functionally with design, content, and stakeholder teams.",
  },
  skills: {
    languages: ["Python", "JavaScript (ES6+)", "PHP", "HTML5", "CSS3", "SQL", "TypeScript"],
    cms_and_frameworks: ["React.js", "FastAPI", "Flask", "Django", "WordPress", "WooCommerce", "Shopify"],
    frontend_and_design: ["Tailwind CSS", "Responsive UI", "Figma design handoff", "WCAG accessibility"],
    databases: ["MySQL", "SQL query optimization", "MongoDB"],
    apis_and_integrations: ["REST APIs", "Third-party API integration", "Webhooks", "Automation scripts"],
    devops_and_tools: ["Git", "GitHub", "Docker", "Composer", "NPM", "Webpack/Gulp", "CI/CD pipelines", "AWS"],
    performance_and_security: ["Object caching", "Image optimization", "CDN integration", "Critical CSS", "SSL/TLS", "WAF", "Least-privilege roles"],
    ai_assisted_development: ["Cursor IDE", "GitHub Copilot", "ChatGPT", "Claude", "LangChain", "Hugging Face"],
  },
  experience: [
    {
      company: "LG Home Comfort",
      role: "Web Developer",
      location: "Mumbai",
      period: "Jan 2026 — Present",
      highlights: [
        "Maintain and enhance company and client WordPress websites, implementing updates, bug fixes, uptime monitoring, and performance improvements.",
        "Develop reusable theme templates, global sections, and template parts to accelerate content publishing and landing page creation.",
        "Build high-converting landing pages and microsites from Figma designs with pixel-perfect, responsive implementation and WCAG accessibility compliance.",
        "Apply front-end performance improvements including critical CSS, lazy loading, and image optimization; manage Git-based staging and production workflows.",
      ],
      tech: ["WordPress", "Figma", "Tailwind CSS", "Git", "WCAG"],
    },
    {
      company: "GoAhead Digital",
      role: "Full Stack Developer — React.js, Python, WordPress & APIs",
      location: "Mumbai",
      period: "Jul 2023 — Jan 2026",
      highlights: [
        "Built and maintained full-stack web applications and client websites using React.js, Python, FastAPI, PHP, JavaScript, and WordPress.",
        "Developed REST APIs, webhook integrations, and backend services in Python and FastAPI to connect front-end experiences with third-party platforms.",
        "Translated Figma mockups into responsive, reusable UI components, landing pages, and web app screens.",
        "Optimized site performance via object caching, asset bundling, image compression, and CDN integration, achieving substantial PageSpeed score improvements.",
        "Hardened security using WAF rules, least-privilege access control, plugin vetting, and CI-based deployments.",
        "Leveraged AI coding tools (Cursor IDE, GitHub Copilot, ChatGPT, Claude) to accelerate debugging, prototyping, and feature delivery.",
      ],
      tech: ["React.js", "Python", "FastAPI", "WordPress", "PHP", "Docker", "CI/CD"],
    },
    {
      company: "Gradeup Assignment",
      role: "SDE Intern — Backend & Web",
      location: "Mumbai (Remote)",
      period: "Dec 2022 — Jun 2023",
      highlights: [
        "Built backend features, REST APIs, and server-side business logic for learning products using Python.",
        "Implemented caching strategies and optimized SQL queries and indexes to improve throughput and reduce latency.",
        "Maintained Git-based branching workflows and CI-driven deployments.",
      ],
      tech: ["Python", "REST APIs", "MySQL", "Git", "CI/CD"],
    },
    {
      company: "Shahu Technologies",
      role: "Web Development Intern",
      location: "Mumbai",
      period: "Jan 2022 — Jun 2022",
      highlights: [
        "Built and maintained client WordPress sites, migrated legacy PHP websites, and applied security hardening and performance fixes.",
        "Documented deployment procedures and created Docker-based local development environments to standardize team workflows.",
      ],
      tech: ["WordPress", "PHP", "Docker", "Security"],
    },
  ],
  services: ["Website design and build (WordPress with Elementor, Shopify, Wix)", "Google Business Profile setup and optimisation", "Local SEO: titles, LocalBusiness and FAQ schema, sitemaps, Search Console", "Fixes and speed work on existing sites"],
  client_sites: sites.map((s) => ({
    name: s.name,
    url: s.url,
    business: where(s),
    platform: s.platform,
    lighthouse_mobile: lighthouse[s.domain]?.mobile ?? null,
  })),
  google_business_profiles: {
    count: gbpTotals.count,
    reviews: gbpTotals.reviews,
    ratings: `${gbpTotals.minRating} to ${gbpTotals.maxRating}`,
    listings: listings.map((l) => ({ business: l.name, category: l.category, rating: l.rating, reviews: l.reviews, maps: l.mapsUrl })),
  },
  personal_projects: [
    {
      title: "LG City Manager — WordPress Plugin",
      description:
        "WordPress plugin for city-based content management on service business sites. Supports dynamic URL rewriting, location persistence, fallback redirects, and an admin dashboard for managing service areas, cities, and sub-services — improving UX and local SEO structure.",
      tech: ["WordPress", "PHP", "Custom Plugin", "Local SEO"],
    },
    {
      title: "Domain-Specific AI Support Copilot",
      description:
        "Agentic support assistant that ingests a domain's knowledge base (docs, FAQs, PDFs), answers questions with cited sources, and takes real actions via tool calls — creating helpdesk tickets, summarising email threads, and auto-filling forms. Built on OpenAI's Responses API for stateful, multi-turn agent loops with persistent context. FastAPI backend exposes a streaming chat endpoint; ChromaDB handles vector retrieval; React front-end renders citations inline and surfaces pending tool confirmations before execution.",
      tech: ["Python", "OpenAI Responses API", "FastAPI", "LangChain", "ChromaDB", "React.js"],
    },
    {
      title: "Medical Chatbot (RAG + Transformers)",
      description: "Retrieval-augmented generation system using LangChain and Hugging Face; integrated with WordPress via REST API. Achieved 35% improvement in relevant response rate.",
      tech: ["Python", "LangChain", "Hugging Face", "WordPress REST API"],
    },
    {
      title: "Web Scraper & ETL Dataset Pipeline",
      description: "Scalable web scrapers and ETL pipelines to generate training corpora for domain-specific LLM fine-tuning.",
      tech: ["Python", "ETL", "NLP", "Data Engineering"],
    },
    {
      title: "E-Commerce Semantic Search API",
      description: "Product search using vector embeddings and ANN retrieval with dynamic product descriptions.",
      tech: ["Python", "Vector Embeddings", "ANN", "FastAPI"],
    },
    {
      title: "Arduino Smart Street Light (IoT)",
      description: "Embedded-systems prototype integrating microcontroller-based street-light automation with cloud telemetry.",
      tech: ["Arduino", "C++", "IoT", "Cloud Telemetry"],
    },
  ],
  education: [
    {
      degree: "B.Tech., Computer Engineering",
      institution: "VOGCE, University of Mumbai",
      period: "2019 — 2023",
    },
    {
      degree: "Diploma, Computer Engineering",
      institution: "VESP, MSBTE",
      period: "2016 — 2019",
    },
  ],
  certifications: [
    "Google Data Analytics — Coursera",
    "Google Project Management — Coursera",
    "TCS iON: Web Development & Ethical Hacking",
    "Udemy: PHP, WordPress Theme & Plugin Development, Web Performance Optimization",
  ],
};

export async function GET() {
  return Response.json(resume, {
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}
