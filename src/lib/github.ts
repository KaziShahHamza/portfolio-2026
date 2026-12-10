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
  allTimeContributions: number;
  publicRepos: number;
  currentStreak: number;
  longestStreak: number;
  totalStars: number;
  totalCommitsLastYear: number;
  totalPRs: number;
  totalIssues: number;
  contributedToLastYear: number;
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
  totalContributions: 968,
  allTimeContributions: 1443,
  publicRepos: 52,
  currentStreak: 39,
  longestStreak: 39,
  totalStars: 6,
  totalCommitsLastYear: 787,
  totalPRs: 113,
  totalIssues: 11,
  contributedToLastYear: 2,
  languages: [
    { name: "TypeScript", percentage: 47, color: LANGUAGE_COLORS.TypeScript },
    { name: "JavaScript", percentage: 34, color: LANGUAGE_COLORS.JavaScript },
    {
      name: "Jupyter Notebook",
      percentage: 9,
      color: LANGUAGE_COLORS["Jupyter Notebook"],
    },
    { name: "CSS", percentage: 5, color: LANGUAGE_COLORS.CSS },
    { name: "C++", percentage: 3, color: LANGUAGE_COLORS["C++"] },
    { name: "Java", percentage: 2, color: LANGUAGE_COLORS.Java },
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

function computeLongestStreak(weeks: ContributionDay[][]): number {
  const flat = weeks.flat();
  let longest = 0;
  let current = 0;
  for (const day of flat) {
    if (day.count > 0) {
      current++;
      if (current > longest) longest = current;
    } else {
      current = 0;
    }
  }
  return longest;
}

interface YearContribution {
  contributionCalendar?: {
    totalContributions: number;
  };
}

interface GraphQLResponse {
  data?: {
    user?: {
      repositories?: {
        totalCount: number;
        nodes?: {
          stargazerCount: number;
        }[];
      };
      pullRequests?: {
        totalCount: number;
      };
      issues?: {
        totalCount: number;
      };
      repositoriesContributedTo?: {
        totalCount: number;
      };
      contributionsCollection?: {
        totalCommitContributions?: number;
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
      [yearAlias: string]: unknown;
    };
  };
}

export async function getGitHubTelemetry(): Promise<GitHubTelemetryData> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return FALLBACK_GITHUB_DATA;
  }

  const currentYear = new Date().getUTCFullYear();
  const years = Array.from(
    { length: Math.max(1, currentYear - 2022 + 1) },
    (_, i) => 2022 + i
  );
  const yearAliases = years
    .map(
      (y) =>
        `y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") { contributionCalendar { totalContributions } }`
    )
    .join("\n        ");

  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(privacy: PUBLIC, first: 100, ownerAffiliations: OWNER) {
          totalCount
          nodes {
            stargazerCount
          }
        }
        pullRequests {
          totalCount
        }
        issues {
          totalCount
        }
        repositoriesContributedTo(contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
          totalCount
        }
        contributionsCollection {
          totalCommitContributions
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
        ${yearAliases}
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

    const totalStars =
      user.repositories?.nodes?.reduce((sum, r) => sum + (r.stargazerCount || 0), 0) ??
      FALLBACK_GITHUB_DATA.totalStars;

    const allTimeSum = years.reduce((sum, y) => {
      const entry = user[`y${y}`] as YearContribution | undefined;
      return sum + (entry?.contributionCalendar?.totalContributions ?? 0);
    }, 0);

    return {
      username: GITHUB_USERNAME,
      totalContributions: calendar.totalContributions,
      allTimeContributions: Math.max(allTimeSum, calendar.totalContributions),
      publicRepos: user.repositories?.totalCount ?? FALLBACK_GITHUB_DATA.publicRepos,
      currentStreak: computeCurrentStreak(weeks),
      longestStreak: computeLongestStreak(weeks),
      totalStars,
      totalCommitsLastYear:
        user.contributionsCollection?.totalCommitContributions ??
        FALLBACK_GITHUB_DATA.totalCommitsLastYear,
      totalPRs: user.pullRequests?.totalCount ?? FALLBACK_GITHUB_DATA.totalPRs,
      totalIssues: user.issues?.totalCount ?? FALLBACK_GITHUB_DATA.totalIssues,
      contributedToLastYear:
        user.repositoriesContributedTo?.totalCount ??
        FALLBACK_GITHUB_DATA.contributedToLastYear,
      languages: FALLBACK_GITHUB_DATA.languages,
      weeks,
      source: "live",
    };
  } catch {
    return FALLBACK_GITHUB_DATA;
  }
}

/**
 * Fetches total commit counts for each repository slug in parallel using GitHub's
 * lightweight `per_page=1` + `Link` header trick (1 small request per repo, cached 1h).
 */
export async function getProjectCommitCounts(
  repoSlugs: string[]
): Promise<Record<string, number>> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "KaziShahHamza-Portfolio",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const entries = await Promise.all(
    repoSlugs.map(async (slug): Promise<[string, number] | null> => {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}/commits?per_page=1`,
          {
            headers,
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(2500),
          }
        );

        if (!res.ok) return null;

        const linkHeader = res.headers.get("link");
        if (linkHeader) {
          const match = linkHeader.match(/[?&]page=(\d+)>;\s*rel="last"/);
          if (match?.[1]) {
            return [slug, Number.parseInt(match[1], 10)];
          }
        }

        const data = (await res.json()) as unknown[];
        if (Array.isArray(data) && data.length > 0) {
          return [slug, data.length];
        }
        return null;
      } catch {
        return null;
      }
    })
  );

  const result: Record<string, number> = {};
  for (const entry of entries) {
    if (entry) {
      result[entry[0]] = entry[1];
    }
  }
  return result;
}
