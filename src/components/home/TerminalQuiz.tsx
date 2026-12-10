"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from "lucide-react";
import { FUN_TRIVIA_QUESTIONS } from "@/data/quiz";

type ArcadeTab = "dino" | "snake" | "tictactoe" | "trivia";

/* ------------------------------------------------------------------ */
/* 1. WIDE & RELAXED DINO RUNNER (NO-INTERNET STYLE)                  */
/* ------------------------------------------------------------------ */
function DinoRunnerGame() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const isLightRef = useRef(isLight);
  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(960);
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const stateRef = useRef({
    running: false,
    dinoY: 0,
    vy: 0,
    obstacles: [] as { x: number; w: number; h: number }[],
    speed: 3.4,
    ticks: 0,
    score: 0,
  });

  const startOrJump = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) {
      s.running = true;
      s.dinoY = 0;
      s.vy = 0;
      s.obstacles = [{ x: widthRef.current + 24, w: 20, h: 32 }];
      s.speed = 3.4;
      s.ticks = 0;
      s.score = 0;
      setScore(0);
      setStatus("playing");
      return;
    }
    if (s.dinoY === 0) {
      s.vy = 10.2;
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
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const H = 190;
    const GROUND_Y = 156;
    const DINO_W = 28;
    const DINO_H = 34;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const logicalW = Math.max(260, Math.floor(rect.width));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      widthRef.current = logicalW;
      canvas.width = Math.floor(logicalW * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    const ro = new ResizeObserver(syncCanvasSize);
    ro.observe(container);

    const drawFrame = () => {
      const s = stateRef.current;
      const W = widthRef.current;
      const DINO_X = Math.min(72, Math.max(26, Math.floor(W * 0.12)));

      if (s.running) {
        s.ticks += 1;
        s.vy -= 0.46;
        s.dinoY = Math.max(0, s.dinoY + s.vy);
        if (s.dinoY === 0) s.vy = 0;

        s.speed = Math.min(6.2, 3.4 + s.ticks * 0.0008);

        for (const ob of s.obstacles) {
          ob.x -= s.speed;
        }
        s.obstacles = s.obstacles.filter((ob) => ob.x + ob.w > -10);

        const last = s.obstacles[s.obstacles.length - 1];
        const minGap = Math.min(290, Math.max(175, W * 0.55));
        const randGap = Math.min(210, Math.max(90, W * 0.35));
        if (!last || last.x < W - (minGap + Math.random() * randGap)) {
          s.obstacles.push({
            x: W + 24,
            w: 18 + Math.floor(Math.random() * 10),
            h: 26 + Math.floor(Math.random() * 16),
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
          s.score += 0.14;
          if (s.ticks % 4 === 0) {
            setScore(Math.floor(s.score));
          }
        }
      }

      // Render full-width scenic pixel-art track (theme-aware)
      const light = isLightRef.current;
      ctx.clearRect(0, 0, W, H);

      // 1. Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      if (light) {
        sky.addColorStop(0, "#E0F2FE");
        sky.addColorStop(1, "#F8FAFC");
      } else {
        sky.addColorStop(0, "#0F172A");
        sky.addColorStop(1, "#181A1F");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2. Sun (Light) or Moon & Stars (Dark)
      const celestialX = Math.max(W - 56, W * 0.86);
      if (light) {
        ctx.fillStyle = "#FDE047";
        ctx.beginPath();
        ctx.arc(celestialX, 38, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(253, 224, 71, 0.25)";
        ctx.beginPath();
        ctx.arc(celestialX, 38, 24, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#E5C07B";
        ctx.beginPath();
        ctx.arc(celestialX, 38, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0F172A";
        ctx.beginPath();
        ctx.arc(celestialX + 6, 34, 11, 0, Math.PI * 2);
        ctx.fill();

        // Twinkling stars (responsive positions)
        ctx.fillStyle = "#94A3B8";
        for (const [rx, sy] of [
          [0.12, 24],
          [0.28, 42],
          [0.44, 18],
          [0.62, 36],
          [0.76, 22],
          [0.85, 52],
        ]) {
          ctx.fillRect(Math.floor(W * rx), sy, 2, 2);
        }
      }

      // 3. Drifting Puffy Pixel Clouds
      const cloudOffset = (s.ticks * 0.4) % (W + 120);
      ctx.fillStyle = light ? "#FFFFFF" : "#252B37";
      for (const [rx, cy] of [
        [0.2, 38],
        [0.54, 54],
        [0.86, 32],
      ]) {
        const x = ((W * rx - cloudOffset + W + 120) % (W + 120)) - 60;
        ctx.fillRect(x, cy, 44, 10);
        ctx.fillRect(x + 8, cy - 6, 26, 8);
      }

      // 4. Distant Parallax Hills
      ctx.fillStyle = light ? "#E2E8F0" : "#1E2430";
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.quadraticCurveTo(W * 0.2, GROUND_Y - 34, W * 0.4, GROUND_Y);
      ctx.quadraticCurveTo(W * 0.64, GROUND_Y - 42, W * 0.86, GROUND_Y);
      ctx.quadraticCurveTo(W * 0.94, GROUND_Y - 20, W, GROUND_Y);
      ctx.fill();

      // 5. Ground Fill + Horizon Line + Scrolling Pebbles
      ctx.fillStyle = light ? "#F1F5F9" : "#111317";
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.strokeStyle = light ? "#94A3B8" : "#3E4451";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      const pebbleShift = (s.ticks * s.speed) % 48;
      ctx.fillStyle = light ? "#CBD5E1" : "#2B303B";
      for (let gx = -pebbleShift; gx < W; gx += 48) {
        ctx.fillRect(gx, GROUND_Y + 8, 12, 2);
        ctx.fillRect(gx + 22, GROUND_Y + 15, 6, 2);
      }

      // 6. Pixel-Art T-Rex Dino (with 2-frame running legs!)
      const dy = GROUND_Y - DINO_H - s.dinoY;
      const dinoColor = light ? "#15803D" : "#98C379";
      const legFrame = s.dinoY > 0 ? 0 : Math.floor(s.ticks / 6) % 2;
      ctx.fillStyle = dinoColor;
      // Head & Snout
      ctx.fillRect(DINO_X + 10, dy, 18, 12);
      ctx.fillRect(DINO_X + 22, dy + 8, 6, 4);
      // Neck & Torso
      ctx.fillRect(DINO_X + 8, dy + 11, 13, 14);
      // Tail
      ctx.fillRect(DINO_X + 2, dy + 15, 7, 6);
      ctx.fillRect(DINO_X, dy + 12, 4, 5);
      // Tiny Arm
      ctx.fillRect(DINO_X + 21, dy + 15, 5, 3);
      // Eye
      ctx.fillStyle = light ? "#FFFFFF" : "#111317";
      ctx.fillRect(DINO_X + 19, dy + 3, 3, 3);
      // Animated Legs
      ctx.fillStyle = dinoColor;
      if (legFrame === 0) {
        ctx.fillRect(DINO_X + 9, dy + 25, 4, 9);
        ctx.fillRect(DINO_X + 16, dy + 25, 4, 6);
      } else {
        ctx.fillRect(DINO_X + 9, dy + 25, 4, 6);
        ctx.fillRect(DINO_X + 16, dy + 25, 4, 9);
      }

      // 7. Pixel-Art Branching Cacti Obstacles
      const cactusColor = light ? "#DC2626" : "#E06C75";
      const cactusHighlight = light ? "#EF4444" : "#F08C94";
      for (const ob of s.obstacles) {
        const top = GROUND_Y - ob.h;
        const trunkW = Math.max(8, Math.floor(ob.w * 0.45));
        const trunkX = ob.x + Math.floor((ob.w - trunkW) / 2);

        ctx.fillStyle = cactusColor;
        // Main stem
        ctx.fillRect(trunkX, top, trunkW, ob.h);
        // Left arm
        ctx.fillRect(ob.x, top + 8, trunkX - ob.x + 2, 4);
        ctx.fillRect(ob.x, top + 4, 4, 8);
        // Right arm
        ctx.fillRect(trunkX + trunkW - 2, top + 12, ob.x + ob.w - (trunkX + trunkW) + 2, 4);
        ctx.fillRect(ob.x + ob.w - 4, top + 7, 4, 9);
        // Subtle vertical highlight
        ctx.fillStyle = cactusHighlight;
        ctx.fillRect(trunkX + 2, top + 2, 2, ob.h - 4);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./dino-run --wide --chill
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--text-secondary)]">Score: {score}</span>
          <span className="text-[var(--syntax-yellow)]">Best: {best}</span>
        </div>
      </div>

      <div
        ref={containerRef}
        onClick={startOrJump}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") startOrJump();
        }}
        className="relative overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[#F8FAFC] dark:bg-[#111317] cursor-pointer select-none"
      >
        <canvas
          ref={canvasRef}
          className="block h-[190px] w-full"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 dark:bg-black/55 font-mono text-center px-4">
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {status === "gameover"
                ? `GAME OVER · Score ${score}`
                : "NO INTERNET DINO RUNNER"}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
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
/* 2. WIDER & SLOWER TERMINAL SNAKE GAME (SMALLER SQUARES)            */
/* ------------------------------------------------------------------ */
const SNAKE_COLS = 30;
const SNAKE_ROWS = 14;
type Point = { x: number; y: number };

function spawnFood(snake: Point[]): Point {
  while (true) {
    const p = {
      x: Math.floor(Math.random() * SNAKE_COLS),
      y: Math.floor(Math.random() * SNAKE_ROWS),
    };
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p;
  }
}

function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 8, y: 6 },
    { x: 7, y: 6 },
    { x: 6, y: 6 },
  ]);
  const [food, setFood] = useState<Point>({ x: 16, y: 6 });
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [best, setBest] = useState(0);
  const dirRef = useRef<Point>({ x: 1, y: 0 });

  const resetGame = useCallback(() => {
    const initial = [
      { x: 8, y: 6 },
      { x: 7, y: 6 },
      { x: 6, y: 6 },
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
          next.x < 0 ||
          next.x >= SNAKE_COLS ||
          next.y < 0 ||
          next.y >= SNAKE_ROWS;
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
    }, 210);
    return () => clearInterval(interval);
  }, [status, food]);

  const score = Math.max(0, snake.length - 3);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./snake --grid={SNAKE_COLS}x{SNAKE_ROWS} --chill
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--text-secondary)]">Score: {score}</span>
          <span className="text-[var(--syntax-yellow)]">Best: {best}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-5">
        {/* Wider Rectangular Grid */}
        <div className="w-full flex-1 overflow-x-auto">
          <div
            className="relative grid w-full max-w-[740px] gap-[2px] rounded-[8px] border border-[var(--border-subtle)] bg-[#F1F5F9] dark:bg-[#111317] p-2"
            style={{
              gridTemplateColumns: `repeat(${SNAKE_COLS}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: SNAKE_COLS * SNAKE_ROWS }).map((_, i) => {
              const x = i % SNAKE_COLS;
              const y = Math.floor(i / SNAKE_COLS);
              const isHead = snake[0]?.x === x && snake[0]?.y === y;
              const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
              const isFood = food.x === x && food.y === y;
              return (
                <span
                  key={i}
                  className={`aspect-square w-full ${
                    isHead
                      ? "rounded-[3px] bg-[#007ACC] dark:bg-[#61AFEF]"
                      : isBody
                        ? "rounded-[2px] bg-[#16A34A] dark:bg-[#98C379]"
                        : isFood
                          ? "rounded-full bg-[#DC2626] dark:bg-[#E06C75]"
                          : "rounded-[2px] bg-[#E2E8F0] dark:bg-[#1E2127]"
                  }`}
                />
              );
            })}

            {status !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[8px] bg-white/80 dark:bg-black/65 font-mono text-center p-3">
                <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {status === "gameover"
                    ? `GAME OVER · Score ${score}`
                    : "TERMINAL SNAKE"}
                </p>
                <button
                  type="button"
                  onClick={resetGame}
                  className="mt-2 rounded bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
                >
                  {status === "gameover" ? "Play Again" : "Start Game"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Compact Controls */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <p className="font-mono text-[11px] text-[var(--text-secondary)] text-center">
            Arrow Keys / WASD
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
/* 3. TIC-TAC-TOE (YOU VS FRIENDLY BOT)                               */
/* ------------------------------------------------------------------ */
type Cell = "X" | "O" | null;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

function checkWinner(board: Cell[]): { winner: "X" | "O" | "draw" | null; line: number[] } {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: "draw", line: [] };
  }
  return { winner: null, line: [] };
}

function pickBotMove(board: Cell[]): number {
  const empty = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // 1. Take winning move if available
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = "O";
    if (checkWinner(copy).winner === "O") return idx;
  }
  // 2. Block player's immediate win
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = "X";
    if (checkWinner(copy).winner === "X") return idx;
  }
  // 3. Friendly random choice (beatable & fun!)
  return empty[Math.floor(Math.random() * empty.length)];
}

function TicTacToeGame() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [scores, setScores] = useState({ you: 0, draws: 0, bot: 0 });

  const { winner, line } = checkWinner(board);

  const handleCellClick = (idx: number) => {
    if (board[idx] !== null || winner !== null) return;

    const afterPlayer = [...board];
    afterPlayer[idx] = "X";
    const playerResult = checkWinner(afterPlayer);

    if (playerResult.winner) {
      setBoard(afterPlayer);
      if (playerResult.winner === "X") {
        setScores((s) => ({ ...s, you: s.you + 1 }));
      } else if (playerResult.winner === "draw") {
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
      }
      return;
    }

    const botIdx = pickBotMove(afterPlayer);
    if (botIdx !== -1) {
      afterPlayer[botIdx] = "O";
      const botResult = checkWinner(afterPlayer);
      if (botResult.winner === "O") {
        setScores((s) => ({ ...s, bot: s.bot + 1 }));
      } else if (botResult.winner === "draw") {
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
      }
    }
    setBoard(afterPlayer);
  };

  const resetBoard = () => setBoard(Array(9).fill(null));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./tic-tac-toe --vs-bot
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[var(--syntax-blue)]">You (X): {scores.you}</span>
          <span className="text-[var(--text-muted)]">Draws: {scores.draws}</span>
          <span className="text-[var(--syntax-red)]">Bot (O): {scores.bot}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="grid grid-cols-3 gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3">
          {board.map((cell, idx) => {
            const isWinningCell = line.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                aria-label={`Cell ${idx + 1}`}
                className={`flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-[6px] border font-mono text-2xl font-extrabold transition-all cursor-pointer ${
                  isWinningCell
                    ? "border-[var(--syntax-green)] bg-[var(--syntax-green)]/20"
                    : "border-[var(--border-strong)] bg-[var(--bg-editor)] hover:border-[var(--accent-primary)]"
                } ${
                  cell === "X"
                    ? "text-[var(--syntax-blue)]"
                    : "text-[var(--syntax-red)]"
                }`}
              >
                {cell}
              </button>
            );
          })}
        </div>

        <div className="space-y-3 text-center sm:text-left font-mono">
          <p className="text-sm font-bold text-[var(--text-primary)]">
            {winner === "X"
              ? "🎉 You Win!"
              : winner === "O"
                ? "🤖 Bot Wins!"
                : winner === "draw"
                  ? "🤝 It's a Draw!"
                  : "Your turn — click any square!"}
          </p>
          <p className="text-xs text-[var(--text-secondary)] max-w-xs">
            Play as <span className="text-[var(--syntax-blue)] font-bold">X</span> against a friendly bot (<span className="text-[var(--syntax-red)] font-bold">O</span>).
          </p>
          <button
            type="button"
            onClick={resetBoard}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Round
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. NON-TECH FRIENDLY FUN TRIVIA (MCQ ONLY)                         */
/* ------------------------------------------------------------------ */
const OPTION_LABELS = ["A", "B", "C", "D"] as const;

function FunTriviaGame() {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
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

  const handleNext = () => {
    setAnswered(false);
    setIsCorrect(false);
    setSelectedIdx(null);
    setIndex((prev) => (prev + 1) % FUN_TRIVIA_QUESTIONS.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="text-[var(--syntax-green)]">
          kazi@pop-os:~/arcade$ ./fun-trivia --mode=mcq
        </span>
        <span className="text-[var(--syntax-yellow)]">
          🔥 Streak: {streak} · {index + 1}/{FUN_TRIVIA_QUESTIONS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-topbar)] p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="rounded bg-[var(--syntax-blue)]/15 px-2 py-0.5 font-bold text-[var(--syntax-blue)]">
              {q.category}
            </span>
            <span className="text-[var(--text-muted)] uppercase">
              Multiple Choice
            </span>
          </div>
          <p className="text-sm sm:text-[15px] font-semibold leading-snug text-[var(--text-primary)]">
            {q.prompt}
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Hint: {q.hint}
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center gap-2.5">
          {q.options.map((opt, idx) => {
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
          })}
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
              {isCorrect ? "[NICE!]" : `[ANSWER: ${q.options[q.correctIndex]}]`}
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
  const [activeTab, setActiveTab] = useState<ArcadeTab>("tictactoe");

  return (
    <section id="terminal" className="scroll-mt-6 space-y-4">
      <div>
        <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-purple)]">
          02 // INTEGRATED TERMINAL · PLAY &amp; EXPLORE
        </p>
        <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
          Play Mini Games &amp; Fun Trivia
        </h2>
      </div>

      <div className="overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-editor)] shadow-sm">
        {/* Interactive Terminal Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-section-header)] px-4 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-4 font-mono">
            {(
              [
                { id: "tictactoe", label: "❌ TIC-TAC-TOE" },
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
          {activeTab === "tictactoe" && <TicTacToeGame />}
          {activeTab === "trivia" && <FunTriviaGame />}
        </div>
      </div>
    </section>
  );
}
