"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GitCommitHorizontal } from "lucide-react";
import { SiFigma } from "react-icons/si";
import type { ProjectItem } from "@/data/projects";
import { TechPill } from "@/components/projects/TechPill";
import { CaseStudyImageSlider } from "@/components/projects/CaseStudyImageSlider";

interface SplitProjectFigmaProps {
  project: ProjectItem;
  commitCount?: number;
}

export function SplitProjectFigma({ project, commitCount }: SplitProjectFigmaProps) {
  const router = useRouter();
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <article
      onClick={() => router.push(caseStudyHref)}
      onKeyDown={(e) => {
        if (e.key === "Enter") router.push(caseStudyHref);
      }}
      role="link"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      className="ide-card group overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/70 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
    >
      {/* Split Editor Header Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--border-subtle)] bg-[var(--bg-backdrop)]">
        {/* Left Pane Tab */}
        <div className="lg:col-span-7 flex items-center justify-between border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
          <div className="relative flex h-9 items-center gap-2 border-r border-[var(--border-subtle)] bg-[var(--bg-editor)] px-4 font-mono text-[11.5px]">
            <span
              className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="font-bold text-[var(--syntax-blue)]">TS</span>
            <span className="font-semibold text-[var(--text-primary)]">
              {project.fileName}
            </span>
          </div>
          <span className="hidden sm:inline pr-4 font-mono text-[10.5px] text-[var(--text-muted)]">
            {project.category} · {project.year}
          </span>
        </div>

        {/* Right Pane Tab (.fig Preview + External Link) */}
        <div className="lg:col-span-5 flex items-center justify-between gap-2 pr-2.5">
          <div className="relative flex h-9 items-center gap-2 border-r border-[var(--border-subtle)] bg-[var(--bg-editor)] px-3.5 font-mono text-[11px] min-w-0">
            <span
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ backgroundColor: project.accentColor }}
              aria-hidden="true"
            />
            <span
              className="truncate font-semibold"
              style={{ color: project.accentColor }}
            >
              ❖ {project.figmaFileName} [Preview]
            </span>
          </div>

          {project.figmaUrl ? (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 rounded-[5px] border border-[var(--accent-primary)] bg-[var(--accent-primary)]/18 px-2.5 py-1 text-[11px] font-semibold text-[var(--syntax-blue)] hover:bg-[var(--accent-primary)]/28 transition-colors"
            >
              Open in Figma ↗
            </a>
          ) : project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 rounded-[5px] border border-[var(--accent-primary)] bg-[var(--accent-primary)]/18 px-2.5 py-1 text-[11px] font-semibold text-[var(--syntax-blue)] hover:bg-[var(--accent-primary)]/28 transition-colors"
            >
              Live Demo ↗
            </a>
          ) : (
            <Link
              href={caseStudyHref}
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 rounded-[5px] border border-[var(--accent-primary)] bg-[var(--accent-primary)]/18 px-2.5 py-1 text-[11px] font-semibold text-[var(--syntax-blue)] hover:bg-[var(--accent-primary)]/28 transition-colors"
            >
              Inspect UI →
            </Link>
          )}
        </div>
      </div>

      {/* Split Editor Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Pane: Details, Problem Statement, Stack, CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 p-5 sm:p-6 lg:border-r border-[var(--border-subtle)]">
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

            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--syntax-blue)]">
                {project.title}
              </h3>
              {commitCount !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-glass-subcard)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--syntax-green)]">
                  <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {commitCount.toLocaleString()} commits
                </span>
              )}
            </div>

            {/* // PROBLEM_STATEMENT Box */}
            <div className="ide-subcard mt-3.5 rounded-[7px] border border-[var(--border-subtle)] p-3.5">
              <div className="font-mono text-[10.5px] font-bold text-[var(--syntax-yellow)]">
                {`// PROBLEM_STATEMENT`}
              </div>
              <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>

            {/* Techs Used Pills (all techs from case study) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechPill key={tech} name={tech} />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href={caseStudyHref}
              onClick={(e) => e.stopPropagation()}
              className="group/cta inline-flex h-10 items-center justify-center gap-1.5 rounded-[7px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-5 text-xs sm:text-[13px] font-bold text-white shadow-sm transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
            >
              <span>Read Case Study</span>
              <span
                className="inline-block transition-transform duration-150 group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex h-10 items-center justify-center rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-4 text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]/60 active:scale-[0.98]"
            >
              GitHub Source ↗
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex h-10 items-center justify-center rounded-[7px] border border-[var(--syntax-green)]/45 bg-[var(--syntax-green)]/12 px-4 font-mono text-xs font-semibold text-[var(--syntax-green)] transition-all duration-150 hover:bg-[var(--syntax-green)]/22 active:scale-[0.98]"
              >
                Live Site ↗
              </a>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[7px] border border-[var(--syntax-purple)]/45 bg-[var(--syntax-purple)]/12 px-4 font-mono text-xs font-semibold text-[var(--syntax-purple)] transition-all duration-150 hover:bg-[var(--syntax-purple)]/22 active:scale-[0.98]"
              >
                <SiFigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Figma ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Pane: Interactive E-Commerce Image Slider + Lightbox */}
        <div className="lg:col-span-5 flex flex-col p-4 sm:p-5 bg-[var(--bg-backdrop)]/40">
          <CaseStudyImageSlider
            projectTitle={project.title}
            figmaFileName={project.figmaFileName}
            accentColor={project.accentColor}
            screens={project.figmaPreviewScreens}
            compact
          />
        </div>
      </div>
    </article>
  );
}
