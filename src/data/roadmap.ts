export interface RoadmapItem {
  id: string;
  title: string;
  version: string;
  status: "Planned" | "In Progress" | "Researching";
  summary: string;
  stack: string[];
}

export const ROADMAP: RoadmapItem[] = [
  {
    id: "devto-writing-sync",
    title: "/writing — Dev.to Article Sync",
    version: "v2.0",
    status: "Planned",
    summary:
      "Auto-sync technical articles from @kazishah_hamza on DEV.to into a Markdown preview tab inside the portfolio IDE.",
    stack: ["Next.js ISR", "DEV.to API", "MDX"],
  },
  {
    id: "ai-agent-workbench",
    title: "Multi-Agent Developer Workflow Tool",
    version: "v2.1",
    status: "In Progress",
    summary:
      "Exploring structured tool-calling and autonomous code-review agents built with TypeScript and the Gemini API.",
    stack: ["TypeScript", "Google Gemini", "Docker"],
  },
  {
    id: "leetcode-milestone-unlock",
    title: "Live LeetCode Telemetry Panel",
    version: "v2.2",
    status: "In Progress",
    summary:
      "Feature-flagged telemetry card ready to flip on automatically via NEXT_PUBLIC_SHOW_LEETCODE once 100+ problems are logged.",
    stack: ["GraphQL", "Next.js", "Feature Flags"],
  },
];
