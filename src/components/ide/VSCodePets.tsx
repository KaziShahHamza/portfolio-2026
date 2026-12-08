"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface PetEntity {
  id: string;
  kind: "cat" | "dog";
  name: string;
  x: number; // percentage 6..88
  dir: 1 | -1;
  speed: number;
  jumping: boolean;
  heart: boolean;
}

function PixelCat({ flip }: { flip: boolean }) {
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 12 10"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      {/* Ears */}
      <rect x="2" y="1" width="1" height="2" fill="#E5A05A" />
      <rect x="6" y="1" width="1" height="2" fill="#E5A05A" />
      {/* Head & Body */}
      <rect x="2" y="3" width="5" height="3" fill="#F2B46D" />
      <rect x="4" y="5" width="5" height="3" fill="#F2B46D" />
      {/* Stripes */}
      <rect x="5" y="5" width="1" height="2" fill="#C97A34" />
      <rect x="7" y="5" width="1" height="2" fill="#C97A34" />
      {/* Eyes */}
      <rect x="3" y="4" width="1" height="1" fill="#181A1F" />
      <rect x="5" y="4" width="1" height="1" fill="#181A1F" />
      {/* Tail */}
      <rect x="9" y="4" width="1" height="2" fill="#E5A05A" />
      <rect x="10" y="3" width="1" height="2" fill="#E5A05A" />
      {/* Paws */}
      <rect x="4" y="8" width="1" height="1" fill="#FFF3E0" />
      <rect x="8" y="8" width="1" height="1" fill="#FFF3E0" />
    </svg>
  );
}

function PixelDog({ flip }: { flip: boolean }) {
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 12 10"
      style={{
        imageRendering: "pixelated",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      {/* Floppy Ear */}
      <rect x="2" y="2" width="1" height="3" fill="#8D5524" />
      {/* Head */}
      <rect x="3" y="2" width="4" height="3" fill="#D29963" />
      {/* Snout */}
      <rect x="1" y="3" width="2" height="2" fill="#E8C39E" />
      <rect x="1" y="3" width="1" height="1" fill="#181A1F" />
      {/* Eye */}
      <rect x="4" y="3" width="1" height="1" fill="#181A1F" />
      {/* Body */}
      <rect x="4" y="5" width="5" height="3" fill="#D29963" />
      {/* Collar */}
      <rect x="4" y="5" width="1" height="2" fill="#E06C75" />
      {/* Tail */}
      <rect x="9" y="4" width="2" height="1" fill="#8D5524" />
      {/* Legs */}
      <rect x="4" y="8" width="1" height="1" fill="#8D5524" />
      <rect x="8" y="8" width="1" height="1" fill="#8D5524" />
    </svg>
  );
}

/**
 * Interactive vscode-pets playground for the File Explorer sidebar.
 */
export function VSCodePetsPanel() {
  const prefersReduced = useReducedMotion();
  const [pets, setPets] = useState<PetEntity[]>([
    {
      id: "cat",
      kind: "cat",
      name: "Pixel",
      x: 20,
      dir: 1,
      speed: 1.4,
      jumping: false,
      heart: false,
    },
    {
      id: "dog",
      kind: "dog",
      name: "Biscuit",
      x: 68,
      dir: -1,
      speed: 1.15,
      jumping: false,
      heart: false,
    },
  ]);
  const [ballX, setBallX] = useState<number | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 2);
      setPets((prev) =>
        prev.map((pet) => {
          let targetDir = pet.dir;
          if (ballX !== null) {
            if (Math.abs(ballX - pet.x) < 4) {
              setBallX(null);
            } else {
              targetDir = ballX > pet.x ? 1 : -1;
            }
          }

          let nextX = pet.x + targetDir * (ballX !== null ? pet.speed * 1.7 : pet.speed);
          if (nextX > 84) {
            nextX = 84;
            targetDir = -1;
          } else if (nextX < 6) {
            nextX = 6;
            targetDir = 1;
          }

          return {
            ...pet,
            x: nextX,
            dir: targetDir,
          };
        })
      );
    }, 180);

    return () => clearInterval(timer);
  }, [prefersReduced, ballX]);

  const handlePetClick = (id: string) => {
    setPets((prev) =>
      prev.map((p) => (p.id === id ? { ...p, jumping: true, heart: true } : p))
    );
    setTimeout(() => {
      setPets((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, jumping: false, heart: false } : p
        )
      );
    }, 750);
  };

  const throwBall = () => {
    setBallX(Math.floor(15 + Math.random() * 70));
  };

  return (
    <div className="px-3 py-2.5">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
        <span className="text-[var(--text-muted)]">Pixel &amp; Biscuit</span>
        <button
          type="button"
          onClick={throwBall}
          className="rounded border border-[var(--border-strong)] bg-[var(--bg-editor)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[var(--syntax-blue)] hover:border-[var(--accent-primary)] cursor-pointer"
        >
          Throw Ball 🎾
        </button>
      </div>

      {/* Playground Stage */}
      <div
        onClick={throwBall}
        title="Click to throw ball or click a pet to pet them!"
        className="relative h-14 w-full overflow-hidden rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-topbar)] cursor-pointer"
      >
        {/* Floor grass/desk strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-2 bg-[#2C5E3B]/60 border-t border-[#98C379]/40"
          aria-hidden="true"
        />

        {/* Yarn Ball */}
        {ballX !== null && (
          <span
            className="absolute bottom-2 h-2.5 w-2.5 rounded-full bg-[#E06C75] shadow-sm transition-all duration-150"
            style={{ left: `${ballX}%` }}
            aria-hidden="true"
          />
        )}

        {/* Pets */}
        {pets.map((pet) => (
          <button
            key={pet.id}
            type="button"
            title={`Pet ${pet.name}!`}
            onClick={(e) => {
              e.stopPropagation();
              handlePetClick(pet.id);
            }}
            style={{
              left: `${pet.x}%`,
              bottom: pet.jumping ? "18px" : step === 0 ? "6px" : "8px",
            }}
            className="absolute transition-all duration-150 cursor-pointer focus:outline-none"
          >
            {pet.heart && (
              <span className="absolute -top-3.5 left-1.5 text-[10px] text-[#E06C75] animate-bounce">
                ♥
              </span>
            )}
            {pet.kind === "cat" ? (
              <PixelCat flip={pet.dir === 1} />
            ) : (
              <PixelDog flip={pet.dir === 1} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Compact pet duo strolling along the center of the bottom VS Code Status Bar.
 */
export function StatusBarPets() {
  const prefersReduced = useReducedMotion();
  const [catX, setCatX] = useState(12);
  const [catDir, setCatDir] = useState<1 | -1>(1);
  const [dogX, setDogX] = useState(74);
  const [dogDir, setDogDir] = useState<1 | -1>(-1);
  const [heart, setHeart] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setCatX((x) => {
        const nx = x + catDir * 2.2;
        if (nx > 82) {
          setCatDir(-1);
          return 82;
        }
        if (nx < 6) {
          setCatDir(1);
          return 6;
        }
        return nx;
      });
      setDogX((x) => {
        const nx = x + dogDir * 1.7;
        if (nx > 86) {
          setDogDir(-1);
          return 86;
        }
        if (nx < 10) {
          setDogDir(1);
          return 10;
        }
        return nx;
      });
    }, 220);

    return () => clearInterval(timer);
  }, [prefersReduced, catDir, dogDir]);

  const handleTap = () => {
    setHeart(true);
    setTimeout(() => setHeart(false), 700);
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      title="VS Code Pets — click to say hi!"
      className="relative hidden md:block h-full flex-1 max-w-[260px] mx-4 overflow-hidden cursor-pointer focus:outline-none"
    >
      <span
        className="absolute bottom-[1px] transition-all duration-200 scale-75 origin-bottom"
        style={{ left: `${catX}%` }}
      >
        <PixelCat flip={catDir === 1} />
      </span>
      <span
        className="absolute bottom-[1px] transition-all duration-200 scale-75 origin-bottom"
        style={{ left: `${dogX}%` }}
      >
        <PixelDog flip={dogDir === 1} />
      </span>
      {heart && (
        <span className="absolute left-1/2 top-0.5 -translate-x-1/2 text-[10px] font-bold text-white">
          ♥
        </span>
      )}
    </button>
  );
}
