"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Award, BookOpen, FileText } from "lucide-react";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[84vh] items-center justify-center overflow-hidden bg-[#fbfdff] pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
      {/* Subtle sky horizon wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_70%_at_50%_0%,rgba(93,163,245,0.14)_0%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        <div className="relative mx-auto max-w-2xl py-8 text-center">
          {/* Peripheral floating artifacts (spaced wide on desktop, uncluttered) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden lg:flex absolute -left-44 top-2 -rotate-6 items-center gap-2.5 rounded-2xl border border-[#09172e]/10 bg-white px-4 py-3 shadow-[0_14px_34px_-14px_rgba(9,23,46,0.12)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#dff0ff] text-[#2a5e8c]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="font-mono text-xs font-semibold text-[#09172e]">
                CST301
              </p>
              <p className="text-[11px] text-[#5b708e]">Question Papers</p>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hidden lg:flex absolute -left-28 bottom-4 rotate-3 items-center gap-2 rounded-full border border-[#09172e]/10 bg-white px-4 py-2 shadow-[0_12px_28px_-12px_rgba(9,23,46,0.1)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#5da3f5]" />
            <span className="font-mono text-xs text-[#09172e]">
              2019 &amp; 2024 Scheme
            </span>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex absolute -right-44 top-6 rotate-6 items-center gap-2.5 rounded-2xl border border-[#09172e]/10 bg-white px-4 py-3 shadow-[0_14px_34px_-14px_rgba(9,23,46,0.12)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef5fc] text-[#2a5e8c]">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="font-mono text-xs font-semibold text-[#09172e]">
                Syllabus
              </p>
              <p className="text-[11px] text-[#5b708e]">Inline PDF</p>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex absolute -right-28 bottom-2 -rotate-3 items-center gap-2 rounded-2xl bg-[#09172e] px-3.5 py-2 text-white shadow-lg"
          >
            <Award className="h-3.5 w-3.5 text-[#77d4ff]" />
            <span className="font-mono text-xs">120 pts Guide</span>
          </motion.div>

          {/* Calm Hero Copy */}
          <h1 className="text-5xl font-medium tracking-[-0.04em] text-[#09172e] sm:text-6xl lg:text-[4.5rem] leading-[1.04] text-balance">
            Your KTU journey.
            <br />
            <span className="font-serif italic font-normal text-[#2a5e8c]">
              A little less complicated.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#5b708e] sm:text-lg">
            Question papers, syllabus, and activity points—brought together in
            one quiet place for KTU students.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a5e8c]"
            >
              <span>Explore KTUSPOT</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#story"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e]"
            >
              <span>Read the story</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
