"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

const CHAPTER_CHIPS = [
  { id: "expose", num: "01", label: "EXPOSE" },
  { id: "connect", num: "02", label: "CONNECT" },
  { id: "build", num: "03", label: "BUILD" },
  { id: "grow", num: "04", label: "GROW" },
];

const CAMPUS_NODES = [
  "S1 · Freshers",
  "CSE & AI",
  "ECE & EEE",
  "ME & CE",
  "Student Builders",
  "Hackathon Teams",
  "First-Time Coders",
  "Campus Leads",
];

export function CommunityChapters() {
  const prefersReduced = useReducedMotion();
  const [youJoined, setYouJoined] = useState(false);

  return (
    <div className="bg-[var(--paper)] text-[var(--ink)]">
      {/* BRIDGE: SO HOW WE SOLVE THIS AT KTUSPOT? */}
      <section className="relative overflow-hidden border-y border-[var(--line-soft)] bg-[var(--sunk)] py-20 sm:py-36 text-center">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--blue)]">
              The Shift
            </p>
            <h2 className="mt-3 sm:mt-4 text-[2.1rem] font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-6xl lg:text-[4.25rem] leading-[1.06] sm:leading-[1.04] text-balance">
              So how we solve this at{" "}
              <span className="font-serif italic font-normal text-[var(--blue)]">
                KTUSPOT?
              </span>
            </h2>
            <p className="mx-auto mt-4 sm:mt-5 max-w-lg text-[15px] text-[var(--ink-2)] sm:text-lg">
              Four things on repeat—starting from Semester 1, across every KTU
              campus.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-7 sm:mt-9 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
              {CHAPTER_CHIPS.map((chip) => (
                <a
                  key={chip.id}
                  href={`#${chip.id}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--tint-line)] bg-[var(--tint)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--blue)] sm:min-h-10"
                >
                  <span className="text-[var(--blue)]">{chip.num}</span>
                  <span>{chip.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PIECE-BY-PIECE CHAPTERS */}
      <div className="bg-[var(--paper)] py-16 sm:py-32">
        <div className="mx-auto max-w-[1000px] space-y-20 px-5 sm:space-y-36 sm:px-8">
          {/* 01 EXPOSE */}
          <section id="expose" className="scroll-mt-24">
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  01 · Expose
                </span>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[var(--ink)] sm:text-4xl leading-[1.1]">
                  New perspectives,{" "}
                  <span className="font-serif italic font-normal text-[var(--blue)]">
                    from Semester 1.
                  </span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)]">
                  Most students hear about hackathons, open source, and real
                  projects in their final year. We bring that exposure early—right
                  when students step into KTU.
                </p>
              </Reveal>

              <div className="space-y-3 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)]">
                {[
                  {
                    step: "01",
                    title: "Onboard in Year 1",
                    sub: "See what seniors and builders across Kerala are making—from day one.",
                  },
                  {
                    step: "02",
                    title: "Shift your perspective",
                    sub: "Move beyond memorizing past papers to asking what you can build next.",
                  },
                  {
                    step: "03",
                    title: "Compound over 4 years",
                    sub: "Early exposure compounds into internships, teams, and ventures.",
                  },
                ].map((item, idx) => (
                  <Reveal key={item.step} delay={0.12 * idx} y={16}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--line-soft)] bg-[var(--sunk)] p-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--tint)] font-mono text-[11px] font-semibold text-[var(--blue)]">
                        {item.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--ink)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-2)]">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 02 CONNECT */}
          <section id="connect" className="scroll-mt-24">
            <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.24)]">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--blue)]">
                    KTU-Wide Student Network
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-3)]">
                    Tap node
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {CAMPUS_NODES.map((node, idx) => (
                    <motion.div
                      key={node}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="rounded-xl border border-[var(--line-soft)] bg-[var(--sunk)] px-3 py-3 font-mono text-xs text-[var(--ink)]"
                    >
                      {node}
                    </motion.div>
                  ))}

                  <button
                    type="button"
                    onClick={() => setYouJoined((prev) => !prev)}
                    className={`min-h-11 rounded-xl border px-3 py-3 font-mono text-xs font-bold transition-all cursor-pointer ${
                      youJoined
                        ? "border-[var(--blue)] bg-[var(--blue)] text-[var(--on-blue)]"
                        : "border-dashed border-[var(--tint-line)] bg-[var(--tint)] text-[var(--blue)]"
                    }`}
                  >
                    {youJoined ? "YOU · IN ✓" : "YOU?"}
                  </button>
                </div>
              </div>

              <Reveal className="order-1 lg:order-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue)]">
                  <Users className="h-3.5 w-3.5" />
                  02 · Connect
                </span>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[var(--ink)] sm:text-4xl leading-[1.1]">
                  Find your people{" "}
                  <span className="font-serif italic font-normal text-[var(--blue)]">
                    across campuses.
                  </span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)]">
                  Not another silent WhatsApp forward group. A welcoming KTU
                  family where students ask freely, find teammates, and feel
                  like they belong.
                </p>
              </Reveal>
            </div>
          </section>

          {/* 03 BUILD */}
          <section id="build" className="scroll-mt-24">
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue)]">
                  <Cpu className="h-3.5 w-3.5" />
                  03 · Build
                </span>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[var(--ink)] sm:text-4xl leading-[1.1]">
                  Don&apos;t know?{" "}
                  <span className="font-serif italic font-normal text-[var(--blue)]">
                    Build it.
                  </span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)]">
                  Students spot a gap in college life, form a team, and build
                  the fix together—just like KTUSPOT itself started. Participants
                  and co-creators, never just spectators.
                </p>
              </Reveal>

              <div className="grid gap-3 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-5 sm:grid-cols-2 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)]">
                {[
                  {
                    tag: "STEP 01",
                    title: "Spot a friction",
                    desc: "Notice something confusing in KTU or semester life.",
                  },
                  {
                    tag: "STEP 02",
                    title: "Team up fast",
                    desc: "Find designers, devs, and peers ready to try.",
                  },
                  {
                    tag: "STEP 03",
                    title: "Ship it small",
                    desc: "Launch a real fix—even a simple tool helps thousands.",
                  },
                  {
                    tag: "STEP 04",
                    title: "Iterate in the open",
                    desc: "Get feedback directly from KTU students across Kerala.",
                  },
                ].map((card, idx) => (
                  <Reveal key={card.tag} delay={0.1 * idx} y={14}>
                    <div className="h-full rounded-2xl border border-[var(--line-soft)] bg-[var(--sunk)] p-4">
                      <span className="font-mono text-[10px] font-semibold text-[var(--blue)]">
                        {card.tag}
                      </span>
                      <p className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                        {card.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                        {card.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 04 GROW */}
          <section id="grow" className="scroll-mt-24">
            <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 space-y-3 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)]">
                {[
                  {
                    icon: Compass,
                    label: "Project ideas & hackathons",
                    sub: "Real challenges to learn by doing",
                  },
                  {
                    icon: Layers,
                    label: "Workshops, internships & placements",
                    sub: "Guidance from seniors who've walked the same road",
                  },
                  {
                    icon: Rocket,
                    label: "Start something of your own",
                    sub: "Collaborate with builders and launch early",
                  },
                ].map((row, idx) => {
                  const Icon = row.icon;
                  return (
                    <Reveal key={row.label} delay={0.12 * idx} y={14}>
                      <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--line-soft)] bg-[var(--sunk)] p-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--tint)] text-[var(--blue)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--ink)]">
                            {row.label}
                          </p>
                          <p className="text-xs text-[var(--ink-2)]">{row.sub}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal className="order-1 lg:order-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue)]">
                  <Rocket className="h-3.5 w-3.5" />
                  04 · Grow
                </span>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[var(--ink)] sm:text-4xl leading-[1.1]">
                  From first year to{" "}
                  <span className="font-serif italic font-normal text-[var(--blue)]">
                    what comes next.
                  </span>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)]">
                  Whether your goal is your first internship, a great job, or a
                  startup of your own, growing with the right peers changes
                  everything.
                </p>
                <a
                  href={KTUSPOT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[var(--blue)] hover:opacity-80"
                >
                  <span>Join the WhatsApp community</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
