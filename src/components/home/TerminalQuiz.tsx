"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from "lucide-react";
import { FUN_TRIVIA_QUESTIONS } from "@/data/quiz";

type ArcadeTab = "dino" | "snake" | "trivia";

/* ------------------------------------------------------------------ */
/* 1. MINI DINO RUNNER (NO-INTERNET STYLE)                            */
/* ------------------------------------------------------------------ */
function DinoRunnerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const stateRef = useRef({
    running: false,
    dinoY: 0,
    vy: 0,
    obstacles: [] as { x: number; w: number; h: number }[],
    speed: 4.5,
    ticks: 0,
    score: 0,
  });

  const startOrJump = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) {
      s.running = true;
      s.dinoY = 0;
      s.vy = 0;
      s.obstacles = [{ x: 560, w: 18, h: 30 }];
      s.speed = 4.6;
      s.ticks = 0;
      s.score = 0;
      setScore(0);
      setStatus("playing");
      return;
    }
    if (s.dinoY === 0) {
      s.vy = 10.8;
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        startOrJump();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startOrJump]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const W = 560;
    const H = 170;
    const GROUND_Y = 138;
    const DINO_X = 56;
    const DINO_W = 26;
    const DINO_H = 30;

    const drawFrame = () => {
      const s = stateRef.current;

      if (s.running) {
        s.ticks += 1;
        s.vy -= 0.58;
        s.dinoY = Math.max(0, s.dinoY + s.vy);
        if (s.dinoY === 0) s.vy = 0;

        s.speed = Math.min(8.5, 4.6 + s.ticks * 0.0014);

        for (const ob of s.obstacles) {
          ob.x -= s.speed;
        }
        s.obstacles = s.obstacles.filter((ob) => ob.x + ob.w > -10);

        const last = s.obstacles[s.obstacles.length - 1];
        if (!last || last.x < W - (180 + Math.random() * 140)) {
          s.obstacles.push({
            x: W + 20,
            w: 16 + Math.floor(Math.random() * 10),
            h: 24 + Math.floor(Math.random() * 16),
          });
        }

        // Collision check
        const dinoTop = GROUND_Y - DINO_H - s.dinoY;
        for (const ob of s.obstacles) {
          const obTop = GROUND_Y - ob.h;
          const hitX = DINO_X + DINO_W - 6 > ob.x + 2 && DINO_X + 6 < ob.x + ob.w - 2;
          const hitY = dinoTop + DINO_H - 4 > obTop + 2;
          if (hitX && hitY) {
            s.running = false;
            setStatus("gameover");
            setBest((prev) => Math.max(prev, Math.floor(s.score)));
          }
        }

        if (s.running) {
          s.score += 0.18;
          if (s.ticks % 4 === 0) {
            setScore(Math.floor(s.score));
          }
        }
      }

      // Render
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#111317";
      ctx.fillRect(0, 0, W, H);

      // Ground line
      ctx.strokeStyle = "#333842";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      // Subtle clouds
      ctx.fillStyle = "#2B303B";
      ctx.fillRect(140, 30, 38, 8);
      ctx.fillRect(380, 44, 46, 8);

      // Dino
      const dy = GROUND_Y - DINO_H - s.dinoY;
      ctx.fillStyle = "#98C379";
      ctx.fillRect(DINO_X, dy, DINO_W, DINO_H);
      // Dino eye
      ctx.fillStyle = "#111317";
      ctx.fillRect(DINO_X + 18, dy + 6, 4, 4);

      // Obstacles (cacti)
      ctx.fillStyle = "#E06C75";
      for (const ob of s.obstacles) {
        ctx.fillRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./dino-run --offline
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--text-secondary)]">Score: {score}</span>
          <span className="text-[var(--syntax-yellow)]">Best: {best}</span>
        </div>
      </div>

      <div
        onClick={startOrJump}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") startOrJump();
        }}
        className="relative overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[#111317] cursor-pointer select-none"
      >
        <canvas
          ref={canvasRef}
          width={560}
          height={170}
          className="block h-[170px] w-full object-contain"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 font-mono text-center px-4">
            <p className="text-sm font-bold text-white">
              {status === "gameover"
                ? `GAME OVER · Score ${score}`
                : "NO INTERNET DINO RUNNER"}
            </p>
            <p className="mt-1 text-xs text-[#ABB2BF]">
              Tap anywhere or press Space / ↑ to {status === "gameover" ? "play again" : "jump"}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
        <span>Controls: Space / ↑ Arrow / Click or Tap</span>
        <button
          type="button"
          onClick={startOrJump}
          className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-primary)] px-3 py-1 font-bold text-white hover:brightness-110 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          {status === "playing" ? "Jump" : "Start"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. MINI TERMINAL SNAKE GAME                                        */
/* ------------------------------------------------------------------ */
const GRID = 14;
type Point = { x: number; y: number };

function spawnFood(snake: Point[]): Point {
  while (true) {
    const p = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p;
  }
}

function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ]);
  const [food, setFood] = useState<Point>({ x: 10, y: 7 });
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [best, setBest] = useState(0);
  const dirRef = useRef<Point>({ x: 1, y: 0 });

  const resetGame = useCallback(() => {
    const initial = [
      { x: 6, y: 7 },
      { x: 5, y: 7 },
      { x: 4, y: 7 },
    ];
    dirRef.current = { x: 1, y: 0 };
    setSnake(initial);
    setFood(spawnFood(initial));
    setStatus("playing");
  }, []);

  const changeDir = useCallback((dx: number, dy: number) => {
    setStatus((s) => (s === "idle" ? "playing" : s));
    const cur = dirRef.current;
    if (cur.x + dx === 0 && cur.y + dy === 0) return;
    dirRef.current = { x: dx, y: dy };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        e.preventDefault();
        changeDir(0, -1);
      } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
        e.preventDefault();
        changeDir(0, 1);
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        e.preventDefault();
        changeDir(-1, 0);
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        e.preventDefault();
        changeDir(1, 0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [changeDir]);

  useEffect(() => {
    if (status !== "playing") return;
    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const next = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };
        const hitWall =
          next.x < 0 || next.x >= GRID || next.y < 0 || next.y >= GRID;
        const hitSelf = prev.some((seg) => seg.x === next.x && seg.y === next.y);
        if (hitWall || hitSelf) {
          setStatus("gameover");
          setBest((b) => Math.max(b, prev.length - 3));
          return prev;
        }
        const ate = next.x === food.x && next.y === food.y;
        const grown = [next, ...prev];
        if (!ate) {
          grown.pop();
        } else {
          setFood(spawnFood(grown));
        }
        return grown;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [status, food]);

  const score = Math.max(0, snake.length - 3);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./snake --grid=14x14
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--text-secondary)]">Score: {score}</span>
          <span className="text-[var(--syntax-yellow)]">Best: {best}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Grid */}
        <div
          className="relative grid gap-[2px] rounded-[8px] border border-[var(--border-subtle)] bg-[#111317] p-2 shrink-0"
          style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID * GRID }).map((_, i) => {
            const x = i % GRID;
            const y = Math.floor(i / GRID);
            const isHead = snake[0]?.x === x && snake[0]?.y === y;
            const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;
            return (
              <span
                key={i}
                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[2px] ${
                  isHead
                    ? "bg-[#61AFEF]"
                    : isBody
                      ? "bg-[#98C379]"
                      : isFood
                        ? "bg-[#E06C75]"
                        : "bg-[#1E2127]"
                }`}
              />
            );
          })}

          {status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[8px] bg-black/65 font-mono text-center p-3">
              <p className="text-xs sm:text-sm font-bold text-white">
                {status === "gameover" ? `GAME OVER · Score ${score}` : "TERMINAL SNAKE"}
              </p>
              <button
                type="button"
                onClick={resetGame}
                className="mt-2 rounded bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
              >
                {status === "gameover" ? "Play Again" : "Start Game"}
              </button>
            </div>
          )}
        </div>

        {/* Mobile/Desktop Controls */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-mono text-xs text-[var(--text-secondary)] text-center">
            Use Arrow Keys / WASD or tap controls:
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            <span />
            <button
              type="button"
              aria-label="Move Up"
              onClick={() => changeDir(0, -1)}
              className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <span />
            <button
              type="button"
              aria-label="Move Left"
              onClick={() => changeDir(-1, 0)}
              className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Move Down"
              onClick={() => changeDir(0, 1)}
              className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Move Right"
              onClick={() => changeDir(1, 0)}
              className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--bg-backdrop)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. NON-TECH FRIENDLY FUN TRIVIA (MCQ + FILL IN THE BLANK)          */
/* ------------------------------------------------------------------ */
const OPTION_LABELS = ["A", "B", "C", "D"] as const;

function FunTriviaGame() {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [fillValue, setFillValue] = useState("");
  const [streak, setStreak] = useState(0);

  const q = FUN_TRIVIA_QUESTIONS[index];

  const handleMcq = (idx: number) => {
    if (answered) return;
    const right = idx === q.correctIndex;
    setSelectedIdx(idx);
    setAnswered(true);
    setIsCorrect(right);
    setStreak((prev) => (right ? prev + 1 : 0));
  };

  const handleFillSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (answered || !fillValue.trim()) return;
    const normalized = fillValue.trim().toLowerCase();
    const right = (q.acceptedAnswers ?? []).some((ans) => normalized === ans);
    setAnswered(true);
    setIsCorrect(right);
    setStreak((prev) => (right ? prev + 1 : 0));
  };

  const handleNext = () => {
    setAnswered(false);
    setIsCorrect(false);
    setSelectedIdx(null);
    setFillValue("");
    setIndex((prev) => (prev + 1) % FUN_TRIVIA_QUESTIONS.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./fun-trivia --mode={q.type}
        </span>
        <span className="text-[var(--syntax-yellow)]">
          🔥 Streak: {streak} · {index + 1}/{FUN_TRIVIA_QUESTIONS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Question Card */}
        <div className="lg:col-span-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-topbar)] p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="rounded bg-[var(--syntax-blue)]/15 px-2 py-0.5 font-bold text-[var(--syntax-blue)]">
              {q.category}
            </span>
            <span className="text-[var(--text-muted)] uppercase">
              {q.type === "mcq" ? "Multiple Choice" : "Fill in the Blank"}
            </span>
          </div>
          <p className="text-sm sm:text-[15px] font-semibold leading-snug text-[var(--text-primary)]">
            {q.prompt}
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Hint: {q.hint}
          </p>
        </div>

        {/* Interactive Answer Area */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-2.5">
          {q.type === "mcq" && q.options ? (
            q.options.map((opt, idx) => {
              const chosen = selectedIdx === idx;
              const rightOpt = idx === q.correctIndex;
              let cls =
                "border-[var(--border-subtle)] bg-[var(--bg-backdrop)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]";
              if (answered) {
                if (rightOpt) {
                  cls =
                    "border-[var(--syntax-green)] bg-[var(--syntax-green)]/18 text-[var(--text-primary)] font-semibold";
                } else if (chosen) {
                  cls =
                    "border-[var(--syntax-red)] bg-[var(--syntax-red)]/18 text-[var(--text-primary)]";
                } else {
                  cls =
                    "border-[var(--border-subtle)] bg-[var(--bg-backdrop)] text-[var(--text-muted)] opacity-70";
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleMcq(idx)}
                  className={`flex items-center justify-between rounded-[7px] border px-4 py-2.5 text-left font-mono text-xs transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span>
                    <span className="mr-2 font-bold text-[var(--syntax-blue)]">
                      {OPTION_LABELS[idx]}.
                    </span>
                    {opt}
                  </span>
                  {answered && rightOpt && (
                    <span className="font-bold text-[var(--syntax-green)]">✓</span>
                  )}
                </button>
              );
            })
          ) : (
            <form onSubmit={handleFillSubmit} className="space-y-3">
              <input
                type="text"
                disabled={answered}
                value={fillValue}
                onChange={(e) => setFillValue(e.target.value)}
                placeholder="Type your guess here..."
                className="h-11 w-full rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] px-3.5 font-mono text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {!answered && (
                <button
                  type="submit"
                  className="rounded-[7px] bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-bold text-white hover:brightness-110 cursor-pointer"
                >
                  Check Answer →
                </button>
              )}
            </form>
          )}
        </div>
      </div>

      {answered && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] px-4 py-3 font-mono text-xs">
          <p className="text-[var(--text-secondary)]">
            <span
              className={`mr-2 font-bold ${
                isCorrect
                  ? "text-[var(--syntax-green)]"
                  : "text-[var(--syntax-red)]"
              }`}
            >
              {isCorrect ? "[NICE!]" : `[ANSWER: ${q.displayAnswer}]`}
            </span>
            {q.funFact}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 rounded-[6px] bg-[var(--accent-primary)] px-3.5 py-1.5 font-bold text-white hover:brightness-110 cursor-pointer"
          >
            Next Question →
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN INTEGRATED TERMINAL ARCADE SHELL                              */
/* ------------------------------------------------------------------ */
export function TerminalQuiz() {
  const [activeTab, setActiveTab] = useState<ArcadeTab>("dino");

  return (
    <section id="terminal" className="scroll-mt-6 space-y-4">
      <div>
        <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-purple)]">
          04 // INTEGRATED TERMINAL · PLAY &amp; EXPLORE
        </p>
        <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
          Take a Quick Break — Mini Games &amp; Fun Trivia
        </h2>
      </div>

      <div className="overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-sm">
        {/* Interactive Terminal Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 text-xs">
          <div className="flex items-center gap-4 font-mono">
            {(
              [
                { id: "dino", label: "🦕 DINO RUN" },
                { id: "snake", label: "🐍 SNAKE" },
                { id: "trivia", label: "🎯 FUN TRIVIA" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-1 transition-colors cursor-pointer ${
                    active
                      ? "border-b-2 border-[var(--accent-primary)] font-bold text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline font-mono text-[10.5px] text-[var(--text-muted)]">
            Everyone welcome · No coding required
          </span>
        </div>

        {/* Active Arcade Body */}
        <div className="p-4 sm:p-6">
          {activeTab === "dino" && <DinoRunnerGame />}
          {activeTab === "snake" && <SnakeGame />}
          {activeTab === "trivia" && <FunTriviaGame />}
        </div>
      </div>
    </section>
  );
}
