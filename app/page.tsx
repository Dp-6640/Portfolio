import Image from "next/image";
import { featuredProjects, type Project } from "@/lib/projects";

// ─── Types ────────────────────────────────────────────────────────────────────

type Experience = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tech: string[];
};

type PersonalProject = {
  title: string;
  description: string;
  tech: string[];
};

type Education = {
  degree: string;
  institution: string;
  period: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const experience: Experience[] = [
  {
    company: "LG Home Comfort",
    role: "Web Developer",
    period: "Jan 2026 — Present",
    bullets: [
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
    period: "Jul 2023 — Jan 2026",
    bullets: [
      "Built and maintained full-stack web applications and client websites using React.js, Python, FastAPI, PHP, JavaScript, and WordPress.",
      "Developed REST APIs, webhook integrations, and backend services in Python and FastAPI to connect front-end experiences with third-party platforms.",
      "Translated Figma mockups into responsive, reusable UI components, landing pages, and web app screens with a strong focus on performance and usability.",
      "Optimized site performance via object caching, asset bundling, image compression, and CDN integration, achieving substantial PageSpeed score improvements.",
      "Hardened security using WAF rules, least-privilege access control, plugin vetting, and CI-based deployments.",
    ],
    tech: ["React.js", "Python", "FastAPI", "WordPress", "PHP", "Docker", "CI/CD"],
  },
  {
    company: "Gradeup Assignment",
    role: "SDE Intern — Backend & Web",
    period: "Dec 2022 — Jun 2023",
    bullets: [
      "Built backend features, REST APIs, and server-side business logic for learning products using Python.",
      "Implemented caching strategies and optimized SQL queries and indexes to improve throughput and reduce latency.",
      "Maintained Git-based branching workflows and CI-driven deployments; collaborated with front-end teams for seamless API integration.",
    ],
    tech: ["Python", "REST APIs", "MySQL", "Git", "CI/CD"],
  },
  {
    company: "Shahu Technologies",
    role: "Web Development Intern",
    period: "Jan 2022 — Jun 2022",
    bullets: [
      "Built and maintained client WordPress sites, migrated legacy PHP websites, and applied security hardening and performance fixes.",
      "Documented deployment procedures and created Docker-based local development environments to standardize team workflows.",
    ],
    tech: ["WordPress", "PHP", "Docker", "Security"],
  },
];

const personalProjects: PersonalProject[] = [
  {
    title: "LG City Manager — WordPress Plugin",
    description:
      "WordPress plugin designed to simplify city-based content management for service businesses. Supports dynamic URL rewriting, location persistence, fallback redirects, and an admin-controlled system for managing service areas — improving both user experience and local SEO structure.",
    tech: ["WordPress", "PHP", "Custom Plugin", "Local SEO"],
  },
  {
    title: "Domain-Specific AI Support Copilot",
    description:
      "Agentic support assistant that ingests a domain's knowledge base (docs, FAQs, PDFs), answers questions with cited sources, and takes real actions via tool calls — creating helpdesk tickets, summarising email threads, and auto-filling forms. Built on OpenAI's Responses API for stateful, multi-turn agent loops with persistent context. FastAPI backend exposes a streaming chat endpoint; ChromaDB handles vector retrieval; a React front-end renders citations inline and surfaces pending tool confirmations before execution.",
    tech: ["Python", "OpenAI Responses API", "FastAPI", "LangChain", "ChromaDB", "React.js"],
  },
  {
    title: "Medical Chatbot (RAG + Transformers)",
    description:
      "Retrieval-augmented generation system using LangChain and Hugging Face — combines domain documents with a fine-tuned transformer model, integrated with WordPress via REST API. Achieved 35% improvement in relevant response rate during pilot testing.",
    tech: ["Python", "LangChain", "Hugging Face", "WordPress REST API"],
  },
  {
    title: "Web Scraper & ETL Dataset Pipeline",
    description:
      "Scalable web scrapers and ETL pipelines to generate training corpora for domain-specific LLM fine-tuning — automated annotation, deduplication, and preprocessing to produce clean, structured datasets.",
    tech: ["Python", "ETL", "NLP", "Data Engineering"],
  },
  {
    title: "E-Commerce Semantic Search API",
    description:
      "Product search using vector embeddings and approximate nearest-neighbor (ANN) retrieval, with prompt templates for dynamic product descriptions and personalized recommendations.",
    tech: ["Python", "Vector Embeddings", "ANN", "FastAPI"],
  },
  {
    title: "Arduino Smart Street Light (IoT)",
    description:
      "Embedded-systems prototype integrating microcontroller-based street-light automation with cloud telemetry for urban energy optimization and remote monitoring.",
    tech: ["Arduino", "C++", "IoT", "Cloud Telemetry"],
  },
];

const skills: Record<string, string[]> = {
  Languages: ["Python", "JavaScript (ES6+)", "PHP", "TypeScript", "HTML5 / CSS3", "SQL"],
  Frameworks: ["React.js", "FastAPI", "WordPress", "WooCommerce", "Shopify", "Flask", "Django"],
  "Frontend & Design": ["Tailwind CSS", "Figma handoff", "Responsive UI", "WCAG / a11y"],
  "DevOps & AI": ["Git / GitHub", "Docker", "CI/CD", "GitHub Copilot", "LangChain", "AWS"],
};

const education: Education[] = [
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
];

const certifications = [
  "Google Data Analytics — Coursera",
  "Google Project Management — Coursera",
  "TCS iON: Web Development & Ethical Hacking",
  "Udemy: PHP, WordPress Theme & Plugin Development, Web Performance Optimization",
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-neutral-900 focus:text-white dark:focus:bg-white dark:focus:text-neutral-900 focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a
            href="#"
            aria-label="Devendra Patil — back to top"
            className="font-bold text-sm tracking-tight hover:opacity-70 transition-opacity"
          >
            Dp
          </a>
          <nav aria-label="Main navigation">
            <ul className="hidden sm:flex items-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <a href="#about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">About</a>
              </li>
              <li>
                <a href="/work" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Work</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Skills</a>
              </li>
              <li>
                <a
                  href="mailto:patildevendrar@gmail.com"
                  className="px-4 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-sm font-medium hover:opacity-80 transition-opacity"
                >
                  Hire me
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="max-w-5xl mx-auto px-6">

        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section aria-label="Introduction" className="relative hero-glow py-24 sm:py-32">
          <p className="text-sm font-mono text-indigo-500 dark:text-indigo-400 mb-4 tracking-wide">
            Mumbai, India · Available for new projects
          </p>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-none mb-6">
            Hi, I&apos;m Devendra.
            <br />
            <span className="text-neutral-400 dark:text-neutral-500">
              Full Stack Developer.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed mb-10">
            4+ years building high-performance WordPress sites, React apps, and
            Python APIs — from pixel-perfect Figma handoffs to production
            deployments with real performance and security results.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/work"
              className="px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full font-medium hover:opacity-80 transition-opacity"
            >
              See my work
            </a>
            <a
              href="mailto:patildevendrar@gmail.com"
              className="px-6 py-3 border border-neutral-300 dark:border-neutral-700 rounded-full font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Get in touch
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-neutral-200 dark:border-neutral-800">
            {[
              { value: "4+", label: "Years experience" },
              { value: "50+", label: "Client websites" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold tracking-tight">{value}</p>
                <p className="text-sm text-neutral-500 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── About ───────────────────────────────────────────────────────── */}
        <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <SectionLabel headingId="about-heading">About me</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-10 sm:gap-16">
            <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                I&apos;m a full stack developer based in Mumbai with 4+ years of
                experience building, customising, and maintaining high-performance
                WordPress websites, web applications, REST APIs, and landing pages.
              </p>
              <p>
                I&apos;m proficient in React.js, Python, FastAPI, PHP, and
                JavaScript, and comfortable across the full stack — from UI
                implementation and API integration to deployment, debugging, and
                optimisation.
              </p>
            </div>
            <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <p>
                I work with AI-assisted development tools (Cursor IDE, GitHub
                Copilot, Claude) and have hands-on experience with Figma-based
                design handoff, WCAG accessibility standards, and production
                security hardening.
              </p>
              <a
                href="mailto:patildevendrar@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4"
              >
                patildevendrar@gmail.com →
              </a>
            </div>
          </div>
        </section>

        {/* ── Experience ──────────────────────────────────────────────────── */}
        <section id="experience" aria-labelledby="experience-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <SectionLabel headingId="experience-heading">Experience</SectionLabel>
          <ol className="space-y-12">
            {experience.map((job) => (
              <li
                key={job.company + job.role}
                className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-8"
              >
                <div>
                  <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500 leading-relaxed">
                    {job.period}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 leading-snug">
                    {job.role}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-3">
                    {job.company} · Mumbai
                  </p>
                  <ul className="space-y-2 mb-4">
                    {job.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pl-4 relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-300 dark:before:bg-neutral-600"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.tech.map((t) => (
                      <li
                        key={t}
                        className="text-xs px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Client Work ─────────────────────────────────────────────────── */}
        <section id="work" aria-labelledby="work-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-4 mb-10">
            <h2
              id="work-heading"
              className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 whitespace-nowrap"
            >
              Client work
            </h2>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />
            <a
              href="/work"
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              View all 29 →
            </a>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            {featuredProjects.map((project) => (
              <li key={project.title}>
                <BrowserMockup project={project} />
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <a
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 dark:border-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Browse all 29 client websites ↗
            </a>
          </div>
        </section>

        {/* ── Personal Projects ────────────────────────────────────────────── */}
        <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <SectionLabel headingId="projects-heading">Selected projects</SectionLabel>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {personalProjects.map((project) => (
              <li
                key={project.title}
                className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="text-xs px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Skills ──────────────────────────────────────────────────────── */}
        <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <SectionLabel headingId="skills-heading">Skills</SectionLabel>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-3">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {items.map((skill) => (
                    <li key={skill} className="text-sm text-neutral-700 dark:text-neutral-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Education & Certifications ──────────────────────────────────── */}
        <section id="education" aria-labelledby="education-heading" className="py-20 sm:py-24 border-t border-neutral-200 dark:border-neutral-800">
          <SectionLabel headingId="education-heading">Education & certifications</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-10 sm:gap-16">
            {/* Education */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-5">
                Degrees
              </h3>
              <ol className="space-y-6">
                {education.map((ed) => (
                  <li key={ed.degree}>
                    <p className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">
                      {ed.degree}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {ed.institution}
                    </p>
                    <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500 mt-0.5">
                      {ed.period}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            {/* Certifications */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-5">
                Certifications
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="text-sm text-neutral-700 dark:text-neutral-300 pl-4 relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-indigo-300 dark:before:bg-indigo-700"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer
          role="contentinfo"
          className="py-10 border-t border-neutral-200 dark:border-neutral-800 text-sm text-neutral-500 flex flex-wrap gap-4 justify-between items-center"
        >
          <span>© {new Date().getFullYear()} Devendra Patil · Mumbai, India</span>
          <nav aria-label="Social links">
            <ul className="flex gap-5">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:patildevendrar@gmail.com"
                  className="hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </nav>
        </footer>
      </main>
    </>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function BrowserMockup({ project }: { project: Project }) {
  return (
    <article className="group">
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title}`}
        className="block mb-5"
      >
        <div className="card-3d rounded-xl overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
            <span className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
            <div className="flex-1 ml-2 bg-white dark:bg-neutral-700 rounded-md px-3 py-1 text-xs text-neutral-400 dark:text-neutral-500 truncate select-none">
              {project.domain}
            </div>
          </div>
          {/* Screenshot */}
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
            <Image
              src={project.screenshot}
              alt={`${project.title} website screenshot`}
              fill
              className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </a>

      <div className="flex items-start justify-between gap-4 mb-1.5">
        <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
          {project.title}
        </h3>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title} (opens in new tab)`}
          className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors shrink-0 mt-0.5 text-lg leading-none"
        >
          ↗
        </a>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">
        {project.description}
      </p>
      <ul className="flex flex-wrap gap-2" aria-label="Tags">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="text-xs px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

function SectionLabel({
  children,
  headingId,
}: {
  children: React.ReactNode;
  headingId: string;
}) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <h2
        id={headingId}
        className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 whitespace-nowrap"
      >
        {children}
      </h2>
      <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />
    </div>
  );
}
