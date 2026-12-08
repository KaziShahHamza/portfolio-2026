"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { PROFILE } from "@/data/profile";

interface PopOSBarProps {
  onOpenCommandPalette: () => void;
}

function formatDhakaClock(date: Date): { desktop: string; mobile: string } {
  const dayDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    month: "short",
    day: "numeric",
  })
    .format(date)
    .replace(",", "");

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return {
    desktop: `${dayDate} · ${time} · Dhaka, BD 🇧🇩 (UTC+6:00)`,
    mobile: `${time} · Dhaka, BD 🇧🇩 (UTC+6:00)`,
  };
}

export function PopOSBar({ onOpenCommandPalette }: PopOSBarProps) {
  const [clock, setClock] = useState<{ desktop: string; mobile: string }>({
    desktop: "Dhaka, BD 🇧🇩 (UTC+6:00)",
    mobile: "Dhaka, BD 🇧🇩 (UTC+6:00)",
  });
  const [openMenu, setOpenMenu] = useState<"workspaces" | "apps" | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const update = () => setClock(formatDhakaClock(new Date()));
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header
      ref={menuRef}
      className="relative z-40 flex h-[26px] md:h-8 w-full shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-topbar)] px-3 md:px-4 select-none"
    >
      {/* Left: Workspaces & Applications (Desktop) */}
      <div className="hidden md:flex items-center gap-4 text-xs">
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "workspaces" ? null : "workspaces"))
            }
            className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Workspaces
          </button>
          {openMenu === "workspaces" && (
            <div className="absolute left-0 top-7 w-52 rounded-md border border-[var(--border-strong)] bg-[var(--bg-editor)] p-1.5 shadow-xl font-mono text-xs">
              <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Switch Workspace Route
              </div>
              {[
                { label: "01 · Home.tsx", href: "/" },
                { label: "02 · Projects.tsx", href: "/projects" },
                { label: "03 · About.tsx", href: "/about" },
                { label: "04 · Contact.tsx", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="block rounded px-2 py-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-active)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "apps" ? null : "apps"))
            }
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Applications
          </button>
          {openMenu === "apps" && (
            <div className="absolute left-0 top-7 w-56 rounded-md border border-[var(--border-strong)] bg-[var(--bg-editor)] p-1.5 shadow-xl font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onOpenCommandPalette();
                }}
                className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[var(--text-secondary)] hover:bg-[var(--bg-surface-active)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <span>Command Palette</span>
                <span className="text-[10px] text-[var(--text-muted)]">Ctrl+K</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[var(--text-secondary)] hover:bg-[var(--bg-surface-active)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <span>Switch Theme</span>
                <span className="text-[10px] text-[var(--syntax-blue)]">
                  {resolvedTheme === "dark" ? "Light" : "Dark"}
                </span>
              </button>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenMenu(null)}
                className="flex w-full items-center justify-between rounded px-2 py-1.5 text-[var(--syntax-green)] hover:bg-[var(--bg-surface-active)]"
              >
                <span>Download CV</span>
                <span>↓</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Center: Live Asia/Dhaka Clock */}
      <div className="mx-auto font-mono text-[10.5px] md:text-xs font-semibold text-[var(--text-primary)] truncate">
        <span className="hidden md:inline">{clock.desktop}</span>
        <span className="md:hidden">{clock.mobile}</span>
      </div>

      {/* Right: Pop!_OS Status (Desktop) */}
      <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
        <span
          className="h-2 w-2 rounded-full bg-[var(--syntax-green)]"
          aria-hidden="true"
        />
        <span>Pop!_OS · 100%</span>
      </div>
    </header>
  );
}
