import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import aiTipsData from "@/data/ai-tips.json";
import { FEATURE_FLAGS } from "@/lib/feature-flags";
import { getWeeklyAINews } from "@/lib/ai-news";
import { getGitHubTelemetry, getProjectCommitCounts } from "@/lib/github";
import { HeroWorkbench } from "@/components/home/HeroWorkbench";
import { GitHubTelemetry } from "@/components/home/GitHubTelemetry";
import { GitHubStatsCard } from "@/components/home/GitHubStatsCard";
import { TechTipsCard } from "@/components/home/TechTipsCard";
import { AINewsCard } from "@/components/home/AINewsCard";
import { AIQuizCard } from "@/components/home/AIQuizCard";
import { LeetCodeStatsCard } from "@/components/home/LeetCodeStatsCard";
import { SplitProjectFigma } from "@/components/home/SplitProjectFigma";
import { EducationSection } from "@/components/home/EducationSection";
import { LearningRadar } from "@/components/home/LearningRadar";
import { TerminalQuiz } from "@/components/home/TerminalQuiz";
import { BuildingNextTeaser } from "@/components/home/BuildingNextTeaser";

export default async function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [githubData, aiNews, commitCounts] = await Promise.all([
    getGitHubTelemetry(),
    getWeeklyAINews(),
    getProjectCommitCounts(featuredProjects.map((p) => p.slug)),
  ]);
  const now = new Date();
  const utcDay = Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) /
      86_400_000
  );
  const todaysTipIndex = utcDay % aiTipsData.length;

  return (
    <main className="mx-auto flex w-full max-w-[1140px] flex-col gap-10 sm:gap-12 px-4 py-5 sm:px-7 sm:py-8">
      {/* Hero Workbench */}
      <HeroWorkbench />

      {/* 01 // Custom Telemetry Panel */}
      <section id="telemetry" className="scroll-mt-6 space-y-4">
        <div>
          <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-blue)]">
            01 // CUSTOM TELEMETRY PANEL
          </p>
          <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
            {FEATURE_FLAGS.showLeetCode
              ? "GitHub & LeetCode Telemetry"
              : "GitHub Activity & Developer Stats"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <GitHubTelemetry data={githubData} />
          </div>
          <div className="lg:col-span-4">
            {FEATURE_FLAGS.showLeetCode ? (
              <LeetCodeStatsCard />
            ) : (
              <GitHubStatsCard data={githubData} />
            )}
          </div>
        </div>
      </section>

      {/* 02 // Daily AI Tip & Monthly AI News (Compact Strip) */}
      <section id="tech-brief" className="scroll-mt-6 space-y-2.5">
        <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-cyan)]">
          02 // DAILY AI BRIEF · TODAY&apos;S AI TIP &amp; LAST 30 DAYS AI NEWS
        </p>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <TechTipsCard initialIndex={todaysTipIndex} />
          <AINewsCard feed={aiNews} />
        </div>
      </section>

      {/* 03 // Integrated Terminal Arcade & 100s AI Quiz */}
      <section id="terminal" className="scroll-mt-6 space-y-4">
        <div>
          <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-purple)]">
            03 // INTEGRATED TERMINAL · PLAY &amp; EXPLORE
          </p>
          <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
            Play Mini Games &amp; 90s AI Quiz
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TerminalQuiz />
          </div>
          <div className="lg:col-span-4">
            <AIQuizCard />
          </div>
        </div>
      </section>

      {/* 04 // Split-Editor Project Inspectors (Featured 3) */}
      <section id="projects" className="scroll-mt-6 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-yellow)]">
              04 // SPLIT-EDITOR PROJECT INSPECTORS (CURATED {featuredProjects.length})
            </p>
            <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-mono text-xs font-semibold text-[var(--syntax-blue)] hover:underline"
          >
            View All {PROJECTS.length} Projects →
          </Link>
        </div>

        <div className="space-y-5">
          {featuredProjects.map((project) => (
            <SplitProjectFigma
              key={project.slug}
              project={project}
              commitCount={commitCounts[project.slug]}
            />
          ))}
        </div>
      </section>

      {/* 04 // Education */}
      <EducationSection />

      {/* 05 // config/learning.json */}
      <LearningRadar />

      {/* Building Next + Contact CTA + Workspace Footer */}
      <BuildingNextTeaser />
    </main>
  );
}
