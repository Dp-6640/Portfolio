import type { Metadata } from "next";
import Image from "next/image";
import { allProjects, allCategories, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Client Work | Devendra Patil",
  description:
    "Full portfolio of client websites built by Devendra Patil — WordPress, Shopify, and custom web builds across 29 industries.",
};

// ─── Category colours ─────────────────────────────────────────────────────────
const categoryColour: Record<string, string> = {
  "Tourism & Travel":
    "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  Transport:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  Retail:
    "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  Professional:
    "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  Construction:
    "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Wellness:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Security:
    "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  Events:
    "bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
  Automotive:
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  Cleaning:
    "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
};

function categoryBadge(cat: string) {
  return categoryColour[cat] ?? "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400";
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WorkPage() {
  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-neutral-900 focus:text-white dark:focus:bg-white dark:focus:text-neutral-900 focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a
            href="/"
            aria-label="Devendra Patil — home"
            className="font-bold text-sm tracking-tight hover:opacity-70 transition-opacity"
          >
            Dp
          </a>
          <nav aria-label="Main navigation">
            <ul className="hidden sm:flex items-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <a href="/#about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  className="text-neutral-900 dark:text-white font-medium"
                  aria-current="page"
                >
                  Work
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                  Skills
                </a>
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

      <main id="main-content" className="max-w-6xl mx-auto px-6">

        {/* ── Page header ─────────────────────────────────────────────────── */}
        <section aria-label="Page header" className="py-16 sm:py-20 border-b border-neutral-200 dark:border-neutral-800">
          <p className="text-sm font-mono text-indigo-500 dark:text-indigo-400 mb-4 tracking-wide">
            ← <a href="/" className="hover:underline underline-offset-4">Back to home</a>
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-none mb-4">
            Client work
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            {allProjects.length} websites built and delivered across{" "}
            {allCategories.length - 1} industries.
          </p>
          {/* Category legend */}
          <div className="flex flex-wrap gap-2 mt-8" role="list" aria-label="Industry categories">
            {allCategories.slice(1).map((cat) => (
              <span
                key={cat}
                role="listitem"
                className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryBadge(cat)}`}
              >
                {cat}
              </span>
            ))}
          </div>
        </section>

        {/* ── Grid ────────────────────────────────────────────────────────── */}
        <section aria-labelledby="grid-heading" className="py-12 sm:py-16">
          <h2 id="grid-heading" className="sr-only">All client projects</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {allProjects.map((project) => (
              <li key={project.domain}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer
          role="contentinfo"
          className="py-10 border-t border-neutral-200 dark:border-neutral-800 text-sm text-neutral-500 flex flex-wrap gap-4 justify-between items-center"
        >
          <span>© {new Date().getFullYear()} Devendra Patil · Mumbai, India</span>
          <a
            href="mailto:patildevendrar@gmail.com"
            className="hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            patildevendrar@gmail.com
          </a>
        </footer>
      </main>
    </>
  );
}

// ─── Card component ───────────────────────────────────────────────────────────

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col">
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title}`}
        className="block mb-4"
      >
        <div className="card-flat rounded-xl overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 px-3 py-2.5 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 shrink-0" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 shrink-0" aria-hidden="true" />
            <div className="flex-1 ml-1.5 bg-white dark:bg-neutral-700 rounded px-2 py-0.5 text-[10px] text-neutral-400 dark:text-neutral-500 truncate select-none">
              {project.domain}
            </div>
          </div>
          {/* Screenshot */}
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
            <Image
              src={project.screenshot}
              alt={`${project.title} website screenshot`}
              fill
              className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </div>
      </a>

      {/* Meta */}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 leading-snug">
          {project.title}
        </h3>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title} (opens in new tab)`}
          className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors shrink-0 mt-0.5 text-base leading-none"
        >
          ↗
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${categoryBadge(project.category)}`}
        >
          {project.category}
        </span>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
