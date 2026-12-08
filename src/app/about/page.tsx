import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { TechPill } from "@/components/projects/TechPill";

export const metadata: Metadata = {
  title: "About.tsx — Kazi Shah Hamza",
  description:
    "Bio, CSE education, layered tech stack, and engineering approach of Kazi Shah Hamza.",
};

const LAYER_ACCENTS = [
  "text-[var(--syntax-blue)]",
  "text-[var(--syntax-cyan)]",
  "text-[var(--syntax-green)]",
  "text-[var(--syntax-purple)]",
] as const;

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1140px] flex-col gap-8 px-4 py-6 sm:px-7 sm:py-8">
      {/* Page Heading */}
      <header>
        <p className="font-mono text-xs font-bold text-[var(--syntax-blue)]">
          {"// src/pages/About.tsx"}
        </p>
        <h1 className="mt-1 bg-gradient-to-r from-[#61AFEF] via-[#56B6C2] to-[#98C379] bg-clip-text text-3xl sm:text-4xl font-extrabold text-transparent">
          About Me
        </h1>
      </header>

      {/* Bio Hero Card */}
      <section className="relative overflow-hidden rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-editor)] p-6 sm:p-8 shadow-sm">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#61AFEF] via-[#56B6C2] to-[#98C379]"
          aria-hidden="true"
        />

        <div className="flex flex-col md:flex-row items-start gap-6 sm:gap-8">
          {/* Portrait */}
          <div className="relative h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] shadow-md">
            <Image
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              fill
              sizes="160px"
              className="object-cover object-top"
            />
          </div>

          {/* Bio Content */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--syntax-green)]/40 bg-[var(--syntax-green)]/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--syntax-green)]">
                <span className="h-2 w-2 rounded-full bg-[var(--syntax-green)]" />
                Open to Full-Stack &amp; Software Roles
              </span>
              <span className="inline-flex items-center rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                {PROFILE.location} {PROFILE.flag} · {PROFILE.utcOffset}
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {PROFILE.name}
              </h2>
              <p className="mt-0.5 font-mono text-xs sm:text-sm text-[var(--syntax-blue)]">
                B.Sc. CSE Graduate · Full-Stack Software Engineer
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
              I build clean, practical web applications and AI-powered tools
              that solve everyday problems—from personal healthcare dashboards
              and e-commerce platforms to geospatial machine learning apps. I
              care deeply about thoughtful UI/UX, reliable backend architecture,
              and shipping software that feels fast and effortless to use.
            </p>

            {/* Quick Highlights */}
            <div className="grid grid-cols-3 gap-2.5 pt-1 max-w-lg">
              <div className="rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3 py-2">
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  DEGREE
                </div>
                <div className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  B.Sc. CSE
                </div>
              </div>
              <div className="rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3 py-2">
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  FOCUS
                </div>
                <div className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-[var(--syntax-blue)]">
                  Full-Stack &amp; AI
                </div>
              </div>
              <div className="rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3 py-2">
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  SHIPPED
                </div>
                <div className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-[var(--syntax-green)]">
                  5+ Flagships
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-[7px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-5 font-mono text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all"
              >
                Download CV ↓
              </a>
              <Link
                href="/projects"
                className="inline-flex h-10 items-center rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-4 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                View Projects →
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-4 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                Contact Me ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Layered Tech Stack */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-[22px] font-bold text-[var(--text-primary)]">
          Layered Tech Stack
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROFILE.skillLayers.map((layer, idx) => (
            <div
              key={layer.layer}
              className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5"
            >
              <p
                className={`font-mono text-[11px] font-bold uppercase ${LAYER_ACCENTS[idx % LAYER_ACCENTS.length]}`}
              >
                {layer.layer}
              </p>
              <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                {layer.title}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {layer.items.map((skill) => (
                  <TechPill key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Engineering Approach */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6 space-y-2.5">
          <p className="font-mono text-[11px] font-bold text-[var(--syntax-yellow)]">
            {"// EDUCATION_&_THESIS"}
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {PROFILE.education.degree}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Focus:</strong>{" "}
            {PROFILE.education.focus}
          </p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Thesis:</strong>{" "}
            {PROFILE.education.thesis}
          </p>
        </div>

        <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6 space-y-2.5">
          <p className="font-mono text-[11px] font-bold text-[var(--syntax-green)]">
            {"// ENGINEERING_APPROACH"}
          </p>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            How I Build Software
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
            <li>• Design Figma-first for both Desktop (1440px) and Mobile (390px).</li>
            <li>• Prefer strict TypeScript, clear data contracts, and zero-fluff UIs.</li>
            <li>• Pair practical web engineering with C++ DSA &amp; applied ML tooling.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
