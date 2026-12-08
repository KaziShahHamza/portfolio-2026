"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { VSCodePetsPanel } from "./VSCodePets";

interface FileExplorerProps {
  onNavigate?: () => void;
}

const PAGE_FILES = [
  { href: "/", name: "Home.tsx" },
  { href: "/projects", name: "Projects.tsx" },
  { href: "/about", name: "About.tsx" },
  { href: "/contact", name: "Contact.tsx" },
] as const;

export function FileExplorer({ onNavigate }: FileExplorerProps) {
  const pathname = usePathname();
  const [openFolders, setOpenFolders] = useState({
    workspace: true,
    src: true,
    pages: true,
    projects: true,
    config: true,
    public: true,
    socials: true,
    pets: true,
  });

  const toggle = (key: keyof typeof openFolders) =>
    setOpenFolders((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="flex h-full w-60 shrink-0 flex-col justify-between overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] select-none">
      <div>
        {/* Explorer Header */}
        <div className="px-4 py-2.5 text-[11px] font-bold tracking-wider text-[var(--text-muted)]">
          EXPLORER
        </div>

        {/* Workspace Root */}
        <button
          type="button"
          onClick={() => toggle("workspace")}
          className="flex w-full items-center gap-1 bg-[var(--bg-section-header)] px-3 py-1.5 text-[11.5px] font-bold text-[var(--text-primary)] cursor-pointer"
        >
          {openFolders.workspace ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
          <span>PORTFOLIO-2026</span>
        </button>

        {openFolders.workspace && (
          <div className="py-1.5 font-mono text-[12px]">
            {/* src/ */}
            <button
              type="button"
              onClick={() => toggle("src")}
              className="flex w-full items-center gap-1.5 px-4 py-1 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
            >
              {openFolders.src ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>src/</span>
            </button>

            {openFolders.src && (
              <div>
                {/* pages/ */}
                <button
                  type="button"
                  onClick={() => toggle("pages")}
                  className="flex w-full items-center gap-1.5 pl-7 pr-3 py-1 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                >
                  {openFolders.pages ? (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>pages/</span>
                </button>

                {openFolders.pages &&
                  PAGE_FILES.map((file) => {
                    const active = pathname === file.href;
                    return (
                      <Link
                        key={file.href}
                        href={file.href}
                        onClick={onNavigate}
                        className={`relative flex items-center gap-2 pl-11 pr-3 py-1 transition-colors ${
                          active
                            ? "bg-[var(--bg-surface-active)] text-[var(--text-primary)] font-semibold"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {active && (
                          <span
                            className="absolute inset-y-0 left-0 w-[2.5px] bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[11px] font-bold text-[var(--syntax-blue)]">
                          TS
                        </span>
                        <span className="truncate">{file.name}</span>
                      </Link>
                    );
                  })}

                {/* projects/ */}
                <button
                  type="button"
                  onClick={() => toggle("projects")}
                  className="mt-1 flex w-full items-center gap-1.5 pl-7 pr-3 py-1 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                >
                  {openFolders.projects ? (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>projects/</span>
                </button>

                {openFolders.projects &&
                  PROJECTS.map((project) => {
                    const href = `/projects/${project.slug}`;
                    const active = pathname === href;
                    return (
                      <Link
                        key={project.slug}
                        href={href}
                        onClick={onNavigate}
                        className={`relative flex items-center gap-2 pl-11 pr-3 py-1 text-[11.5px] transition-colors ${
                          active
                            ? "bg-[var(--bg-surface-active)] text-[var(--text-primary)] font-semibold"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {active && (
                          <span
                            className="absolute inset-y-0 left-0 w-[2.5px] bg-[var(--syntax-cyan)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[11px] font-bold text-[var(--syntax-cyan)]">
                          TS
                        </span>
                        <span className="truncate">{project.fileName}</span>
                      </Link>
                    );
                  })}
              </div>
            )}

            {/* config/ */}
            <button
              type="button"
              onClick={() => toggle("config")}
              className="mt-1 flex w-full items-center gap-1.5 px-4 py-1 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
            >
              {openFolders.config ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>config/</span>
            </button>

            {openFolders.config && (
              <div>
                <Link
                  href="/#telemetry"
                  onClick={onNavigate}
                  className="flex items-center gap-2 pl-8 pr-3 py-1 text-[11.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                >
                  <span className="font-bold text-[var(--syntax-yellow)]">
                    {"{}"}
                  </span>
                  <span className="truncate">feature-flags.json</span>
                </Link>
                <Link
                  href="/#learning"
                  onClick={onNavigate}
                  className="flex items-center gap-2 pl-8 pr-3 py-1 text-[11.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                >
                  <span className="font-bold text-[var(--syntax-green)]">
                    {"{}"}
                  </span>
                  <span className="truncate">learning.json</span>
                </Link>
              </div>
            )}

            {/* public/ */}
            <button
              type="button"
              onClick={() => toggle("public")}
              className="mt-1 flex w-full items-center gap-1.5 px-4 py-1 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
            >
              {openFolders.public ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>public/</span>
            </button>

            {openFolders.public && (
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="flex items-center gap-2 pl-8 pr-3 py-1 text-[11px] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
              >
                <span className="font-bold text-[var(--syntax-red)]">PDF</span>
                <span className="truncate">Kazi_Hamza_CV.pdf</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Bottom: Socials & Telemetry */}
      <div className="border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => toggle("socials")}
          className="flex w-full items-center gap-1 bg-[var(--bg-section-header)] px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] cursor-pointer"
        >
          {openFolders.socials ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
          <span>SOCIALS &amp; TELEMETRY</span>
        </button>

        {openFolders.socials && (
          <div className="flex flex-col py-2 font-mono text-[11.5px]">
            {PROFILE.socials
              .filter((s) => s.id !== "email")
              .map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-1 transition-colors hover:bg-[var(--bg-surface-hover)] ${
                    social.id === "github"
                      ? "text-[var(--syntax-blue)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  ↗ {social.label}
                  {social.id === "github" ? ` (${social.handle})` : ""}
                </a>
              ))}
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1 text-[var(--syntax-green)] hover:bg-[var(--bg-surface-hover)]"
            >
              ↓ Download CV
            </a>
          </div>
        )}

        {/* VS Code Pets Panel */}
        <div className="border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => toggle("pets")}
            className="flex w-full items-center gap-1 bg-[var(--bg-section-header)] px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] cursor-pointer"
          >
            {openFolders.pets ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
            <span>VS CODE PETS</span>
          </button>
          {openFolders.pets && <VSCodePetsPanel />}
        </div>
      </div>
    </div>
  );
}
