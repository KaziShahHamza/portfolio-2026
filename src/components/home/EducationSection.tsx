import Link from "next/link";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ViewCVButton } from "@/components/ide/CVPreviewModal";

interface EducationSectionProps {
  /** Render the numbered homepage section heading (`04 // EDUCATION`). */
  showSectionNumber?: boolean;
}

export function EducationSection({
  showSectionNumber = true,
}: EducationSectionProps) {
  const { education } = PROFILE;

  return (
    <section id="education" className="scroll-mt-6 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-purple)]">
            {showSectionNumber ? "04 // EDUCATION" : "// EDUCATION_&_THESIS"}
          </p>
          <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
            Education
          </h2>
        </div>

        <ViewCVButton className="group/cv inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--syntax-blue)] hover:underline cursor-pointer">
          <span>View Full CV</span>
          <span
            className="inline-block transition-transform duration-150 group-hover/cv:translate-x-0.5"
            aria-hidden="true"
          >
            →
          </span>
        </ViewCVButton>
      </div>

      <div className="ide-card group relative overflow-hidden rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-editor)] p-5 sm:p-7 shadow-sm">
        {/* Subtle top accent line */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#C678DD] via-[#61AFEF] to-[#56B6C2]"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Degree & Institution */}
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--syntax-purple)] transition-colors duration-150 group-hover:border-[var(--syntax-purple)]/60 group-hover:bg-[var(--syntax-purple)]/10">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm sm:text-[15px] font-semibold text-[var(--syntax-blue)]">
                {education.institution}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  {education.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  {education.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right: CGPA Highlight Pill */}
          <div className="flex shrink-0 items-center gap-2.5 self-start rounded-[9px] border border-[var(--syntax-green)]/35 bg-[var(--syntax-green)]/10 px-4 py-2.5">
            <Award
              className="h-4.5 w-4.5 shrink-0 text-[var(--syntax-green)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                CGPA
              </div>
              <div className="font-mono text-sm sm:text-base font-extrabold text-[var(--syntax-green)]">
                {education.cgpa}
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid: Focus & Final Thesis */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-5 md:grid-cols-2">
          <div className="ide-subcard rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3.5 sm:p-4">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--syntax-cyan)]">
              Academic Focus
            </p>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {education.focus}
            </p>
          </div>

          <div className="ide-subcard rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--syntax-yellow)]">
                Final Thesis
              </p>
              <Link
                href={`/projects/${education.thesisSlug}`}
                className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--syntax-blue)] hover:underline"
              >
                <span>View Case Study</span>
                <span
                  className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {education.thesis}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
