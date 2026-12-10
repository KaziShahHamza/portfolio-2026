"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_TABS, getRouteMeta } from "./route-meta";
import { BarPetsTrack } from "./VSCodePets";

export function EditorTabs() {
  const pathname = usePathname();
  const isCaseStudy = pathname.startsWith("/projects/") && pathname !== "/projects";
  const currentMeta = getRouteMeta(pathname);

  return (
    <nav
      aria-label="Editor tabs"
      className="ide-glass flex h-8 md:h-[38px] w-full shrink-0 items-stretch overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-sidebar)] select-none"
    >
      {PRIMARY_TABS.map((tab) => {
        const isActive =
          tab.href === "/"
            ? pathname === "/"
            : pathname === tab.href;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`group/tab relative flex shrink-0 items-center gap-2 border-r border-[var(--border-subtle)] px-3.5 md:px-4 text-[11px] md:text-[12.5px] transition-colors duration-150 ${
              isActive
                ? "bg-[var(--bg-editor)] text-[var(--text-primary)] font-semibold"
                : "bg-[var(--bg-backdrop)] text-[var(--text-muted)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isActive ? (
              <span
                className="absolute inset-x-0 top-0 h-[2.5px] bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
            ) : (
              <span
                className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-primary)]/45 opacity-0 transition-opacity duration-150 group-hover/tab:opacity-100"
                aria-hidden="true"
              />
            )}
            <span className="font-mono text-[10.5px] md:text-[11.5px] font-bold text-[var(--syntax-blue)]">
              {tab.badge}
            </span>
            <span className="font-mono md:font-sans">{tab.fileName}</span>
          </Link>
        );
      })}

      {/* Dynamic Case Study Tab when viewing /projects/[slug] */}
      {isCaseStudy && (
        <Link
          href={pathname}
          className="relative flex shrink-0 items-center gap-2 border-r border-[var(--border-subtle)] bg-[var(--bg-editor)] px-3.5 md:px-4 text-[11px] md:text-[12.5px] font-semibold text-[var(--text-primary)]"
        >
          <span
            className="absolute inset-x-0 top-0 h-[2.5px] bg-[var(--syntax-cyan)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[10.5px] md:text-[11.5px] font-bold text-[var(--syntax-cyan)]">
            TS
          </span>
          <span className="font-mono md:font-sans">{currentMeta.fileName}</span>
        </Link>
      )}

      {/* VS Code Pets playing in the right empty area of the Editor Tabs bar */}
      <BarPetsTrack variant="tabs" />
    </nav>
  );
}
