"use client";

import { useState } from "react";
import { TERMINAL_QUIZ_QUESTIONS } from "@/data/quiz";

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export function TerminalQuiz() {
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  const current = TERMINAL_QUIZ_QUESTIONS[index];
  const isCorrect = selectedIdx === current.correctIndex;

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    if (idx === current.correctIndex) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    setSelectedIdx(null);
    setIndex((prev) => (prev + 1) % TERMINAL_QUIZ_QUESTIONS.length);
  };

  return (
    <section id="terminal" className="scroll-mt-6 space-y-4">
      <div>
        <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-purple)]">
          04 // INTEGRATED TERMINAL (TECH INDUSTRY QUIZ)
        </p>
        <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
          Test Your Tech Industry Instincts
        </h2>
      </div>

      <div className="overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-sm">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-4 font-mono">
            <span className="border-b-2 border-[var(--accent-primary)] pb-0.5 font-bold text-[var(--text-primary)]">
              TERMINAL
            </span>
            <span className="hidden sm:inline text-[var(--text-muted)]">
              OUTPUT
            </span>
            <span className="hidden sm:inline text-[var(--text-muted)]">
              DEBUG CONSOLE
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="text-[var(--syntax-yellow)]">
              🔥 Streak: {streak}
            </span>
            <span className="text-[var(--text-muted)]">
              {index + 1}/{TERMINAL_QUIZ_QUESTIONS.length}
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-4 sm:p-6">
          <p className="font-mono text-xs sm:text-[12.5px] text-[var(--syntax-green)]">
            kazi@pop-os:~/portfolio$ npx tech-quiz --mode=industry --topic=
            {current.topic.toLowerCase().replace(/\s+/g, "-")}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
            {current.prompt}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Industry Context Box */}
            <div className="lg:col-span-6 overflow-x-auto rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-topbar)] p-4 font-mono text-xs sm:text-[13px] leading-6 text-[var(--text-primary)]">
              <pre className="whitespace-pre-wrap break-words">
                <code>{current.scenario}</code>
              </pre>
            </div>

            {/* Multiple Choice Options */}
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              {current.options.map((opt, idx) => {
                const chosen = selectedIdx === idx;
                const rightOption = idx === current.correctIndex;

                let stateClasses =
                  "border-[var(--border-subtle)] bg-[var(--bg-backdrop)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]";
                if (selectedIdx !== null) {
                  if (rightOption) {
                    stateClasses =
                      "border-[var(--syntax-green)] bg-[var(--syntax-green)]/18 text-[var(--text-primary)] font-semibold";
                  } else if (chosen) {
                    stateClasses =
                      "border-[var(--syntax-red)] bg-[var(--syntax-red)]/18 text-[var(--text-primary)]";
                  } else {
                    stateClasses =
                      "border-[var(--border-subtle)] bg-[var(--bg-backdrop)] text-[var(--text-muted)] opacity-70";
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedIdx !== null}
                    onClick={() => handleSelect(idx)}
                    className={`flex items-center justify-between rounded-[7px] border px-4 py-3 text-left font-mono text-xs sm:text-[12.5px] transition-all cursor-pointer disabled:cursor-default ${stateClasses}`}
                  >
                    <span>
                      <span className="mr-2.5 font-bold text-[var(--syntax-blue)]">
                        {OPTION_LABELS[idx]}.
                      </span>
                      {opt}
                    </span>
                    {selectedIdx !== null && rightOption && (
                      <span className="text-[var(--syntax-green)] font-bold">
                        ✓
                      </span>
                    )}
                    {selectedIdx !== null && chosen && !rightOption && (
                      <span className="text-[var(--syntax-red)] font-bold">
                        ✗
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Bar */}
          {selectedIdx !== null && (
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-4 py-3 font-mono text-xs">
              <p className="text-[var(--text-secondary)]">
                <span
                  className={`mr-2 font-bold ${
                    isCorrect
                      ? "text-[var(--syntax-green)]"
                      : "text-[var(--syntax-red)]"
                  }`}
                >
                  {isCorrect ? "[PASS]" : "[FAIL]"}
                </span>
                {current.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 rounded-[6px] bg-[var(--accent-primary)] px-3.5 py-1.5 font-bold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
