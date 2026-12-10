"use client";

import { usePathname } from "next/navigation";
import { getRouteMeta } from "./route-meta";

export function StatusBar() {
  const pathname = usePathname();
  const meta = getRouteMeta(pathname);

  return (
    <footer className="flex h-[22px] md:h-6 w-full shrink-0 items-center justify-between bg-[var(--accent-primary)] text-white font-mono text-[10px] md:text-[11px] select-none overflow-hidden">
      <div className="flex h-full items-center min-w-0">
        {/* Remote Indicator Badge */}
        <div
          className="flex h-full w-8 md:w-10 shrink-0 items-center justify-center bg-[#16825D] font-bold transition-colors duration-150 hover:bg-[#19946b]"
          title="SSH: portfolio-2026 (Pop!_OS)"
        >
          &gt;&lt;
        </div>

        {/* Git Branch */}
        <div className="flex h-full items-center gap-2.5 px-2.5 md:px-3 truncate transition-colors duration-150 hover:bg-white/10">
          <span className="font-bold">⎇ main*</span>
          <span className="hidden sm:inline opacity-90">
            ⊗ 0 &nbsp; ⚠ 0
          </span>
          <span className="opacity-90 truncate">· {meta.language}</span>
        </div>
      </div>

      {/* Right Status Info */}
      <div className="flex h-full items-center px-2.5 md:px-3 font-bold shrink-0 transition-colors duration-150 hover:bg-white/10">
        <span className="hidden md:inline">UTF-8 · Prettier ✓</span>
        <span className="md:hidden">Prettier ✓</span>
      </div>
    </footer>
  );
}
