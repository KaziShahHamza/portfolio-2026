"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Files, GitBranch, Search, Terminal, User } from "lucide-react";
import { PROJECTS } from "@/data/projects";

interface ActivityBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenCommandPalette: () => void;
}

export function ActivityBar({
  sidebarOpen,
  onToggleSidebar,
  onOpenCommandPalette,
}: ActivityBarProps) {
  const pathname = usePathname();
  const isProjects = pathname.startsWith("/projects");
  const isAbout = pathname === "/about";

  return (
    <aside
      aria-label="Activity bar"
      className="ide-glass hidden md:flex w-12 shrink-0 flex-col items-center justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] py-2 select-none"
    >
      <div className="flex w-full flex-col items-center gap-1">
        {/* Explorer Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          title="Explorer (Toggle Sidebar)"
          aria-label="Toggle File Explorer"
          className={`group relative flex h-11 w-full items-center justify-center transition-colors duration-150 hover:bg-[var(--bg-surface-hover)]/50 cursor-pointer ${
            sidebarOpen
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          {sidebarOpen && (
            <span
              className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
          )}
          <Files className="h-5 w-5 transition-transform duration-150 group-hover:scale-105" strokeWidth={1.7} />
        </button>

        {/* Search / Command Palette */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          title="Search & Command Palette (Ctrl+K)"
          aria-label="Open Command Palette"
          className="group flex h-11 w-full items-center justify-center text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface-hover)]/50 hover:text-[var(--text-primary)] cursor-pointer"
        >
          <Search className="h-5 w-5 transition-transform duration-150 group-hover:scale-105" strokeWidth={1.7} />
        </button>

        {/* Source Control / Projects Badge */}
        <Link
          href="/projects"
          title="Flagship Projects"
          aria-label="Flagship Projects"
          className={`group relative flex h-11 w-full items-center justify-center transition-colors duration-150 hover:bg-[var(--bg-surface-hover)]/50 ${
            isProjects
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          {isProjects && (
            <span
              className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
          )}
          <GitBranch className="h-5 w-5 transition-transform duration-150 group-hover:scale-105" strokeWidth={1.7} />
          <span className="absolute right-1.5 bottom-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 text-[9px] font-bold text-white">
            {PROJECTS.length}
          </span>
        </Link>

        {/* Integrated Terminal Jump */}
        <Link
          href="/#terminal"
          title="Integrated Terminal Arcade"
          aria-label="Jump to Integrated Terminal"
          className="group flex h-11 w-full items-center justify-center text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface-hover)]/50 hover:text-[var(--text-primary)]"
        >
          <Terminal className="h-5 w-5 transition-transform duration-150 group-hover:scale-105" strokeWidth={1.7} />
        </Link>
      </div>

      {/* Bottom: Profile / About */}
      <div className="flex w-full flex-col items-center gap-1 pb-1">
        <Link
          href="/about"
          title="About Kazi Shah Hamza"
          aria-label="About"
          className={`group relative flex h-11 w-full items-center justify-center transition-colors duration-150 hover:bg-[var(--bg-surface-hover)]/50 ${
            isAbout
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          {isAbout && (
            <span
              className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
          )}
          <User className="h-5 w-5 transition-transform duration-150 group-hover:scale-105" strokeWidth={1.7} />
        </Link>
      </div>
    </aside>
  );
}
