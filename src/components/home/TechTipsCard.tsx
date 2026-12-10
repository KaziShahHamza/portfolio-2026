"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import aiTipsData from "@/data/ai-tips.json";

export interface AITip {
  id: string;
  category: string;
  tip: string;
}

const AI_TIPS = aiTipsData as AITip[];

interface TechTipsCardProps {
  initialIndex: number;
}

export function TechTipsCard({ initialIndex }: TechTipsCardProps) {
  const safeInitial = ((initialIndex % AI_TIPS.length) + AI_TIPS.length) % AI_TIPS.length;
  const [index, setIndex] = useState(safeInitial);

  const current = AI_TIPS[index];

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + AI_TIPS.length) % AI_TIPS.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % AI_TIPS.length);

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-3.5 py-1.5 font-mono text-[10.5px]">
        <span className="flex items-center gap-1.5 font-bold text-[var(--syntax-yellow)] truncate">
          <Lightbulb className="h-3 w-3 shrink-0" aria-hidden="true" />
          TODAY&apos;S AI TIP
        </span>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] text-[var(--text-muted)] mr-1">
            {index + 1}/{AI_TIPS.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous AI tip"
            className="flex h-5 w-5 items-center justify-center rounded border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next AI tip"
            className="flex h-5 w-5 items-center justify-center rounded border border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Compact 1-2 line Body */}
      <div className="flex flex-1 items-center px-3.5 py-3">
        <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)] line-clamp-2">
          <span className="mr-2 inline-block rounded border border-[var(--syntax-yellow)]/35 bg-[var(--syntax-yellow)]/10 px-1.5 py-0.5 align-middle font-mono text-[9.5px] font-bold text-[var(--syntax-yellow)]">
            {current.category}
          </span>
          <span className="text-[var(--text-primary)]">{current.tip}</span>
        </p>
      </div>
    </div>
  );
}
