export interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubTelemetryData {
  username: string;
  totalContributions: number;
  publicRepos: number;
  currentStreak: number;
  languages: LanguageStat[];
  weeks: ContributionDay[][];
  source: "live" | "fallback";
}

const GITHUB_USERNAME = "KaziShahHamza";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#E5C07B",
  "Jupyter Notebook": "#DA5B0B",
  Python: "#3572A5",
  CSS: "#C678DD",
  "C++": "#E06C75",
  Java: "#B07219",
};

function generateFallbackHeatmap(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  const today = new Date("2026-12-08T00:00:00Z");
  const totalDays = 52 * 7;
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - totalDays + 1);

  for (let w = 0; w < 52; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const idx = w * 7 + d;
      const cellDate = new Date(start);
      cellDate.setUTCDate(start.getUTCDate() + idx);
      const iso = cellDate.toISOString().slice(0, 10);

      // Deterministic realistic activity pattern with an active recent streak
      const daysFromEnd = totalDays - 1 - idx;
      let level: 0 | 1 | 2 | 3 | 4;
      let count: number;

      if (daysFromEnd < 37) {
        const mod = (w * 5 + d * 3) % 4;
        level = (mod + 1) as 1 | 2 | 3 | 4;
        count = level * 2 + ((w + d) % 3);
      } else {
        const hash = (w * 17 + d * 31 + w * d) % 11;
        if (hash < 3) {
          level = 0;
          count = 0;
        } else if (hash < 6) {
          level = 1;
          count = 2;
        } else if (hash < 8) {
          level = 2;
          count = 4;
        } else if (hash < 10) {
          level = 3;
          count = 7;
        } else {
          level = 4;
          count = 11;
        }
      }

      week.push({ date: iso, count, level });
    }
    weeks.push(week);
  }
  return weeks;
}

export const FALLBACK_GITHUB_DATA: GitHubTelemetryData = {
  username: GITHUB_USERNAME,
  totalContributions: 915,
  publicRepos: 52,
  currentStreak: 37,
  languages: [
    { name: "TypeScript", percentage: 36, color: LANGUAGE_COLORS.TypeScript },
    { name: "JavaScript", percentage: 26, color: LANGUAGE_COLORS.JavaScript },
    {
      name: "Jupyter Notebook",
      percentage: 14,
      color: LANGUAGE_COLORS["Jupyter Notebook"],
    },
    { name: "Python", percentage: 11, color: LANGUAGE_COLORS.Python },
    { name: "CSS", percentage: 7, color: LANGUAGE_COLORS.CSS },
    { name: "C++", percentage: 6, color: LANGUAGE_COLORS["C++"] },
  ],
  weeks: generateFallbackHeatmap(),
  source: "fallback",
};

function mapCountToLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function computeCurrentStreak(weeks: ContributionDay[][]): number {
  const flat = weeks.flat();
  let streak = 0;
  for (let i = flat.length - 1; i >= 0; i--) {
    if (flat[i].count > 0) {
      streak++;
    } else if (i < flat.length - 1) {
      break;
    }
  }
  return streak;
}

interface GraphQLResponse {
  data?: {
    user?: {
      repositories?: {
        totalCount: number;
      };
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
            }[];
          }[];
        };
      };
    };
  };
}

export async function getGitHubTelemetry(): Promise<GitHubTelemetryData> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return FALLBACK_GITHUB_DATA;
  }

  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(privacy: PUBLIC) {
          totalCount
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return FALLBACK_GITHUB_DATA;
    }

    const json = (await res.json()) as GraphQLResponse;
    const user = json.data?.user;
    const calendar = user?.contributionsCollection?.contributionCalendar;
    if (!user || !calendar) {
      return FALLBACK_GITHUB_DATA;
    }

    const weeks: ContributionDay[][] = calendar.weeks
      .slice(-52)
      .map((week) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: mapCountToLevel(day.contributionCount),
        }))
      );

    return {
      username: GITHUB_USERNAME,
      totalContributions: calendar.totalContributions,
      publicRepos: user.repositories?.totalCount ?? FALLBACK_GITHUB_DATA.publicRepos,
      currentStreak: computeCurrentStreak(weeks),
      languages: FALLBACK_GITHUB_DATA.languages,
      weeks,
      source: "live",
    };
  } catch {
    return FALLBACK_GITHUB_DATA;
  }
}
