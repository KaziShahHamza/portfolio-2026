"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

function PixelCat({ flip, sitting }: { flip: boolean; sitting: boolean }) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 12 10"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="1" height="2" fill="#E5A05A" />
      <rect x="6" y="1" width="1" height="2" fill="#E5A05A" />
      <rect x="2" y="3" width="5" height="3" fill="#F2B46D" />
      {sitting ? (
        <>
          <rect x="3" y="6" width="5" height="3" fill="#F2B46D" />
          <rect x="5" y="6" width="1" height="2" fill="#C97A34" />
          <rect x="8" y="7" width="2" height="1" fill="#E5A05A" />
          {/* Closed sleepy eyes */}
          <rect x="3" y="4" width="1" height="1" fill="#8D5524" />
          <rect x="5" y="4" width="1" height="1" fill="#8D5524" />
        </>
      ) : (
        <>
          <rect x="4" y="5" width="5" height="3" fill="#F2B46D" />
          <rect x="5" y="5" width="1" height="2" fill="#C97A34" />
          <rect x="7" y="5" width="1" height="2" fill="#C97A34" />
          <rect x="3" y="4" width="1" height="1" fill="#181A1F" />
          <rect x="5" y="4" width="1" height="1" fill="#181A1F" />
          <rect x="9" y="4" width="1" height="2" fill="#E5A05A" />
          <rect x="10" y="3" width="1" height="2" fill="#E5A05A" />
          <rect x="4" y="8" width="1" height="1" fill="#FFF3E0" />
          <rect x="8" y="8" width="1" height="1" fill="#FFF3E0" />
        </>
      )}
    </svg>
  );
}

function PixelDog({ flip, frame }: { flip: boolean; frame: number }) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 12 10"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="1" height="3" fill="#8D5524" />
      <rect x="3" y="2" width="4" height="3" fill="#D29963" />
      <rect x="1" y="3" width="2" height="2" fill="#E8C39E" />
      <rect x="1" y="3" width="1" height="1" fill="#181A1F" />
      <rect x="4" y="3" width="1" height="1" fill="#181A1F" />
      <rect x="4" y="5" width="5" height="3" fill="#D29963" />
      <rect x="4" y="5" width="1" height="2" fill="#E06C75" />
      {/* Wagging tail */}
      <rect x="9" y={frame === 0 ? 4 : 3} width="2" height="1" fill="#8D5524" />
      {/* Animated legs */}
      <rect x={frame === 0 ? 4 : 5} y="8" width="1" height="1" fill="#8D5524" />
      <rect x={frame === 0 ? 8 : 7} y="8" width="1" height="1" fill="#8D5524" />
    </svg>
  );
}

function PixelBird({ flip, wingUp }: { flip: boolean; wingUp: boolean }) {
  return (
    <svg
      width="18"
      height="14"
      viewBox="0 0 10 8"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      {/* Beak */}
      <rect x="1" y="3" width="1" height="1" fill="#E5C07B" />
      {/* Head & Body */}
      <rect x="2" y="2" width="3" height="3" fill="#61AFEF" />
      <rect x="4" y="3" width="4" height="2" fill="#56B6C2" />
      {/* Eye */}
      <rect x="3" y="3" width="1" height="1" fill="#181A1F" />
      {/* Flapping Wing */}
      {wingUp ? (
        <rect x="4" y="1" width="3" height="2" fill="#61AFEF" />
      ) : (
        <rect x="4" y="5" width="3" height="2" fill="#61AFEF" />
      )}
      {/* Tail */}
      <rect x="8" y="3" width="2" height="1" fill="#007ACC" />
    </svg>
  );
}

function PixelSnake({ flip, frame }: { flip: boolean; frame: number }) {
  return (
    <svg
      width="24"
      height="12"
      viewBox="0 0 14 6"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      {/* Flicking tongue */}
      {frame === 0 && <rect x="0" y="3" width="2" height="1" fill="#E06C75" />}
      {/* Head */}
      <rect x="2" y="2" width="3" height="2" fill="#98C379" />
      <rect x="3" y="2" width="1" height="1" fill="#181A1F" />
      {/* Undulating crawling body */}
      <rect x="5" y={frame === 0 ? 3 : 2} width="3" height="2" fill="#56B6C2" />
      <rect x="8" y={frame === 0 ? 2 : 3} width="3" height="2" fill="#98C379" />
      <rect x="11" y="3" width="2" height="1" fill="#98C379" />
    </svg>
  );
}

/**
 * Tabs Bar Playground (38px height):
 * - 1 Dog playfully chasing & kicking a bouncing ball at its own calm speed
 * - 1 Tiny Blue Bird gliding overhead with flapping wings
 */
function TabsBarPets() {
  const prefersReduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [dogX, setDogX] = useState(18);
  const [dogDir, setDogDir] = useState<1 | -1>(1);
  const [dogPaused, setDogPaused] = useState(0);

  const [ballX, setBallX] = useState(52);
  const [ballVx, setBallVx] = useState(0.5);
  const [ballBounce, setBallBounce] = useState(0);

  const [birdX, setBirdX] = useState(72);
  const [birdDir, setBirdDir] = useState<1 | -1>(-1);
  const [chirp, setChirp] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setTick((t) => t + 1);

      // Bird gliding gently overhead (its own breezy speed: 0.9%/tick)
      setBirdX((bx) => {
        const next = bx + birdDir * 0.9;
        if (next > 92) {
          setBirdDir(-1);
          return 92;
        }
        if (next < 4) {
          setBirdDir(1);
          return 4;
        }
        return next;
      });

      // Ball physics (gentle roll + bounce decay)
      setBallX((bx) => {
        const next = bx + ballVx;
        if (next > 90) {
          setBallVx(-Math.abs(ballVx) * 0.75);
          return 90;
        }
        if (next < 8) {
          setBallVx(Math.abs(ballVx) * 0.75);
          return 8;
        }
        return next;
      });
      setBallVx((v) => (Math.abs(v) < 0.08 ? 0 : v * 0.92));
      setBallBounce((b) => (b > 0 ? Math.max(0, b - 1.5) : 0));

      // Dog chasing & kicking the ball (relaxed speed: 0.65%/tick)
      setDogPaused((p) => {
        if (p > 0) return p - 1;

        setDogX((dx) => {
          const dist = ballX - dx;
          if (Math.abs(dist) < 4.5) {
            // Kick the ball in a playful direction & pause briefly!
            const kickDir = dx > 55 ? -1 : dx < 35 ? 1 : dogDir;
            setBallVx(kickDir * (2.4 + Math.random() * 1.4));
            setBallBounce(8);
            setDogDir(kickDir);
            setDogPaused(5);
            return dx;
          }
          const dir: 1 | -1 = dist > 0 ? 1 : -1;
          setDogDir(dir);
          return Math.max(5, Math.min(88, dx + dir * 0.65));
        });

        return 0;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [prefersReduced, birdDir, ballX, ballVx, dogDir]);

  const handlePlay = () => {
    const newX = Math.floor(15 + Math.random() * 70);
    setBallX(newX);
    setBallVx((Math.random() > 0.5 ? 1 : -1) * 1.8);
    setBallBounce(10);
    setDogPaused(0);
    setChirp(true);
    setTimeout(() => setChirp(false), 800);
  };

  const birdY = 3 + Math.round(Math.sin(tick * 0.45) * 3);

  return (
    <button
      type="button"
      onClick={handlePlay}
      title="Click to toss the ball for Biscuit & make Pip chirp!"
      aria-label="VS Code Pets playground in tabs bar"
      className="relative hidden lg:block h-full flex-1 min-w-[180px] mx-2 overflow-hidden cursor-pointer focus:outline-none"
    >
      {/* Overhead Gliding Bird */}
      <span
        className="absolute transition-all duration-150"
        style={{ left: `${birdX}%`, top: `${birdY}px` }}
      >
        {chirp && (
          <span className="absolute -top-1 -right-2 text-[9px] font-bold text-[#61AFEF]">
            ♪
          </span>
        )}
        <PixelBird flip={birdDir === 1} wingUp={tick % 2 === 0} />
      </span>

      {/* Bouncing Play Ball */}
      <span
        className="absolute h-2 w-2 rounded-full bg-[#E06C75] shadow-sm transition-all duration-150"
        style={{
          left: `${ballX}%`,
          bottom: `${3 + ballBounce}px`,
        }}
        aria-hidden="true"
      />

      {/* Dog Playing with Ball */}
      <span
        className="absolute transition-all duration-150 origin-bottom"
        style={{
          left: `${dogX}%`,
          bottom: dogPaused > 0 ? "5px" : tick % 2 === 0 ? "2px" : "3px",
          transform: "scale(0.92)",
        }}
      >
        {dogPaused > 0 && (
          <span className="absolute -top-3 left-1.5 text-[9px] text-[#E06C75]">
            ♥
          </span>
        )}
        <PixelDog flip={dogDir === 1} frame={tick % 2} />
      </span>
    </button>
  );
}

/**
 * Breadcrumbs Bar Playground (28px height):
 * - 1 Orange Cat leisurely strolling & occasionally sitting for a quick nap (zZ)
 * - 1 Green Snake slowly crawling with an undulating slither
 */
function BreadcrumbsBarPets() {
  const prefersReduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  const [catX, setCatX] = useState(22);
  const [catDir, setCatDir] = useState<1 | -1>(1);
  const [catNapTicks, setCatNapTicks] = useState(0);

  const [snakeX, setSnakeX] = useState(74);
  const [snakeDir, setSnakeDir] = useState<1 | -1>(-1);
  const [petHeart, setPetHeart] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setTick((t) => t + 1);

      // Cat: leisurely pace (0.48%/tick), occasionally sits & naps
      setCatNapTicks((nap) => {
        if (nap > 0) return nap - 1;

        setCatX((cx) => {
          // Small chance to sit & nap when away from edges
          if (cx > 18 && cx < 78 && Math.random() < 0.025) {
            setCatNapTicks(18);
            return cx;
          }
          const nx = cx + catDir * 0.48;
          if (nx > 86) {
            setCatDir(-1);
            return 86;
          }
          if (nx < 6) {
            setCatDir(1);
            return 6;
          }
          return nx;
        });
        return 0;
      });

      // Snake: slow, steady crawl (0.34%/tick)
      setSnakeX((sx) => {
        const nx = sx + snakeDir * 0.34;
        if (nx > 88) {
          setSnakeDir(-1);
          return 88;
        }
        if (nx < 10) {
          setSnakeDir(1);
          return 10;
        }
        return nx;
      });
    }, 170);

    return () => clearInterval(timer);
  }, [prefersReduced, catDir, snakeDir]);

  const handleWakeOrPet = () => {
    setCatNapTicks(0);
    setPetHeart(true);
    setTimeout(() => setPetHeart(false), 750);
  };

  return (
    <button
      type="button"
      onClick={handleWakeOrPet}
      title="Click to pet Pixel the cat or wake them from a nap!"
      aria-label="VS Code Pets playground in breadcrumbs bar"
      className="relative hidden lg:block h-full flex-1 min-w-[180px] ml-6 mr-2 overflow-hidden cursor-pointer focus:outline-none"
    >
      {/* Leisurely Cat (walks & naps) */}
      <span
        className="absolute transition-all duration-150 origin-bottom"
        style={{
          left: `${catX}%`,
          bottom: "2px",
          transform: "scale(0.82)",
        }}
      >
        {catNapTicks > 0 && (
          <span className="absolute -top-3 left-2 font-mono text-[8.5px] text-[var(--syntax-blue)]">
            zZ
          </span>
        )}
        {petHeart && catNapTicks === 0 && (
          <span className="absolute -top-3 left-1.5 text-[9px] text-[#E06C75]">
            ♥
          </span>
        )}
        <PixelCat flip={catDir === 1} sitting={catNapTicks > 0} />
      </span>

      {/* Crawling Snake */}
      <span
        className="absolute transition-all duration-200 origin-bottom"
        style={{
          left: `${snakeX}%`,
          bottom: "2px",
          transform: "scale(0.88)",
        }}
      >
        <PixelSnake flip={snakeDir === 1} frame={tick % 2} />
      </span>
    </button>
  );
}

interface BarPetsTrackProps {
  variant: "tabs" | "breadcrumbs";
}

export function BarPetsTrack({ variant }: BarPetsTrackProps) {
  return variant === "tabs" ? <TabsBarPets /> : <BreadcrumbsBarPets />;
}
