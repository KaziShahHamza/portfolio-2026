"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useCVModal } from "./CVPreviewModal";

interface TitleBarProps {
  onOpenCommandPalette: () => void;
  onToggleMobileDrawer: () => void;
  onToggleSidebar: () => void;
}

const emptySubscribe = () => () => {};

export function TitleBar({
  onOpenCommandPalette,
  onToggleMobileDrawer,
  onToggleSidebar,
}: TitleBarProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { openCV } = useCVModal();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <div className="ide-glass flex h-10 md:h-[42px] w-full shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-editor)] px-2.5 md:px-4 select-none">
      {/* Left: Mobile Drawer Toggle OR Desktop Window Controls + Menu */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile Explorer Drawer Button */}
        <button
          type="button"
          onClick={onToggleMobileDrawer}
          aria-label="Open file explorer"
          className="flex md:hidden h-7 w-7 shrink-0 items-center justify-center rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--syntax-blue)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Desktop Traffic Lights */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <span className="h-[11px] w-[11px] rounded-full bg-[#E06C75]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#E5C07B]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#98C379]" />
        </div>

        {/* Desktop Menu Labels */}
        <div className="hidden lg:flex items-center gap-3.5 text-[12.5px] text-[var(--text-secondary)]">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hover:text-[var(--text-primary)] cursor-pointer"
          >
            File
          </button>
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hover:text-[var(--text-primary)] cursor-pointer"
          >
            View
          </button>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hover:text-[var(--text-primary)] cursor-pointer"
          >
            Go
          </button>
          <Link
            href="/#terminal"
            className="hover:text-[var(--text-primary)]"
          >
            Terminal
          </Link>
        </div>
      </div>

      {/* Center: Command Palette Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        aria-label="Open command palette"
        className="flex h-[26px] md:h-7 flex-1 max-w-[460px] items-center justify-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3 font-mono text-[10px] md:text-[11.5px] text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]/60 hover:text-[var(--text-primary)] active:scale-[0.99] cursor-pointer truncate"
      >
        <Search className="h-3 w-3 shrink-0 opacity-70" />
        <span className="hidden sm:inline truncate">
          KaziShahHamza — portfolio-2026 (Ctrl+K)
        </span>
        <span className="sm:hidden truncate">portfolio-2026 (Ctrl+K)</span>
      </button>

      {/* Right: Dark/Light Toggle + Download CV */}
      <div className="flex items-center gap-2 shrink-0">
        <div
          role="group"
          aria-label="Theme switcher"
          className="flex h-[26px] md:h-[30px] items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] p-0.5"
        >
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-label="Switch to One Dark Pro theme"
            aria-pressed={isDark}
            className={`flex h-full w-6 md:w-8 items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
              isDark
                ? "bg-[var(--accent-primary)]/25 text-[var(--syntax-blue)] ring-1 ring-[var(--accent-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Switch to VS Code Light Modern theme"
            aria-pressed={!isDark}
            className={`flex h-full w-6 md:w-8 items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
              !isDark
                ? "bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={openCV}
          className="flex h-[26px] md:h-[30px] items-center justify-center rounded-[6px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-2.5 md:px-3.5 font-mono text-[10px] md:text-[11.5px] font-bold text-white shadow-sm transition-all duration-150 hover:brightness-110 active:scale-[0.97] cursor-pointer"
        >
          <span className="hidden md:inline">View CV</span>
          <span className="md:hidden">CV</span>
        </button>
      </div>
    </div>
  );
}
