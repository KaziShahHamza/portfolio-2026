import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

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

      {/* Bio Card */}
      <section className="flex flex-col sm:flex-row items-start gap-6 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-7">
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)]">
          <Image
            src={PROFILE.avatarPath}
            alt={PROFILE.name}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {PROFILE.name} — CSE Graduate &amp; Full-Stack Developer
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.bio} Based in {PROFILE.location} {PROFILE.flag} (
            {PROFILE.utcOffset}). I care deeply about clean system design,
            deterministic APIs, Figma-first UI execution, and shipping tools
            that solve concrete problems.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-[6px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-4 font-mono text-xs font-bold text-white hover:brightness-110 transition-all"
            >
              Download CV ↓
            </a>
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-4 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              Contact Me ↗
            </Link>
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
                  <span
                    key={skill}
                    className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {skill}
                  </span>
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
