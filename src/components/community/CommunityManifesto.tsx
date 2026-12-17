"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const THOUGHT_LINES = [
  "I don't know where to start.",
  "I don't know who to build with.",
  "I don't know what comes after exams.",
  "I don't know if I'm already too late.",
];

const TOTAL_CHARS = THOUGHT_LINES.reduce((acc, line) => acc + line.length, 0);
const LINE_STARTS = THOUGHT_LINES.map((_, idx) =>
  THOUGHT_LINES.slice(0, idx).reduce((acc, l) => acc + l.length, 0)
);

export function CommunityManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [typedChars, setTypedChars] = useState(0);
  const [strikeProgress, setStrikeProgress] = useState(0);
  const [resolutionVisible, setResolutionVisible] = useState(false);
  const [climaxPercent, setClimaxPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Subtle ambient glow movement with scroll
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.65, 0.9]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReduced) return;

    // 0.04 -> 0.56: character-by-character typing across all 4 thoughts
    const typePhase = Math.min(1, Math.max(0, (latest - 0.04) / 0.52));
    setTypedChars(Math.round(typePhase * TOTAL_CHARS));

    // 0.56 -> 0.72: sweep strikethrough across the 4 lines
    const strikePhase = Math.min(1, Math.max(0, (latest - 0.56) / 0.16));
    setStrikeProgress(strikePhase);

    // 0.72+: "You're right on time."
    setResolutionVisible(latest >= 0.72);

    // 0.76 -> 0.94: left-to-right wipe for "EXPOSURE IS EVERYTHING."
    const climaxPhase = Math.min(1, Math.max(0, (latest - 0.76) / 0.18));
    setClimaxPercent(Math.round(climaxPhase * 100));
  });

  const effectiveChars = prefersReduced ? TOTAL_CHARS : typedChars;
  const effectiveStrike = prefersReduced ? 1 : strikeProgress;
  const effectiveResolution = prefersReduced ? true : resolutionVisible;
  const effectiveClimax = prefersReduced ? 100 : climaxPercent;

  // Compute rendered characters per line purely from character offsets
  const renderedLines = THOUGHT_LINES.map((line, index) => {
    const startOffset = LINE_STARTS[index];
    const take = Math.min(line.length, Math.max(0, effectiveChars - startOffset));
    const isTypingThisLine =
      effectiveChars > 0 &&
      effectiveChars < TOTAL_CHARS &&
      take < line.length &&
      effectiveChars >= startOffset;

    return {
      text: line.slice(0, take),
      fullLength: line.length,
      isTypingThisLine,
      started: take > 0,
    };
  });

  const isTypingFinished = effectiveChars >= TOTAL_CHARS;

  return (
    <section
      ref={containerRef}
      aria-label="Community Manifesto"
      className={
        prefersReduced
          ? "relative bg-[var(--paper)] py-20 text-[var(--ink)]"
          : "relative h-[240vh] sm:h-[280vh] bg-[var(--paper)] text-[var(--ink)]"
      }
    >
      <div
        className={
          prefersReduced
            ? "mx-auto max-w-[1040px] px-5 sm:px-8"
            : "sticky top-0 flex h-[100dvh] w-full items-center overflow-hidden px-5 pt-20 pb-6 sm:px-8 sm:pt-20 sm:pb-8"
        }
      >
        {/* Subtle Adaptive Grid & Sky Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--line-soft) 1px, transparent 1px), linear-gradient(to bottom, var(--line-soft) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <motion.div
          aria-hidden="true"
          style={{
            opacity: glowOpacity,
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--blue) 18%, transparent) 0%, transparent 72%)",
          }}
          className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[min(760px,100vw)] -translate-x-1/2 rounded-full blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[980px]">
          {/* Terminal-style File Header */}
          <div className="mb-5 sm:mb-8 flex items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
            <span className="min-w-0 truncate font-mono text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] text-[var(--blue)]">
              ~/KTUSPOT/COMMUNITY/THOUGHTS.TXT
            </span>
            <span className="shrink-0 font-mono text-[11px] text-[var(--ink-3)]">
              {prefersReduced
                ? "MANIFESTO"
                : `${Math.min(100, Math.round((effectiveChars / TOTAL_CHARS) * 100))}%`}
            </span>
          </div>

          {/* 4 Sequentially Typed Student Doubts */}
          <div className="space-y-2.5 sm:space-y-4">
            {renderedLines.map((line, i) => {
              // Stagger individual strikethrough slightly per line
              const lineStrike = Math.min(
                1,
                Math.max(0, effectiveStrike * 1.4 - i * 0.12)
              );
              const dimmed = effectiveStrike > 0.2;

              return (
                <div
                  key={THOUGHT_LINES[i]}
                  className="min-h-[1.75rem] sm:min-h-[3.2rem]"
                >
                  <p
                    className={`relative inline-block text-[1.2rem] font-medium tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] leading-[1.22] sm:leading-[1.18] transition-colors duration-300 ${
                      dimmed ? "text-[var(--ink-3)] opacity-55" : "text-[var(--ink)]"
                    }`}
                  >
                    <span>{line.text}</span>
                    {line.isTypingThisLine && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[0.92em] w-[0.48em] translate-y-[0.08em] bg-[var(--blue)]"
                      />
                    )}
                    {isTypingFinished && i === THOUGHT_LINES.length - 1 && effectiveStrike < 0.05 && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[0.92em] w-[0.48em] translate-y-[0.08em] animate-pulse bg-[var(--blue)]"
                      />
                    )}

                    {/* Scroll-driven Strike */}
                    {line.started && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[54%] h-[3px] -translate-y-1/2 rounded-full bg-[var(--blue)]"
                        style={{
                          width: `${lineStrike * 100}%`,
                        }}
                      />
                    )}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Resolution + Climax Wipe */}
          <div className="mt-7 sm:mt-14">
            <p
              className={`text-lg font-medium tracking-tight text-[var(--ink)] sm:text-3xl transition-all duration-500 ${
                effectiveResolution
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              That&apos;s okay. What was missing wasn&apos;t talent.
            </p>

            <div className="mt-3 sm:mt-4 overflow-hidden">
              <p
                className="text-[1.95rem] font-bold tracking-[-0.04em] sm:text-6xl lg:text-[4.6rem] leading-[1.04] sm:leading-[1.02] text-[var(--blue)]"
                style={{
                  clipPath: `inset(0 ${100 - effectiveClimax}% 0 0)`,
                }}
              >
                EXPOSURE IS EVERYTHING.
              </p>
            </div>

            <p
              className={`mt-3 sm:mt-4 max-w-xl text-sm text-[var(--ink-2)] sm:text-base transition-opacity duration-500 ${
                effectiveClimax > 65 ? "opacity-100" : "opacity-0"
              }`}
            >
              A community that builds. A space that exposes KTU students to a
              new perspective—early.
            </p>

            {!prefersReduced && effectiveClimax < 35 && (
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-3)] sm:hidden">
                Scroll slowly to reveal ↓
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
