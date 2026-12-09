"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface CVModalContextValue {
  isOpen: boolean;
  openCV: () => void;
  closeCV: () => void;
}

const CVModalContext = createContext<CVModalContextValue | null>(null);

export function useCVModal() {
  const ctx = useContext(CVModalContext);
  if (!ctx) {
    throw new Error("useCVModal must be used inside CVModalProvider");
  }
  return ctx;
}

export function CVModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCV = useCallback(() => setIsOpen(true), []);
  const closeCV = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <CVModalContext.Provider value={{ isOpen, openCV, closeCV }}>
      {children}
      {isOpen && <CVPreviewModal onClose={closeCV} />}
    </CVModalContext.Provider>
  );
}

interface ViewCVButtonProps {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ViewCVButton({
  className,
  children,
  onClick,
  ariaLabel,
}: ViewCVButtonProps) {
  const { openCV } = useCVModal();

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => {
        onClick?.();
        openCV();
      }}
      className={className}
    >
      {children}
    </button>
  );
}

function CVPreviewModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.cvFileName} preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* VS Code Modal Tab Bar Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3 py-2 sm:px-4">
          {/* Left: File Tab */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="h-3 w-3 rounded-full bg-[#E06C75] hover:brightness-110 transition-all cursor-pointer"
              />
              <span className="h-3 w-3 rounded-full bg-[#E5C07B]" />
              <span className="h-3 w-3 rounded-full bg-[#98C379]" />
            </div>

            <div className="relative flex items-center gap-2 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] px-3 py-1 font-mono text-[11.5px] min-w-0">
              <span
                className="absolute inset-x-0 top-0 h-[2px] rounded-t-[6px] bg-[var(--syntax-red)]"
                aria-hidden="true"
              />
              <FileText
                className="h-3.5 w-3.5 shrink-0 text-[var(--syntax-red)]"
                aria-hidden="true"
              />
              <span className="truncate font-semibold text-[var(--text-primary)]">
                {PROFILE.cvFileName}
              </span>
              <span className="hidden md:inline text-[10px] text-[var(--text-muted)]">
                [Preview]
              </span>
            </div>
          </div>

          {/* Right: Open in New Tab + Download PDF + Close */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-editor)] px-2.5 sm:px-3 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)] active:scale-[0.98]"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Open Tab</span>
            </a>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-gradient-to-br from-[#007ACC] to-[#005A9E] px-3 sm:px-3.5 font-mono text-[11px] font-bold text-white shadow-sm transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[var(--bg-backdrop)]">
          <iframe
            src={`${PROFILE.cvUrl}#view=FitH`}
            title={`${PROFILE.name} — CV Preview`}
            className="h-full w-full border-0 bg-white"
          />
        </div>

        {/* Footer Hint Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
          <span>public/{PROFILE.cvFileName} · Press Esc to close</span>
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--syntax-blue)] hover:underline"
          >
            Not loading on mobile? Open full PDF ↗
          </a>
        </div>
      </div>
    </div>
  );
}
