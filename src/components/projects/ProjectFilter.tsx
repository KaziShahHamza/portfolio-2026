"use client";

import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { SplitProjectFigma } from "@/components/home/SplitProjectFigma";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "E-Commerce",
  "Client Work",
  "AI/ML",
  "Desktop",
];

interface ProjectFilterProps {
  commitCounts?: Record<string, number>;
}

export function ProjectFilter({ commitCounts = {} }: ProjectFilterProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {CATEGORIES.map((cat) => {
          const isActive = cat === activeCategory;
          const count =
            cat === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex h-9 items-center gap-2 rounded-[6px] px-4 text-xs sm:text-[13px] transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                isActive
                  ? "bg-gradient-to-br from-[#007ACC] to-[#005A9E] font-bold text-white shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-editor)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]/60 hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`font-mono text-[10.5px] ${
                  isActive ? "text-white/85" : "text-[var(--text-muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered Split-Editor Project Cards */}
      <div className="space-y-5">
        {filtered.map((project) => (
          <SplitProjectFigma
            key={project.slug}
            project={project}
            commitCount={commitCounts[project.slug]}
          />
        ))}
      </div>
    </div>
  );
}
