"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  FileCode2,
  FolderGit2,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useCVModal } from "./CVPreviewModal";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Pages" | "Projects" | "Sections" | "Actions";
  keywords: string;
  action: () => void;
  icon: "file" | "project" | "terminal" | "theme" | "download";
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { openCV } = useCVModal();
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navigate = (href: string) => {
      onClose();
      router.push(href);
    };

    const pageItems: CommandItem[] = [
      {
        id: "page-home",
        label: "Home.tsx",
        subtitle: "src/pages/Home.tsx — Full Workbench",
        group: "Pages",
        keywords: "home landing hero workbench",
        action: () => navigate("/"),
        icon: "file",
      },
      {
        id: "page-projects",
        label: "Projects.tsx",
        subtitle: "src/pages/Projects.tsx — Curated 4 Projects & Roadmap",
        group: "Pages",
        keywords: "projects portfolio work case studies",
        action: () => navigate("/projects"),
        icon: "file",
      },
      {
        id: "page-about",
        label: "About.tsx",
        subtitle: "src/pages/About.tsx — Bio, CSE Education & Skills",
        group: "Pages",
        keywords: "about bio education skills experience",
        action: () => navigate("/about"),
        icon: "file",
      },
      {
        id: "page-contact",
        label: "Contact.tsx",
        subtitle: "src/pages/Contact.tsx — Email Form & Availability",
        group: "Pages",
        keywords: "contact email hire message socials",
        action: () => navigate("/contact"),
        icon: "file",
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.fileName,
      subtitle: `${p.title} · ${p.category} (${p.stack.slice(0, 3).join(", ")})`,
      group: "Projects",
      keywords: `${p.title} ${p.slug} ${p.category} ${p.stack.join(" ")}`,
      action: () => navigate(`/projects/${p.slug}`),
      icon: "project",
    }));

    const sectionItems: CommandItem[] = [
      {
        id: "sec-telemetry",
        label: "config/feature-flags.json",
        subtitle: "Jump to 01 // Custom Telemetry Panel & Tech Myth Quiz",
        group: "Sections",
        keywords: "telemetry github stats heatmap quiz",
        action: () => navigate("/#telemetry"),
        icon: "terminal",
      },
      {
        id: "sec-terminal",
        label: "Integrated Terminal Arcade",
        subtitle: "Jump to 02 // Dino Run, Snake, Tic-Tac-Toe & Trivia",
        group: "Sections",
        keywords: "terminal quiz arcade dino snake tictactoe trivia",
        action: () => navigate("/#terminal"),
        icon: "terminal",
      },
      {
        id: "sec-education",
        label: "Education (B.Sc. CSE)",
        subtitle: "Jump to 04 // Shanto-Mariam University · CGPA 3.55",
        group: "Sections",
        keywords: "education university degree cse cgpa thesis",
        action: () => navigate("/#education"),
        icon: "file",
      },
      {
        id: "sec-learning",
        label: "config/learning.json",
        subtitle: "Jump to 05 // Currently Learning & Planned Radar",
        group: "Sections",
        keywords: "learning docker system design ai agents aws rust",
        action: () => navigate("/#learning"),
        icon: "terminal",
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "act-theme",
        label:
          resolvedTheme === "dark"
            ? "Switch to VS Code Light Modern"
            : "Switch to One Dark Pro (Dark)",
        subtitle: "Toggle dual workbench color theme",
        group: "Actions",
        keywords: "theme dark light mode color",
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
        icon: "theme",
      },
      {
        id: "act-cv-preview",
        label: `Preview ${PROFILE.cvFileName}`,
        subtitle: "Open inline CV viewer with download option",
        group: "Actions",
        keywords: "cv resume pdf preview view",
        action: () => {
          onClose();
          openCV();
        },
        icon: "file",
      },
      {
        id: "act-cv",
        label: `Download ${PROFILE.cvFileName}`,
        subtitle: "Download resume / CV PDF directly",
        group: "Actions",
        keywords: "cv resume pdf download",
        action: () => {
          const link = document.createElement("a");
          link.href = PROFILE.cvUrl;
          link.download = PROFILE.cvFileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
        icon: "download",
      },
    ];

    return [...pageItems, ...projectItems, ...sectionItems, ...actionItems];
  }, [onClose, openCV, resolvedTheme, router, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const activeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "file":
        return <FileCode2 className="h-4 w-4 text-[var(--syntax-blue)]" />;
      case "project":
        return <FolderGit2 className="h-4 w-4 text-[var(--syntax-cyan)]" />;
      case "terminal":
        return <Terminal className="h-4 w-4 text-[var(--syntax-green)]" />;
      case "theme":
        return resolvedTheme === "dark" ? (
          <Sun className="h-4 w-4 text-[var(--syntax-yellow)]" />
        ) : (
          <Moon className="h-4 w-4 text-[var(--syntax-blue)]" />
        );
      case "download":
        return <Download className="h-4 w-4 text-[var(--syntax-red)]" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 md:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : -8, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.16 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-lg border border-[var(--border-strong)] bg-white/95 dark:bg-[#161922]/95 backdrop-blur-2xl shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--syntax-blue)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a file, project, or command (e.g. MediSync, theme, CV)..."
                className="w-full bg-transparent font-mono text-xs md:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="hidden sm:inline rounded border border-[var(--border-strong)] bg-[var(--bg-editor)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching files or commands for &quot;{query}&quot;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[var(--accent-primary)]/18 text-[var(--text-primary)] ring-1 ring-[var(--accent-primary)]/40"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0">{renderIcon(item.icon)}</span>
                        <div className="min-w-0">
                          <div className="font-mono text-xs font-semibold text-[var(--text-primary)] truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="rounded bg-[var(--bg-backdrop)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {item.group}
                        </span>
                        {isSelected && (
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--syntax-blue)]" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>↑↓ Navigate · ↵ Open · Esc Close</span>
              <span>portfolio-2026</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
