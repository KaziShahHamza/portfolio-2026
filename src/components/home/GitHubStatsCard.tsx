import {
  BookMarked,
  CircleDot,
  Flame,
  GitCommitHorizontal,
  GitPullRequest,
  Star,
} from "lucide-react";
import type { GitHubTelemetryData } from "@/lib/github";

interface GitHubStatsCardProps {
  data: GitHubTelemetryData;
}

export function GitHubStatsCard({ data }: GitHubStatsCardProps) {
  const statRows = [
    {
      label: "Total Stars Earned",
      value: data.totalStars,
      icon: Star,
      color: "text-[var(--syntax-yellow)]",
    },
    {
      label: "Total Commits (last year)",
      value: data.totalCommitsLastYear,
      icon: GitCommitHorizontal,
      color: "text-[var(--syntax-blue)]",
    },
    {
      label: "Total PRs",
      value: data.totalPRs,
      icon: GitPullRequest,
      color: "text-[var(--syntax-purple)]",
    },
    {
      label: "Total Issues",
      value: data.totalIssues,
      icon: CircleDot,
      color: "text-[var(--syntax-green)]",
    },
    {
      label: "Contributed To (last year)",
      value: data.contributedToLastYear,
      icon: BookMarked,
      color: "text-[var(--syntax-cyan)]",
    },
  ];

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 font-mono text-[11px]">
        <span className="font-bold text-[var(--text-primary)] truncate">
          STREAK &amp; STATS // github.ts
        </span>
        <span className="shrink-0 text-[10px] font-semibold text-[var(--syntax-blue)]">
          LIVE
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        {/* Contribution Streak Row */}
        <div className="grid grid-cols-3 items-center divide-x divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] py-3 text-center">
          <div className="px-2">
            <div className="font-mono text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {data.allTimeContributions.toLocaleString()}
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[var(--text-muted)]">
              Total Contributions
            </div>
          </div>

          <div className="flex flex-col items-center px-2">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--syntax-green)] bg-[var(--syntax-green)]/10">
              <Flame className="absolute -top-2 h-3.5 w-3.5 fill-[var(--syntax-blue)] text-[var(--syntax-blue)]" />
              <span className="font-mono text-base font-extrabold text-[var(--text-primary)]">
                {data.currentStreak}
              </span>
            </div>
            <div className="mt-1 text-[10px] font-semibold text-[var(--syntax-green)]">
              Current Streak
            </div>
          </div>

          <div className="px-2">
            <div className="font-mono text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
              {data.longestStreak}
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[var(--text-muted)]">
              Longest Streak
            </div>
          </div>
        </div>

        {/* GitHub Stats List */}
        <div className="space-y-2">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            GitHub Stats
          </div>
          <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3">
            {statRows.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                    <Icon className={`h-3.5 w-3.5 shrink-0 ${row.color}`} />
                    {row.label}
                  </span>
                  <span className="font-mono font-bold text-[var(--text-primary)]">
                    {row.value.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
