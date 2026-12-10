"use client";

import { useCallback, useEffect, useState } from "react";
import { Award, Brain, Clock, Play, RotateCcw } from "lucide-react";
import { AI_QUIZ_QUESTIONS } from "@/data/quiz";

const SECONDS_PER_QUESTION = 9;
const TOTAL_QUESTIONS = AI_QUIZ_QUESTIONS.length;
const TOTAL_SECONDS = TOTAL_QUESTIONS * SECONDS_PER_QUESTION;

type QuizPhase = "idle" | "playing" | "finished";

export function AIQuizCard() {
  const [phase, setPhase] = useState<QuizPhase>("idle");
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timedOutCount, setTimedOutCount] = useState(0);

  const current = AI_QUIZ_QUESTIONS[index];

  const advanceQuestion = useCallback(() => {
    setSelected(null);
    if (index + 1 >= TOTAL_QUESTIONS) {
      setPhase("finished");
    } else {
      setIndex((prev) => prev + 1);
      setTimeLeft(SECONDS_PER_QUESTION);
    }
  }, [index]);

  const startQuiz = () => {
    setPhase("playing");
    setIndex(0);
    setTimeLeft(SECONDS_PER_QUESTION);
    setSelected(null);
    setScore(0);
    setTimedOutCount(0);
  };

  const handleSelect = (optionIndex: number) => {
    if (phase !== "playing" || selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  // Per-question 10s countdown
  useEffect(() => {
    if (phase !== "playing" || selected !== null) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setSelected(-1); // -1 indicates timed out
          setTimedOutCount((t) => t + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, selected, index]);

  // Brief pause after answering or timing out, then auto-advance
  useEffect(() => {
    if (phase !== "playing" || selected === null) return;
    const timeout = window.setTimeout(advanceQuestion, 700);
    return () => window.clearTimeout(timeout);
  }, [phase, selected, advanceQuestion]);

  const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
  const remark =
    score >= 9
      ? "AI Power User!"
      : score >= 7
      ? "Great AI Fluency!"
      : score >= 5
      ? "Solid Foundation!"
      : "Good Warm-Up — Try Again!";

  return (
    <div className="ide-card flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 font-mono text-[11px]">
        <span className="flex items-center gap-1.5 font-bold text-[var(--syntax-purple)] truncate">
          <Brain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          90s AI QUIZ // NON-CODERS
        </span>
        {phase === "playing" ? (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[var(--text-muted)]">
              {index + 1}/{TOTAL_QUESTIONS}
            </span>
            <span
              className={`inline-flex items-center gap-1 font-bold ${
                timeLeft <= 3
                  ? "text-[var(--syntax-red)]"
                  : timeLeft <= 5
                  ? "text-[var(--syntax-yellow)]"
                  : "text-[var(--syntax-green)]"
              }`}
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              {timeLeft}s
            </span>
          </div>
        ) : (
          <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
            {TOTAL_QUESTIONS} Qs · {SECONDS_PER_QUESTION}s each
          </span>
        )}
      </div>

      {/* Timer Bar when playing */}
      {phase === "playing" && (
        <div className="h-1 w-full bg-[var(--bg-section-header)]">
          <div
            className={`h-full transition-all duration-1000 linear ${
              timeLeft <= 3
                ? "bg-[var(--syntax-red)]"
                : timeLeft <= 5
                ? "bg-[var(--syntax-yellow)]"
                : "bg-[var(--syntax-purple)]"
            }`}
            style={{ width: `${(timeLeft / SECONDS_PER_QUESTION) * 100}%` }}
          />
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        {phase === "idle" && (
          <div className="flex flex-1 flex-col items-center justify-center text-center gap-4 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--syntax-purple)]/40 bg-[var(--syntax-purple)]/10 text-[var(--syntax-purple)]">
              <Brain className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                90-Second AI Quiz for Non-Coders
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] max-w-[260px]">
                {TOTAL_QUESTIONS} quick everyday AI questions ({TOTAL_SECONDS}s total,{" "}
                {SECONDS_PER_QUESTION}s each). Mix of 3-option MCQs &amp; True/False.
              </p>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="glass-btn-primary inline-flex h-10 items-center gap-2 rounded-[7px] border border-[#61AFEF]/40 bg-gradient-to-br from-[#007ACC]/80 to-[#005A9E]/85 px-5 font-mono text-xs font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              Start {TOTAL_SECONDS}s Quiz
            </button>
          </div>
        )}

        {phase === "playing" && current && (
          <>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-block rounded border border-[var(--syntax-blue)]/35 bg-[var(--syntax-blue)]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--syntax-blue)]">
                  {current.category}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {current.type === "tf" ? "True / False" : "3-Option MCQ"}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                {current.question}
              </p>
            </div>

            <div
              className={
                current.type === "tf"
                  ? "grid grid-cols-2 gap-2.5"
                  : "flex flex-col gap-2"
              }
            >
              {current.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === current.correctIndex;
                const reveal = selected !== null;

                let btnStyle =
                  "border-[var(--border-strong)] bg-[var(--bg-glass-subcard)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]";

                if (reveal) {
                  if (isCorrect) {
                    btnStyle =
                      "border-[var(--syntax-green)] bg-[var(--syntax-green)]/20 text-[var(--syntax-green)]";
                  } else if (isSelected) {
                    btnStyle =
                      "border-[var(--syntax-red)] bg-[var(--syntax-red)]/20 text-[var(--syntax-red)]";
                  } else {
                    btnStyle =
                      "border-[var(--border-subtle)] bg-[var(--bg-glass-subcard)] text-[var(--text-muted)] opacity-60";
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={reveal}
                    onClick={() => handleSelect(idx)}
                    className={`rounded-[7px] border px-3 py-2.5 text-left text-xs font-medium leading-snug transition-all cursor-pointer disabled:cursor-default ${
                      current.type === "tf" ? "text-center font-bold py-3" : ""
                    } ${btnStyle}`}
                  >
                    {current.type === "mcq" && (
                      <span className="mr-2 font-mono text-[10.5px] font-bold opacity-75">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                    )}
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
              <span>
                {selected === -1
                  ? "⏱ Time's up!"
                  : selected !== null
                  ? selected === current.correctIndex
                    ? "✓ Correct!"
                    : "✗ Not quite"
                  : "Pick an answer before 0s"}
              </span>
              <span>Score: {score}</span>
            </div>
          </>
        )}

        {phase === "finished" && (
          <div className="flex flex-1 flex-col items-center justify-center text-center gap-4 py-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--syntax-green)]/40 bg-[var(--syntax-green)]/10 text-[var(--syntax-green)]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Your Final Mark
              </p>
              <div className="mt-1 font-mono text-3xl font-extrabold text-[var(--text-primary)]">
                {score} <span className="text-lg text-[var(--text-muted)]">/ {TOTAL_QUESTIONS}</span>
              </div>
              <p className="mt-1 font-mono text-xs font-bold text-[var(--syntax-green)]">
                {percentage}% · {remark}
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] px-3 py-2">
                <div className="font-bold text-[var(--syntax-green)]">{score}</div>
                <div className="text-[10px] text-[var(--text-muted)]">Correct</div>
              </div>
              <div className="ide-subcard rounded-[6px] border border-[var(--border-subtle)] px-3 py-2">
                <div className="font-bold text-[var(--syntax-red)]">
                  {TOTAL_QUESTIONS - score}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  Missed{timedOutCount > 0 ? ` (${timedOutCount} timeout)` : ""}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex h-9 items-center gap-1.5 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-glass-subcard)] px-4 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
