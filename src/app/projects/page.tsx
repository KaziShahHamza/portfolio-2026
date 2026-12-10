import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ROADMAP } from "@/data/roadmap";
import { getProjectCommitCounts } from "@/lib/github";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { TechPill } from "@/components/projects/TechPill";

export const metadata: Metadata = {
  title: "Projects.tsx — Kazi Shah Hamza",
  description:
    "Curated flagship builds by Kazi Shah Hamza paired with Figma prototypes and v2 roadmap.",
};

export default async function ProjectsPage() {
  const commitCounts = await getProjectCommitCounts(
    PROJECTS.map((p) => p.slug)
  );

  return (
    <main className="mx-auto flex w-full max-w-[1140px] flex-col gap-10 px-4 py-6 sm:px-7 sm:py-8">
      {/* Header */}
      <header className="space-y-2">
        <p className="font-mono text-xs font-bold text-[var(--syntax-blue)]">
          {"// src/pages/Projects.tsx"}
        </p>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
          Curated Projects &amp; Roadmap
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          Showing {PROJECTS.length} flagship builds from 52+ public repositories,
          each paired with interactive Figma design previews and architectural
          case studies.
        </p>
      </header>

      {/* Filterable Split-Editor Project Grid */}
      <ProjectFilter commitCounts={commitCounts} />

      {/* Building Next Roadmap */}
      <section id="roadmap" className="scroll-mt-6 space-y-4 pt-2">
        <div>
          <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-yellow)]">
            BUILDING NEXT · ROADMAP
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            Upcoming Builds &amp; v2 Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ROADMAP.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-[var(--syntax-yellow)]">
                    {item.version}
                  </span>
                  <span className="rounded border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-2 py-0.5 text-[10px] text-[var(--syntax-blue)]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <TechPill key={tech} name={tech} size="sm" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
