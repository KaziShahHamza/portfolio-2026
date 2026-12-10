import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GitCommitHorizontal } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { getProjectCommitCounts } from "@/lib/github";
import { CaseStudyArchitecture } from "@/components/projects/CaseStudyArchitecture";
import { CaseStudyImageSlider } from "@/components/projects/CaseStudyImageSlider";
import { TechPill } from "@/components/projects/TechPill";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — Kazi Shah Hamza" };
  }
  return {
    title: `${project.title} (${project.fileName}) — Kazi Shah Hamza`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const commitCounts = await getProjectCommitCounts([project.slug]);
  const commitCount = commitCounts[project.slug];

  return (
    <main className="mx-auto flex w-full max-w-[1140px] flex-col gap-8 px-4 py-6 sm:px-7 sm:py-8">
      {/* Back Link & Hero */}
      <header className="space-y-4">
        <Link
          href="/projects"
          className="inline-flex items-center font-mono text-xs font-semibold text-[var(--syntax-blue)] hover:underline"
        >
          ← Back to Projects.tsx
        </Link>

        <div>
          <span
            className="inline-block rounded-[5px] border px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wide"
            style={{
              color: project.accentColor,
              borderColor: `${project.accentColor}66`,
              backgroundColor: `${project.accentColor}1A`,
            }}
          >
            {project.category} · {project.year}
          </span>
          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <h1 className="bg-gradient-to-r from-[#61AFEF] via-[#56B6C2] to-[#98C379] bg-clip-text text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-transparent">
              {project.title}
            </h1>
            {commitCount !== undefined && (
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-editor)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--syntax-green)]">
                <GitCommitHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                {commitCount.toLocaleString()} commits
              </span>
            )}
          </div>
          <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>
        </div>

        {/* External Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-5 text-xs sm:text-[13px] font-bold text-white shadow-sm transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
            >
              Live Demo ↗
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-editor)] px-5 text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]/60 active:scale-[0.98]"
          >
            GitHub Repo ↗
          </a>
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[7px] border border-[var(--syntax-purple)]/60 bg-[var(--syntax-purple)]/12 px-5 text-xs sm:text-[13px] font-semibold text-[var(--syntax-purple)] transition-all duration-150 hover:bg-[var(--syntax-purple)]/22 active:scale-[0.98]"
            >
              Open in Figma ↗
            </a>
          )}
        </div>
      </header>

      {/* Split Preview: Key Engineering Highlights vs Figma Flows */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="ide-card rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
          <div className="font-mono text-[11px] font-bold text-[var(--syntax-blue)]">
            {"// KEY_HIGHLIGHTS"}
          </div>
          <h2 className="mt-1.5 text-base font-bold text-[var(--text-primary)]">
            Engineering Highlights
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-mono text-[var(--syntax-green)]">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <CaseStudyImageSlider
          projectTitle={project.title}
          figmaFileName={project.figmaFileName}
          accentColor={project.accentColor}
          screens={project.figmaPreviewScreens}
        />
      </section>

      {/* Techs Used (placed above Problem Statement for quick scanning) */}
      <section className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
        <p className="font-mono text-[11px] font-bold text-[var(--syntax-blue)]">
          {"// TECH_STACK"}
        </p>
        <h2 className="mt-1 text-base font-bold text-[var(--text-primary)]">
          Techs Used
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechPill key={tech} name={tech} />
          ))}
        </div>
      </section>

      {/* Problem Statement */}
      <section className="rounded-[10px] border border-[var(--syntax-red)]/50 bg-[var(--bg-editor)] p-5 sm:p-6">
        <p className="font-mono text-[11px] font-bold text-[var(--syntax-red)]">
          {"// PROBLEM_STATEMENT"}
        </p>
        <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[var(--text-primary)]">
          {project.problemStatement}
        </p>
      </section>

      {/* Motivation + Target User Profiles */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="ide-card rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
          <p className="font-mono text-[11px] font-bold text-[var(--syntax-green)]">
            {"// MOTIVATION"}
          </p>
          <h2 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            Why I Built This
          </h2>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.motivation}
          </p>
        </div>

        <div className="ide-card rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
          <p className="font-mono text-[11px] font-bold text-[var(--syntax-blue)]">
            {"// TARGET_USER_PROFILES"}
          </p>
          <h2 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            Who It Serves
          </h2>
          <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
            {project.targetUsers.map((user) => (
              <li key={user} className="flex items-start gap-2">
                <span className="text-[var(--syntax-blue)]">•</span>
                <span>{user}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* System Architecture */}
      <CaseStudyArchitecture
        nodes={project.architecture}
        accentColor={project.accentColor}
      />

      {/* Next Case Study Footer */}
      {nextProject && (
        <div className="ide-card flex items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] px-5 py-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            <span className="inline-block transition-transform duration-150 group-hover:-translate-x-0.5">
              ←
            </span>
            <span>All Projects</span>
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--syntax-blue)] hover:underline"
          >
            <span>Next: {nextProject.fileName}</span>
            <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      )}
    </main>
  );
}
