"use client";

import { usePathname } from "next/navigation";
import { getRouteMeta } from "./route-meta";

export function Breadcrumbs() {
  const pathname = usePathname();
  const meta = getRouteMeta(pathname);

  return (
    <div className="hidden md:flex h-7 w-full shrink-0 items-center border-b border-[var(--border-subtle)] bg-[var(--bg-editor)] px-5 font-mono text-[11.5px] text-[var(--text-muted)] select-none">
      {meta.breadcrumbSegments.map((seg) => (
        <span key={seg} className="flex items-center">
          <span>{seg}</span>
          <span className="mx-1.5 opacity-60">&gt;</span>
        </span>
      ))}
      <span className="text-[var(--text-primary)]">{meta.fileName}</span>
      <span className="mx-1.5 opacity-60">&gt;</span>
      <span className="text-[var(--syntax-blue)]">{meta.symbolName}</span>
    </div>
  );
}
