"use client";

import { useState } from "react";
import { TECH_MYTH_QUESTIONS } from "@/data/quiz";

export function TechMythQuizCard() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const question = TECH_MYTH_QUESTIONS[index];
  const isCorrect = selected !== null && selected === question.answer;

  const handleAnswer = (choice: boolean) => {
    if (selected !== null) return;
    setSelected(choice);
    if (choice === question.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIndex((prev) => (prev + 1) % TECH_MYTH_QUESTIONS.length);
  };

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 font-mono text-[11px]">
        <span className="font-bold text-[var(--syntax-purple)]">
          TECH MYTH // TRUE OR FALSE
        </span>
        <span className="text-[var(--text-muted)]">
          {index + 1}/{TECH_MYTH_QUESTIONS.length} · Score {score}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div>
          <span className="inline-block rounded border border-[var(--syntax-blue)]/35 bg-[var(--syntax-blue)]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--syntax-blue)]">
            {question.category}
          </span>
          <p className="mt-3 text-sm sm:text-[15px] font-semibold leading-snug text-[var(--text-primary)]">
            {question.statement}
          </p>
        </div>

        {/* True / False Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleAnswer(true)}
            disabled={selected !== null}
            className={`h-11 rounded-[7px] border font-sans text-xs sm:text-[13.5px] font-bold transition-all cursor-pointer disabled:cursor-default ${
              selected === true
                ? question.answer === true
                  ? "border-[var(--syntax-green)] bg-[var(--syntax-green)]/25 text-[var(--syntax-green)]"
                  : "border-[var(--syntax-red)] bg-[var(--syntax-red)]/25 text-[var(--syntax-red)]"
                : "border-[var(--syntax-green)]/60 bg-[var(--syntax-green)]/12 text-[var(--syntax-green)] hover:bg-[var(--syntax-green)]/22"
            }`}
          >
            TRUE
          </button>
          <button
            type="button"
            onClick={() => handleAnswer(false)}
            disabled={selected !== null}
            className={`h-11 rounded-[7px] border font-sans text-xs sm:text-[13.5px] font-bold transition-all cursor-pointer disabled:cursor-default ${
              selected === false
                ? question.answer === false
                  ? "border-[var(--syntax-green)] bg-[var(--syntax-green)]/25 text-[var(--syntax-green)]"
                  : "border-[var(--syntax-red)] bg-[var(--syntax-red)]/25 text-[var(--syntax-red)]"
                : "border-[var(--syntax-red)]/60 bg-[var(--syntax-red)]/12 text-[var(--syntax-red)] hover:bg-[var(--syntax-red)]/22"
            }`}
          >
            FALSE
          </button>
        </div>

        {/* Explanation / Hint Box */}
        <div className="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3 font-mono text-[11px] leading-relaxed">
          {selected === null ? (
            <p className="text-[var(--text-muted)]">
              {"// Pick TRUE or FALSE to reveal the engineering explanation."}
            </p>
          ) : (
            <div className="space-y-2">
              <p
                className={
                  isCorrect
                    ? "font-bold text-[var(--syntax-green)]"
                    : "font-bold text-[var(--syntax-red)]"
                }
              >
                {isCorrect ? "✓ CORRECT!" : "✗ NOT QUITE!"}
              </p>
              <p className="text-[var(--text-secondary)]">
                {question.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="mt-1 inline-flex items-center font-bold text-[var(--syntax-blue)] hover:underline cursor-pointer"
              >
                Next Myth →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
