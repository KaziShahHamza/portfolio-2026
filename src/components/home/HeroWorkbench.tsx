"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { PROFILE, type SocialLink } from "@/data/profile";
import { TechPill } from "@/components/projects/TechPill";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg className="h-3.5 w-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-3.5 w-3.5 shrink-0 fill-current text-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case "x":
      return (
        <svg className="h-3.5 w-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "devto":
      return (
        <svg className="h-3.5 w-3.5 shrink-0 fill-current text-[var(--syntax-green)]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.84-.23.19-.16.29-.44.29-.86v-2.18c0-.42-.1-.7-.29-.86ZM22 4H2C.9 4 0 4.9 0 6v12c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2ZM8.84 13.78c0 1.24-.81 1.96-2.14 1.96H4.65V8.26H6.7c1.33 0 2.14.72 2.14 1.96v3.56Zm4.94-4.01h-2.13v1.53h1.68v1.45h-1.68v1.53h2.13v1.46h-3.56V8.26h3.56v1.51Zm5.05 5.97h-1.56l-1.45-7.48h1.51l.72 4.35.73-4.35h1.51l-1.46 7.48Z" />
        </svg>
      );
    case "email":
      return <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--syntax-red)]" aria-hidden="true" />;
  }
}

export function HeroWorkbench() {
  const prefersReduced = useReducedMotion();
  const [activeStackTab, setActiveStackTab] = useState<string>("All");

  const visibleStackGroups =
    activeStackTab === "All"
      ? PROFILE.categorizedStack
      : PROFILE.categorizedStack.filter((g) => g.category === activeStackTab);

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

          {/* Role & Recruiter-Friendly Bio */}
          <p className="mt-3 text-base sm:text-xl font-semibold text-[var(--text-primary)]">
            Software Engineer &amp; Full-Stack Web Developer
          </p>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Hi, I&apos;m Hamza — a Computer Science &amp; Engineering graduate who
            turns ideas into clean, reliable websites and web apps that real
            people enjoy using. From healthcare dashboards and e-commerce
            storefronts to AI-powered tools, I handle both design and
            engineering end to end, and I&apos;m excited to join a team where I
            can ship impactful products and keep growing.
          </p>

          {/* Primary CTAs + Download CV on the same row */}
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
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-[7px] border border-[var(--accent-primary)] bg-[var(--accent-primary)]/14 px-4 sm:px-5 font-mono text-xs sm:text-[13px] font-bold text-[var(--syntax-blue)] hover:bg-[var(--accent-primary)]/24 transition-colors"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Pills (with Icons + Names) + Gmail */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noopener noreferrer"}
                className="inline-flex h-8.5 items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3 font-mono text-[11.5px] text-[var(--text-primary)] hover:border-[var(--syntax-blue)] hover:text-[var(--syntax-blue)] transition-colors"
              >
                <SocialIcon id={social.id} />
                <span>
                  {social.id === "email"
                    ? PROFILE.email
                    : social.id === "x"
                      ? "X (Twitter)"
                      : social.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right: Desktop Portrait Image Box */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)]">
            <Image
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              priority
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Bottom Easy-on-the-Eyes Category-Tabbed Tech Stack */}
      <div className="mt-7 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
          <span className="font-mono text-[11px] font-bold text-[var(--text-muted)]">
            {"// TECH_STACK"}
          </span>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {["All", ...PROFILE.categorizedStack.map((g) => g.category)].map(
              (tab) => {
                const active = activeStackTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveStackTab(tab)}
                    className={`rounded-[5px] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent-primary)] font-bold text-white"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Clean, airy category rows */}
        <div className="space-y-3.5">
          {visibleStackGroups.map((group) => (
            <div
              key={group.category}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
            >
              <span
                className={`w-36 shrink-0 font-mono text-[11px] font-bold uppercase tracking-wide ${group.color}`}
              >
                {group.category}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <TechPill key={tech} name={tech} size="sm" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
