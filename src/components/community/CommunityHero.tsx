"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function CommunityHero() {
  const [answerState, setAnswerState] = useState<"question" | "answer">("question");

  return (
    <div className="bg-[var(--paper)] text-[var(--ink)]">
      {/* Minimal Futuristic Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--paper)_88%,transparent)] backdrop-blur-xl">
        <nav
          aria-label="Community navigation"
          className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-8"
        >
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-2)] transition-colors hover:bg-[var(--tint)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>KTUSPOT</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2.5">
              <KtuspotLogo size="sm" tone="light" />
              <span className="font-mono text-xs text-[var(--blue)]">
                / Community
              </span>
            </div>
          </div>

          <a
            href={KTUSPOT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--blue)] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[var(--on-blue)] transition-opacity hover:opacity-90"
          >
            <span>Join Community</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      {/* Opening Futuristic Hero with the Cool Question */}
      <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-24 pb-16 px-5 sm:px-8 sm:pb-20">
        {/* Futuristic Grid & Radial Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--line-soft) 1px, transparent 1px), linear-gradient(to bottom, var(--line-soft) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-[460px] w-[min(820px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--blue) 18%, transparent) 0%, transparent 72%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--tint-line)] bg-[var(--tint)] px-4 py-1.5 font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[var(--blue)] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[var(--blue)] animate-pulse" />
            <span>COMMUNITY BY KTUSPOT</span>
          </div>

          {/* The Cool Opening Question */}
          <h1 className="mt-6 sm:mt-8 text-[2.25rem] font-medium tracking-[-0.04em] text-[var(--ink)] sm:text-6xl lg:text-[4.75rem] leading-[1.06] sm:leading-[1.03] text-balance">
            Should we need a name for{" "}
            <span className="font-serif italic font-normal text-[var(--blue)]">
              the community?
            </span>
          </h1>

          {/* Interactive Futuristic Question/Answer Pill */}
          <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4">
            <div className="grid w-full max-w-xs grid-cols-2 rounded-full border border-[var(--line)] bg-[var(--card)] p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:max-w-none">
              <button
                type="button"
                onClick={() => setAnswerState("question")}
                className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  answerState === "question"
                    ? "bg-[var(--blue)] text-[var(--on-blue)] font-semibold"
                    : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                }`}
              >
                Maybe not yet
              </button>
              <button
                type="button"
                onClick={() => setAnswerState("answer")}
                className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  answerState === "answer"
                    ? "bg-[var(--blue)] text-[var(--on-blue)] font-semibold"
                    : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                }`}
              >
                Wait, why?
              </button>
            </div>

            <p className="max-w-lg text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-lg">
              {answerState === "question"
                ? "Before picking a fancy name, we cared about one thing: giving KTU students a space that exposes them to a new perspective—early."
                : "Because what changes a student's life isn't a community label. It's the people you meet, what you build together, and how early you get exposed."}
            </p>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={KTUSPOT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-6 py-2.5 text-sm font-semibold text-[var(--on-blue)] transition-opacity hover:opacity-90"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#manifesto-scroll"
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-[var(--tint-line)] bg-[var(--card)] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--ink)] transition-colors hover:bg-[var(--tint)]"
            >
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5 text-[var(--blue)]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
