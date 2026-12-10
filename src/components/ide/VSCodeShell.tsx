"use client";

import { useCallback, useEffect, useState } from "react";
import { TitleBar } from "./TitleBar";
import { ActivityBar } from "./ActivityBar";
import { FileExplorer } from "./FileExplorer";
import { MobileDrawer } from "./MobileDrawer";
import { EditorTabs } from "./EditorTabs";
import { Breadcrumbs } from "./Breadcrumbs";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "./CommandPalette";
import { CVModalProvider } from "./CVPreviewModal";

interface VSCodeShellProps {
  children: React.ReactNode;
}

export function VSCodeShell({ children }: VSCodeShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);
  const toggleMobileDrawer = useCallback(
    () => setMobileDrawerOpen((prev) => !prev),
    []
  );
  const closeMobileDrawer = useCallback(() => setMobileDrawerOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <CVModalProvider>
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[var(--bg-backdrop)] text-[var(--text-primary)]">
        {/* Full-viewport slow-drifting VS Code syntax-hue aurora behind all frosted glass surfaces */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="ambient-orb-a absolute -left-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-[var(--syntax-blue)]/[0.16] dark:bg-[var(--syntax-blue)]/[0.20] blur-[100px]" />
          <div className="ambient-orb-b absolute right-[-8%] top-[18%] h-[32rem] w-[32rem] rounded-full bg-[var(--syntax-purple)]/[0.14] dark:bg-[var(--syntax-purple)]/[0.18] blur-[110px]" />
          <div className="ambient-orb-c absolute bottom-[-14%] left-[22%] h-[28rem] w-[28rem] rounded-full bg-[var(--syntax-cyan)]/[0.14] dark:bg-[var(--syntax-cyan)]/[0.17] blur-[105px]" />
          <div className="ambient-orb-a absolute bottom-[12%] right-[24%] h-[20rem] w-[20rem] rounded-full bg-[var(--syntax-green)]/[0.10] dark:bg-[var(--syntax-green)]/[0.12] blur-[95px]" />
        </div>

        {/* Foreground IDE Shell */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">
          {/* 1. VS Code Window Title Bar */}
          <TitleBar
            onOpenCommandPalette={openPalette}
            onToggleMobileDrawer={toggleMobileDrawer}
            onToggleSidebar={toggleSidebar}
          />

          {/* 3. Main Workbench Area (ActivityBar + FileExplorer + Editor) */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <ActivityBar
              sidebarOpen={sidebarOpen}
              onToggleSidebar={toggleSidebar}
              onOpenCommandPalette={openPalette}
            />

            {sidebarOpen && (
              <div className="hidden md:flex h-full shrink-0">
                <FileExplorer />
              </div>
            )}

            {/* Editor Viewport */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-transparent">
              <EditorTabs />
              <Breadcrumbs />
              <div className="flex-1 overflow-y-auto scroll-smooth">
                {children}
              </div>
            </div>
          </div>

          {/* 4. Bottom Status Bar */}
          <StatusBar />
        </div>

        {/* Mobile Slide-Out Explorer Drawer */}
        <MobileDrawer open={mobileDrawerOpen} onClose={closeMobileDrawer} />

        {/* Global Ctrl+K / Cmd+K Command Palette */}
        <CommandPalette open={paletteOpen} onClose={closePalette} />
      </div>
    </CVModalProvider>
  );
}
