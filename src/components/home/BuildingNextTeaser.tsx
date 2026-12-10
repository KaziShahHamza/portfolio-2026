import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { ROADMAP } from "@/data/roadmap";

export function BuildingNextTeaser() {
  const featuredNext = ROADMAP[1] ?? ROADMAP[0];

  return (
    <div className="space-y-6">
      {/* Building Next Banner */}
      <section className="ide-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-7">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-bold text-[var(--syntax-yellow)]">
            BUILDING NEXT · ROADMAP ({featuredNext.version})
          </p>
          <h2 className="text-lg sm:text-[22px] font-bold text-[var(--text-primary)]">
            {featuredNext.title}
          </h2>
          <p className="max-w-2xl text-xs sm:text-sm text-[var(--text-secondary)]">
            {featuredNext.summary}
          </p>
        </div>
        <Link
          href="/projects#roadmap"
          className="group inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[7px] border border-[var(--accent-primary)] bg-[var(--bg-backdrop)] px-5 text-xs sm:text-[13.5px] font-semibold text-[var(--syntax-blue)] transition-all duration-150 hover:bg-[var(--accent-primary)]/14 active:scale-[0.98]"
        >
          <span>Explore Roadmap</span>
          <span
            className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      </section>

      {/* Contact CTA */}
      <section className="ide-card relative overflow-hidden rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-editor)] px-6 py-10 sm:py-12 text-center">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[var(--accent-primary)]/60 via-[var(--border-strong)] to-[var(--syntax-cyan)]/60"
          aria-hidden="true"
        />
        <p className="font-mono text-xs text-[var(--syntax-blue)]">
          {`// ready to collaborate?`}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          Have a role or project in mind?
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-xs sm:text-sm text-[var(--text-secondary)]">
          {PROFILE.availability.status} · {PROFILE.availability.responseTime}.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-6 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:brightness-110 hover:shadow active:scale-[0.98]"
          >
            <span>Get in Touch</span>
            <span
              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]/60 active:scale-[0.98]"
          >
            {PROFILE.email}
          </a>
        </div>
      </section>

      {/* Workspace Footer */}
      <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 pb-2 font-mono text-[11px] text-[var(--text-muted)]">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js,
          TypeScript &amp; Tailwind CSS
        </span>
        <span>
          {PROFILE.location} {PROFILE.flag} ({PROFILE.utcOffset})
        </span>
      </footer>
    </div>
  );
}
