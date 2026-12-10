import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact.tsx — Kazi Shah Hamza",
  description:
    "Get in touch with Kazi Shah Hamza for full-stack software engineering roles or projects.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1140px] flex-col gap-8 px-4 py-6 sm:px-7 sm:py-8">
      {/* Header */}
      <header className="space-y-2">
        <p className="font-mono text-xs font-bold text-[var(--syntax-blue)]">
          {"// src/pages/Contact.tsx"}
        </p>
        <h1 className="bg-gradient-to-r from-[#61AFEF] via-[#56B6C2] to-[#98C379] bg-clip-text text-3xl sm:text-4xl font-extrabold text-transparent">
          Get in Touch
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          {PROFILE.availability.status}. {PROFILE.availability.responseTime}.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: Socials & Location */}
        <aside className="ide-card lg:col-span-5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6 space-y-5">
          <div>
            <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-blue)]">
              SOCIALS &amp; LOCATION
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-[6px] border border-[var(--syntax-green)]/45 bg-[var(--syntax-green)]/12 px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--syntax-green)]">
              <span className="h-2 w-2 rounded-full bg-[var(--syntax-green)]" />
              Available for Full-Stack &amp; AI Roles
            </div>
          </div>

          <div className="flex flex-col gap-2.5 font-mono text-xs sm:text-[12.5px]">
            {PROFILE.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-2.5 text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-[1px] hover:border-[var(--syntax-blue)]/75 hover:bg-[var(--bg-surface-hover)]/60 hover:text-[var(--syntax-blue)] active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                  <span>{social.label}</span>
                </span>
                <span className="text-[11px] text-[var(--text-muted)] truncate ml-2">
                  {social.handle}
                </span>
              </a>
            ))}
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--syntax-green)]">
            {PROFILE.location} {PROFILE.flag} · {PROFILE.utcOffset}
          </div>
        </aside>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
