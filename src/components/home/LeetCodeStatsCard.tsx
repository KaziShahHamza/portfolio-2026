import { LEETCODE_FALLBACK } from "@/lib/leetcode";

export function LeetCodeStatsCard() {
  const stats = LEETCODE_FALLBACK;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 font-mono text-[11px]">
        <a
          href={stats.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[var(--syntax-yellow)] hover:underline"
        >
          LEETCODE // @{stats.username}
        </a>
        <span className="text-[var(--syntax-green)]">● UNLOCKED</span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="text-xs text-[var(--text-muted)]">Problems Solved</div>
          <div className="mt-1 font-mono text-3xl font-bold text-[var(--text-primary)]">
            {stats.totalSolved}+
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-2.5">
            <div className="text-[10px] text-[var(--syntax-green)]">Easy</div>
            <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
              {stats.easy}
            </div>
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-2.5">
            <div className="text-[10px] text-[var(--syntax-yellow)]">Medium</div>
            <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
              {stats.medium}
            </div>
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-2.5">
            <div className="text-[10px] text-[var(--syntax-red)]">Hard</div>
            <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
              {stats.hard}
            </div>
          </div>
        </div>

        <a
          href={stats.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] py-2 font-mono text-xs font-semibold text-[var(--syntax-blue)] hover:border-[var(--syntax-blue)] transition-colors"
        >
          View LeetCode Profile ↗
        </a>
      </div>
    </div>
  );
}
