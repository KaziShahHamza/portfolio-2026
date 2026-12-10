"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { AINewsFeed } from "@/lib/ai-news";

interface AINewsCardProps {
  feed: AINewsFeed;
}

export function AINewsCard({ feed }: AINewsCardProps) {
  const items = feed.items.slice(0, 5);
  const [index, setIndex] = useState(0);

  const current = items[index];
  if (!current) return null;

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % items.length);

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-3.5 py-1.5 font-mono text-[10.5px]">
        <span className="flex items-center gap-1.5 font-bold text-[var(--syntax-cyan)] truncate">
          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
          LAST 30 DAYS AI NEWS
        </span>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] text-[var(--text-muted)] mr-1">
            {index + 1}/{items.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous AI news article"
            className="flex h-5 w-5 items-center justify-center rounded border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next AI news article"
            className="flex h-5 w-5 items-center justify-center rounded border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Compact 1-2 line Clickable Article Body */}
      <a
        href={current.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-1 items-center justify-between gap-3 px-3.5 py-3 transition-colors hover:bg-[var(--bg-surface-hover)]/45 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--accent-primary)]"
      >
        <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-primary)] group-hover:text-[var(--syntax-blue)] transition-colors line-clamp-2">
          <span className="mr-2 inline-block rounded border border-[var(--syntax-cyan)]/35 bg-[var(--syntax-cyan)]/10 px-1.5 py-0.5 align-middle font-mono text-[9.5px] font-bold text-[var(--syntax-cyan)]">
            {current.sourceName}
          </span>
          <span>{current.title}</span>
        </p>

        <div className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
          <span className="hidden sm:inline">{current.publishedLabel}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--syntax-blue)]"
            aria-hidden="true"
          />
        </div>
      </a>
    </div>
  );
}
