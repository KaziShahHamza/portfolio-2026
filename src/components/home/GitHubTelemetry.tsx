import type { GitHubTelemetryData } from "@/lib/github";
import { PROJECTS } from "@/data/projects";

interface GitHubTelemetryProps {
  data: GitHubTelemetryData;
}

const HEATMAP_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#EBEDF0] dark:bg-[#282C34]",
  1: "bg-[#9BE9A8] dark:bg-[#2C5E3B]",
  2: "bg-[#40C463] dark:bg-[#377B49]",
  3: "bg-[#30A14E] dark:bg-[#469658]",
  4: "bg-[#216E39] dark:bg-[#98C379]",
};

export function GitHubTelemetry({ data }: GitHubTelemetryProps) {
  const topLangs = data.languages.slice(0, 4);
  const totalTopPct = topLangs.reduce((sum, l) => sum + l.percentage, 0) || 100;
  const activeDays = data.weeks.flat().filter((d) => d.count > 0).length;

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 font-mono text-[11px]">
        <a
          href={`https://github.com/${data.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[var(--text-primary)] hover:text-[var(--syntax-blue)] transition-colors truncate"
        >
          TELEMETRY // github.com/{data.username}
        </a>
        <span className="shrink-0 text-[10px] font-semibold text-[var(--syntax-green)]">
          ● {data.source === "live" ? "LIVE API SYNC" : "VERIFIED SYNC"}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-4 sm:p-5">
        {/* 4 Metric Tiles */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3">
            <div className="text-[11px] text-[var(--text-muted)]">
              Contributions (last year)
            </div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {data.totalContributions}
            </div>
          </div>
          <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3">
            <div className="text-[11px] text-[var(--text-muted)]">
              Public Repos
            </div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-[var(--syntax-blue)]">
              {data.publicRepos}
            </div>
          </div>
          <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3">
            <div className="text-[11px] text-[var(--text-muted)]">
              Active Days (last year)
            </div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-[var(--syntax-green)]">
              {activeDays} Days
            </div>
          </div>
          <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3">
            <div className="text-[11px] text-[var(--text-muted)]">
              Flagship Builds
            </div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-[var(--syntax-yellow)]">
              {PROJECTS.length} Curated
            </div>
          </div>
        </div>

        {/* Top Languages Proportional Bar */}
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] font-bold text-[var(--text-muted)]">
            <span>TOP LANGUAGES:</span>
            {topLangs.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] font-normal"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.name} {lang.percentage}%
              </span>
            ))}
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--bg-backdrop)] gap-0.5">
            {topLangs.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${(lang.percentage / totalTopPct) * 100}%`,
                  backgroundColor: lang.color,
                }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>
        </div>

        {/* 52-Week Contribution Heatmap */}
        <div>
          <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-[var(--text-muted)]">
            <span>52-WEEK CONTRIBUTION HEATMAP</span>
            <span className="hidden sm:inline font-normal">
              Less □ ▪ ▪ ▪ ■ More
            </span>
          </div>
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-[3px]">
              {data.weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                    <span
                      key={day.date}
                      title={`${day.date}: ${day.count} contributions`}
                      className={`h-[10px] w-[10px] rounded-[2px] transition-transform duration-100 hover:scale-125 hover:ring-1 hover:ring-[var(--text-primary)]/40 ${HEATMAP_LEVEL_CLASSES[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
