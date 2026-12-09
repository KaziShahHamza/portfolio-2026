"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface CaseStudyImageSliderProps {
  projectTitle: string;
  figmaFileName: string;
  accentColor: string;
  screens: ProjectItem["figmaPreviewScreens"];
  /** Compact mode for embedding inside SplitProjectFigma cards on Home & /projects. */
  compact?: boolean;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function CaseStudyImageSlider({
  projectTitle,
  figmaFileName,
  accentColor,
  screens,
  compact = false,
}: CaseStudyImageSliderProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [hasScrolled, setHasScrolled] = useState(false);
  const previewScrollRef = useRef<HTMLDivElement>(null);

  const total = screens.length;
  const activeScreen = screens[activeIdx] ?? screens[0];

  // Reset inline preview scroll position when switching slides
  useEffect(() => {
    if (previewScrollRef.current) {
      previewScrollRef.current.scrollTop = 0;
    }
  }, [activeIdx]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
    setZoom(1);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
    setZoom(1);
  }, [total]);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  }, []);

  const resetZoom = useCallback(() => setZoom(1), []);

  const openModal = useCallback(() => {
    if (!activeScreen?.imagePath) return;
    setZoom(1);
    setModalOpen(true);
  }, [activeScreen?.imagePath]);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setZoom(1);
  }, []);

  // Keyboard navigation & zoom shortcuts when modal is open
  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomIn();
      } else if (e.key === "-") {
        e.preventDefault();
        zoomOut();
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, closeModal, goPrev, goNext, zoomIn, zoomOut, resetZoom]);

  return (
    <>
      {/* Inline E-Commerce-Style Gallery Card */}
      <div
        onClick={compact ? (e) => e.stopPropagation() : undefined}
        className={
          compact
            ? "figma-dots flex flex-1 flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] p-3.5"
            : "ide-card figma-dots flex flex-col justify-between rounded-[10px] border border-[var(--border-subtle)] p-4 sm:p-5"
        }
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 font-mono text-xs">
          <span
            className={`font-bold truncate ${compact ? "text-[11px]" : ""}`}
            style={{ color: accentColor }}
          >
            {compact ? activeScreen?.name : `❖ ${figmaFileName} [Preview]`}
          </span>
          <span className="shrink-0 rounded border border-[var(--border-strong)] bg-[var(--bg-editor)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
            {activeIdx + 1} / {total}
          </span>
        </div>

        {/* Main Image Stage (fixed-height scrollable inline + click to open full-screen modal) */}
        <div className="group relative mt-3 overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-sm">
          {activeScreen?.imagePath ? (
            <>
              <div
                ref={previewScrollRef}
                onScroll={(e) => {
                  const scrolled = e.currentTarget.scrollTop > 12;
                  if (scrolled !== hasScrolled) setHasScrolled(scrolled);
                }}
                style={{ height: compact ? 265 : 300 }}
                className="preview-scroll w-full overflow-y-auto overflow-x-hidden bg-[var(--bg-backdrop)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeScreen.imagePath}
                  alt={`${projectTitle} — ${activeScreen.name}`}
                  onClick={openModal}
                  className="block h-auto w-full cursor-zoom-in"
                />
              </div>

              {/* Bottom Overlay Controls (Scroll hint on left, Zoom button on right — never overlap) */}
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-flex items-center gap-1 rounded-[5px] border border-[var(--accent-primary)]/50 bg-[var(--bg-editor)]/92 px-2 py-1 font-mono text-[10px] font-semibold text-[var(--syntax-blue)] shadow-sm backdrop-blur-xs transition-opacity duration-200 ${
                    hasScrolled ? "opacity-0" : "opacity-95"
                  }`}
                >
                  ↕ Scroll
                </span>

                <button
                  type="button"
                  onClick={openModal}
                  aria-label={`Open ${activeScreen.name} in full-screen lightbox`}
                  className="pointer-events-auto inline-flex items-center gap-1 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-editor)]/92 px-2 py-1 font-mono text-[10px] font-semibold text-[var(--text-primary)] opacity-90 shadow-sm backdrop-blur-xs transition-all duration-150 hover:border-[var(--accent-primary)] hover:opacity-100 active:scale-95 cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
              </div>
            </>
          ) : (
            <div
              style={{ height: compact ? 240 : 280 }}
              className="flex w-full flex-col items-center justify-center p-5 text-center bg-[var(--bg-backdrop)]"
            >
              <span
                className="font-mono text-xs font-bold"
                style={{ color: accentColor }}
              >
                {activeScreen?.name}
              </span>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeScreen?.note}
              </p>
            </div>
          )}
        </div>

        {/* Active Screen Caption */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <span className="font-mono font-bold text-[var(--text-primary)]">
              {activeScreen?.name}
            </span>
            {activeScreen?.note && (
              <p className="truncate text-[11.5px] text-[var(--text-secondary)]">
                {activeScreen.note}
              </p>
            )}
          </div>
          <span className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-editor)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            {activeScreen?.viewport}
          </span>
        </div>

        {/* Thumbnail Strip */}
        {total > 1 && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
            {screens.map((screen, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={screen.name}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setHasScrolled(false);
                  }}
                  aria-label={`View ${screen.name}`}
                  aria-pressed={isSelected}
                  className={`relative shrink-0 overflow-hidden rounded-[6px] border transition-all duration-150 cursor-pointer ${
                    screen.imagePath ? "h-12 w-20" : "px-2.5 py-1.5"
                  } ${
                    isSelected
                      ? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/35"
                      : "border-[var(--border-subtle)] bg-[var(--bg-editor)] opacity-75 hover:opacity-100 hover:border-[var(--border-strong)]"
                  }`}
                >
                  {screen.imagePath ? (
                    <Image
                      src={screen.imagePath}
                      alt={screen.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="font-mono text-[10px] text-[var(--text-primary)]">
                      {screen.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal rendered via Portal so transforms on parent cards never clip it */}
      {modalOpen &&
        activeScreen?.imagePath &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} — ${activeScreen.name} preview`}
            className="fixed inset-0 z-50 flex flex-col bg-black/80 backdrop-blur-[3px] p-3 sm:p-5"
            onClick={closeModal}
          >
          <div
            className="mx-auto flex h-full w-full max-w-[1200px] flex-col overflow-hidden rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-2">
              <div className="flex items-center gap-2 font-mono text-xs min-w-0">
                <span className="font-bold truncate" style={{ color: accentColor }}>
                  ❖ {activeScreen.name}
                </span>
                <span className="hidden sm:inline rounded border border-[var(--border-subtle)] bg-[var(--bg-editor)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                  {activeScreen.viewport}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  ({activeIdx + 1}/{total})
                </span>
              </div>

              {/* Zoom & Close Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out (-)"
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  disabled={zoom === 1}
                  aria-label="Reset zoom"
                  title="Reset zoom (0)"
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="mx-1 h-5 w-px bg-[var(--border-subtle)]" />

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close lightbox"
                  title="Close (Esc)"
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Image Canvas (top-aligned scrollable pan for tall & zoomed screenshots) */}
            <div className="preview-scroll relative flex-1 overflow-auto bg-[var(--bg-backdrop)] p-4 sm:p-8">
              <div
                className="mx-auto transition-[width] duration-150"
                style={{
                  width: `${
                    (activeScreen.viewport === "Mobile" ? 430 : 1060) * zoom
                  }px`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeScreen.imagePath}
                  alt={`${projectTitle} — ${activeScreen.name}`}
                  onClick={() => setZoom((z) => (z === 1 ? 1.5 : 1))}
                  className={`block h-auto w-full rounded-[6px] border border-[var(--border-strong)] shadow-lg ${
                    zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                />
              </div>

              {/* Modal Prev / Next Arrows */}
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                    title="Previous (←)"
                    className="fixed left-5 sm:left-8 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-editor)]/95 text-[var(--text-primary)] shadow-md transition-all duration-150 hover:border-[var(--accent-primary)] hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screenshot"
                    title="Next (→)"
                    className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-editor)]/95 text-[var(--text-primary)] shadow-md transition-all duration-150 hover:border-[var(--accent-primary)] hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Bottom Thumbnails & Keyboard Hints */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-3.5 py-2">
              <div className="flex items-center gap-2 overflow-x-auto">
                {screens.map((screen, idx) => {
                  if (!screen.imagePath) return null;
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={screen.name}
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setZoom(1);
                      }}
                      className={`relative h-10 w-16 shrink-0 overflow-hidden rounded-[5px] border transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40"
                          : "border-[var(--border-subtle)] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={screen.imagePath}
                        alt={screen.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>

              <span className="hidden md:inline font-mono text-[10.5px] text-[var(--text-muted)]">
                ← / → slide · + / - zoom · 0 reset · Esc close
              </span>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
