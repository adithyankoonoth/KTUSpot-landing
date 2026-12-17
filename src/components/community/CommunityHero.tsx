"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function CommunityHero() {
  const [answerState, setAnswerState] = useState<"question" | "answer">("question");

  return (
    <div className="bg-[#040a16] text-white">
      {/* Minimal Futuristic Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#040a16]/80 backdrop-blur-xl">
        <nav
          aria-label="Community navigation"
          className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-8"
        >
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>KTUSPOT</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2.5">
              <KtuspotLogo size="sm" tone="light" />
              <span className="font-mono text-xs text-[#77d4ff]">
                / Community
              </span>
            </div>
          </div>

          <a
            href={KTUSPOT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#00bcfe] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#040a16] transition-colors hover:bg-[#77d4ff]"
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
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(93,163,245,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(93,163,245,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-[460px] w-[min(820px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,188,254,0.22)_0%,rgba(42,94,140,0.2)_45%,transparent_75%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00bcfe]/35 bg-[#09172e]/85 px-4 py-1.5 font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#77d4ff] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#00bcfe] animate-pulse" />
            <span>COMMUNITY BY KTUSPOT</span>
          </div>

          {/* The Cool Opening Question */}
          <h1 className="mt-6 sm:mt-8 text-[2.25rem] font-medium tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.75rem] leading-[1.06] sm:leading-[1.03] text-balance">
            Should we need a name for{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#dff2fe] to-[#00bcfe] bg-clip-text text-transparent">
              the community?
            </span>
          </h1>

          {/* Interactive Futuristic Question/Answer Pill */}
          <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4">
            <div className="grid w-full max-w-xs grid-cols-2 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md sm:inline-flex sm:w-auto sm:max-w-none">
              <button
                type="button"
                onClick={() => setAnswerState("question")}
                className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  answerState === "question"
                    ? "bg-white text-[#040a16] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Maybe not yet
              </button>
              <button
                type="button"
                onClick={() => setAnswerState("answer")}
                className={`min-h-9 rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  answerState === "answer"
                    ? "bg-[#00bcfe] text-[#040a16] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Wait, why?
              </button>
            </div>

            <p className="max-w-lg text-[15px] leading-relaxed text-[#b7cde8] sm:text-lg">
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
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#040a16] transition-colors hover:bg-[#dff2fe]"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#manifesto-scroll"
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white/85 transition-colors hover:bg-white/10"
            >
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#00bcfe]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
