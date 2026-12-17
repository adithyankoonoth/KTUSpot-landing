"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FRAGMENTED_STAGES = [
  "Question papers & syllabus scattered across groups",
  "Lab & practical materials lost between batches",
  "Mini-projects & final-year ideas without guidance",
  "Career & internship prep discovered too late",
];

const ECOSYSTEM_PROMISE = [
  "Discoverable academic support right when needed",
  "Useful batch knowledge preserved and passed forward",
  "Built with students who are here today",
  "For the students we may never meet",
];

export function WhyWeExistSection() {
  const [mode, setMode] = useState<"problem" | "ecosystem">("problem");
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-we-exist"
      className="relative overflow-hidden bg-[#071326] py-16 sm:py-32 text-white"
    >
      {/* Subtle Blueprint Grid + Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-navy-grid opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[min(780px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(93,163,245,0.22)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#77d4ff]">
                Why KTUSPOT exists
              </span>
              <h2 className="mt-2.5 sm:mt-3 text-[2rem] font-medium tracking-[-0.035em] text-white sm:text-5xl leading-[1.08] sm:leading-[1.06] text-balance">
                For the students{" "}
                <span className="font-serif italic font-normal text-[#9ad3ff]">
                  we may never meet.
                </span>
              </h2>
              <div className="mt-4 sm:mt-6 space-y-3.5 sm:space-y-4 text-[15px] sm:text-base leading-relaxed text-[#bed2ea]">
                <p>
                  KTUSPOT began with a simple problem experienced as a KTU
                  student: finding question papers was unnecessarily difficult.
                  It is a way to give back to the student community.
                </p>
                <p>
                  But a student&apos;s journey is bigger than one exam. From the
                  first semester, labs, mini-projects, and final-year projects
                  to career preparation—each phase has its own bottlenecks and
                  deserves reliable support.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Fragmentation -> Catalyst Card */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl sm:rounded-[28px] border border-white/12 bg-[#0c1d39]/90 p-5 sm:p-7 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] backdrop-blur-md">
                <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#77d4ff]">
                    {mode === "problem" ? "The Problem" : "What KTUSPOT Is"}
                  </span>
                  <div className="grid w-full grid-cols-2 rounded-full border border-white/15 bg-black/30 p-1 sm:inline-flex sm:w-auto sm:p-0.5">
                    <button
                      type="button"
                      onClick={() => setMode("problem")}
                      className={`min-h-9 rounded-full px-3.5 py-1.5 font-mono text-xs sm:min-h-0 sm:py-1 sm:text-[11px] transition-colors cursor-pointer ${
                        mode === "problem"
                          ? "bg-white text-[#071326] font-semibold"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Fragmented
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("ecosystem")}
                      className={`min-h-9 rounded-full px-3.5 py-1.5 font-mono text-xs sm:min-h-0 sm:py-1 sm:text-[11px] transition-colors cursor-pointer ${
                        mode === "ecosystem"
                          ? "bg-[#5da3f5] text-[#071326] font-semibold"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Connected
                    </button>
                  </div>
                </div>

                {mode === "problem" ? (
                  <div className="mt-5 space-y-2.5">
                    {FRAGMENTED_STAGES.map((line, i) => (
                      <motion.div
                        key={line}
                        initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.05 }}
                        className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-[#dbe8f7]"
                      >
                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{line}</span>
                      </motion.div>
                    ))}
                    <p className="pt-2 text-xs text-[#8ea9ca]">
                      Students spend hours verifying links instead of moving
                      forward—and useful knowledge gets lost between batches.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-2.5">
                    {ECOSYSTEM_PROMISE.map((line, i) => (
                      <motion.div
                        key={line}
                        initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.05 }}
                        className="flex items-start gap-3 rounded-xl border border-[#5da3f5]/25 bg-[#5da3f5]/10 px-4 py-3 text-xs sm:text-sm text-white"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#77d4ff]" />
                        <span>{line}</span>
                      </motion.div>
                    ))}
                    <p className="pt-2 text-xs text-[#9ad3ff]">
                      More than a question-paper website—a growing ecosystem
                      designed around the entire student journey.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Catalyst Manifesto Strip */}
        <Reveal delay={0.14}>
          <div className="mt-12 sm:mt-16 border-t border-white/12 pt-8 sm:pt-10 grid gap-4 sm:gap-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#77d4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                Our Role
              </span>
              <p className="mt-2 font-serif italic text-[1.75rem] sm:text-4xl text-white">
                A catalyst, not the hero.
              </p>
            </div>
            <p className="sm:col-span-7 text-sm sm:text-base leading-relaxed text-[#b8cee8]">
              We don&apos;t build for students—we build with students. We listen
              to their problems, create the foundations they need, and enable
              them to make things happen. We are not here to lead every
              movement; we are here to make movements possible.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
