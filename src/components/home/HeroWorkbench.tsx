"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const STACK_BADGES = [
  { icon: "▲", name: "Next.js", color: "text-[var(--text-primary)]" },
  { icon: "TS", name: "TypeScript", color: "text-[var(--syntax-blue)]" },
  { icon: "⚛", name: "React", color: "text-[var(--syntax-cyan)]" },
  { icon: "≈", name: "Tailwind", color: "text-[var(--syntax-blue)]" },
  { icon: "⬡", name: "Node.js", color: "text-[var(--syntax-green)]" },
  { icon: "◉", name: "PostgreSQL", color: "text-[var(--syntax-blue)]" },
  { icon: "🍃", name: "MongoDB", color: "text-[var(--syntax-green)]" },
  { icon: "C++", name: "C++", color: "text-[var(--syntax-red)]" },
  { icon: "🐍", name: "Python", color: "text-[var(--syntax-yellow)]" },
  { icon: "☕", name: "Java", color: "text-[var(--syntax-red)]" },
] as const;

export function HeroWorkbench() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-editor)] p-5 sm:p-7 lg:p-8 shadow-sm"
    >
      {/* Subtle top-left accent border glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)]/70 via-[var(--border-strong)] to-[var(--syntax-cyan)]/60"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Intro & CTAs */}
        <div className="lg:col-span-8 flex flex-col">
          {/* Mobile Compact Header Row (Portrait + Badges) */}
          <div className="flex items-center gap-3.5 lg:hidden mb-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-backdrop)]">
              <Image
                src={PROFILE.avatarPath}
                alt={PROFILE.name}
                fill
                sizes="80px"
                priority
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-[5px] border border-[var(--syntax-green)]/40 bg-[var(--syntax-green)]/12 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[var(--syntax-green)]">
                <span className="h-2 w-2 rounded-full bg-[var(--syntax-green)]" />
                Available · {PROFILE.locationShort} {PROFILE.flag}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {PROFILE.utcOffset} · B.Sc. CSE
              </span>
            </div>
          </div>

          {/* Desktop Status & Location Badges */}
          <div className="hidden lg:flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--syntax-green)]/45 bg-[var(--syntax-green)]/14 px-3 py-1.5 font-mono text-[11.5px] font-semibold text-[var(--syntax-green)]">
              <span className="h-2 w-2 rounded-full bg-[var(--syntax-green)]" />
              Available for Full-Stack &amp; AI
            </span>
            <span className="inline-flex items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3 py-1.5 font-mono text-[11.5px] text-[var(--text-primary)]">
              {PROFILE.location} {PROFILE.flag} · {PROFILE.utcOffset}
            </span>
          </div>

          {/* Syntax Comment */}
          <p className="font-mono text-xs sm:text-[13.5px] text-[var(--text-muted)]">
            {`// export default function Developer() {`}
          </p>

          {/* Animated Gradient Name */}
          <h1 className="mt-2 bg-gradient-to-r from-[#61AFEF] via-[#56B6C2] to-[#98C379] bg-clip-text text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-transparent leading-[1.1]">
            {PROFILE.name}
          </h1>

          {/* Role & Bio */}
          <p className="mt-3 text-base sm:text-xl font-semibold text-[var(--text-primary)]">
            CSE Graduate &amp; Full-Stack Developer (AI/ML &amp; C++ DSA)
          </p>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Architecting modular full-stack web applications, deterministic
            backend APIs, and applied AI/ML tooling backed by strong C++
            algorithmic fundamentals.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex h-10 sm:h-11 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-5 sm:px-6 text-xs sm:text-[13.5px] font-bold text-white shadow-sm hover:brightness-110 transition-all"
            >
              Explore Projects →
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 sm:h-11 items-center justify-center rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-5 sm:px-6 text-xs sm:text-[13.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              Contact Me ↗
            </Link>
          </div>

          {/* Social Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PROFILE.socials
              .filter((s) => s.id !== "email")
              .map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8.5 items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3 font-mono text-[11.5px] text-[var(--text-primary)] hover:border-[var(--syntax-blue)] hover:text-[var(--syntax-blue)] transition-colors"
                >
                  {social.id === "github"
                    ? social.handle
                    : social.id === "x"
                      ? "𝕏"
                      : social.label}
                </a>
              ))}
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8.5 items-center rounded-[6px] border border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 px-3.5 font-mono text-[11.5px] font-bold text-[var(--syntax-blue)] hover:bg-[var(--accent-primary)]/25 transition-colors"
            >
              Download CV ↓
            </a>
          </div>
        </div>

        {/* Right: Desktop IMG portrait.png (1:1) Preview Tab */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)]">
            <div className="flex h-[30px] items-center gap-2 border-b border-[var(--border-strong)] bg-[var(--bg-section-header)] px-3 font-mono text-[11px]">
              <span className="font-bold text-[var(--syntax-yellow)]">IMG</span>
              <span className="text-[var(--text-primary)]">
                portrait.png (1:1)
              </span>
            </div>
            <div className="p-3.5">
              <div className="relative aspect-[6/5] w-full overflow-hidden rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
                <Image
                  src={PROFILE.avatarPath}
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  priority
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10.5px]">
                <span className="text-[var(--text-secondary)]">
                  {PROFILE.name} · B.Sc. CSE
                </span>
                <span className="font-semibold text-[var(--syntax-green)]">
                  C++ / TS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom STACK: Bar */}
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-4 py-2.5">
        <span className="font-mono text-[11px] font-bold text-[var(--text-muted)]">
          STACK:
        </span>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {STACK_BADGES.map((item) => (
            <span
              key={item.name}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <span className={`font-mono text-[11px] ${item.color}`}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
