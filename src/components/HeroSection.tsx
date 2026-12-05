"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  FileText,
  Search,
} from "lucide-react";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f6f9fe] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Daylight architectural graph-paper grid & gentle sky horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-daylight-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(85%_90%_at_50%_100%,rgba(93,163,245,0.22)_0%,rgba(223,240,255,0.45)_45%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Composition with Flanking Academic Artifacts (Desktop) */}
        <div className="relative mx-auto max-w-4xl py-4 sm:py-8 lg:py-10 text-center">
          {/* Left Floating Artifact 1 — Question Paper Sheet */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -5 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute -left-8 xl:-left-40 top-2 w-52 xl:w-56 rounded-2xl border border-[#09172e]/14 bg-white p-4 text-left shadow-[0_18px_40px_-14px_rgba(9,23,46,0.16)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2a5e8c]">
                <FileText className="h-3.5 w-3.5" />
                Paper · S5
              </span>
              <span className="rounded-full bg-[#eef5fc] px-2 py-0.5 font-mono text-[10px] text-[#09172e]">
                NOV 2024
              </span>
            </div>
            <p className="mt-2.5 font-mono text-xs font-bold text-[#09172e]">
              CST301
            </p>
            <p className="mt-0.5 text-xs text-[#475b78] leading-snug">
              Formal Languages &amp; Automata Theory
            </p>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-[#2a5e8c]">
              <span className="rounded bg-[#dff0ff] px-1.5 py-0.5">ZIP</span>
              <span className="rounded bg-[#eef5fc] px-1.5 py-0.5">
                Merged PDF
              </span>
            </div>
          </motion.div>

          {/* Left Floating Artifact 2 — Search Pill */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 3 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex absolute -left-4 xl:-left-32 bottom-8 items-center gap-2.5 rounded-full border border-[#09172e]/14 bg-white px-4 py-2.5 shadow-[0_14px_32px_-12px_rgba(9,23,46,0.16)]"
          >
            <Search className="h-3.5 w-3.5 text-[#2a5e8c]" />
            <span className="font-mono text-xs text-[#09172e]">
              Try &apos;CST201&apos;
            </span>
            <span className="rounded-full bg-[#5da3f5]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1b4f9c]">
              2019 · 2024
            </span>
          </motion.div>

          {/* Right Floating Artifact 1 — Syllabus Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 24, rotate: 6 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute -right-8 xl:-right-40 top-6 w-52 xl:w-56 rounded-2xl border border-[#09172e]/14 bg-white p-4 text-left shadow-[0_18px_40px_-14px_rgba(9,23,46,0.16)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2a5e8c]">
                <BookOpen className="h-3.5 w-3.5" />
                Syllabus
              </span>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-mono text-[10px] text-emerald-700">
                Inline PDF
              </span>
            </div>
            <p className="mt-2.5 font-mono text-xs font-bold text-[#09172e]">
              2019 &amp; 2024 Scheme
            </p>
            <p className="mt-0.5 text-xs text-[#475b78] leading-snug">
              Official course outlines right next to the papers.
            </p>
          </motion.div>

          {/* Right Floating Artifact 2 — Activity Points */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex absolute -right-4 xl:-right-32 bottom-6 items-center gap-2.5 rounded-2xl border border-[#09172e]/14 bg-[#09172e] px-4 py-2.5 text-white shadow-[0_16px_34px_-12px_rgba(9,23,46,0.3)]"
          >
            <Award className="h-4 w-4 text-[#77d4ff]" />
            <div className="text-left">
              <p className="font-mono text-[11px] font-bold leading-none">
                120 PTS
              </p>
              <p className="mt-0.5 text-[10px] text-white/75 leading-none">
                2024 Activity Guide
              </p>
            </div>
          </motion.div>

          {/* Center Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2a5e8c]/25 bg-white px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#5da3f5]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#2a5e8c]">
              BUILT FOR THE KTU COMMUNITY
            </span>
          </div>

          {/* Oversized Mixed Editorial Serif + Sans Headline */}
          <h1 className="mt-7 text-5xl font-bold tracking-tight text-[#09172e] sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.02]">
            Your KTU journey.
            <br />
            <span className="font-serif italic font-normal text-[#2a5e8c] text-[1.06em]">
              A little{" "}
              <span className="relative inline-block px-2">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 top-2 z-0 -rotate-1 rounded-lg bg-[#cfe7ff]"
                />
                <span className="relative z-10">less complicated.</span>
              </span>
            </span>
          </h1>

          {/* Supporting Narrative Copy */}
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#475b78] sm:text-lg">
            From question papers and syllabus to activity points and study
            resources, KTUSPOT brings the things every KTU student needs closer
            together.
          </p>

          {/* Dual CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#09172e] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(9,23,46,0.38)] transition-all hover:bg-[#2a5e8c] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore KTUSPOT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#problem"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-dashed border-[#09172e]/30 bg-white/80 px-6 py-3 text-sm font-semibold text-[#09172e] transition-colors hover:border-[#2a5e8c] hover:bg-white"
            >
              <span>Discover what we do</span>
              <ArrowDown className="h-4 w-4 text-[#2a5e8c]" />
            </a>
          </div>

          {/* Mobile / Tablet Compact Artifact Strip (replaces floating edges cleanly on <lg) */}
          <div className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4 lg:hidden">
            {[
              { tag: "PYQs", label: "CST301 · NOV 2024" },
              { tag: "SYLLABUS", label: "2019 & 2024 Scheme" },
              { tag: "POINTS", label: "120 pts Guide" },
              { tag: "FREE", label: "No login needed" },
            ].map((item) => (
              <div
                key={item.tag}
                className="rounded-xl border border-[#09172e]/12 bg-white px-3.5 py-2.5 shadow-sm"
              >
                <span className="font-mono text-[10px] font-semibold text-[#2a5e8c]">
                  {item.tag}
                </span>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#09172e]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-14 flex justify-center"
          >
            <a
              href="#problem"
              className="inline-flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#536885] transition-colors hover:text-[#09172e]"
            >
              <span>Scroll to begin</span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-7 w-4 items-start justify-center rounded-full border border-[#09172e]/25 p-1"
              >
                <span className="h-1.5 w-1 rounded-full bg-[#2a5e8c]" />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
