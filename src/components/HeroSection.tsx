"use client";

import React from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  FileText,
  NotebookPen,
  Users,
} from "lucide-react";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

const QUICK_TOOLS = [
  {
    label: "Question papers",
    sub: "2019 & 2024 schemes, by branch, semester and course.",
    href: KTUSPOT_LINKS.questionPapers,
    icon: FileText,
    external: true,
    live: true,
  },
  {
    label: "Syllabus",
    sub: "Official syllabus with inline preview and PDF.",
    href: KTUSPOT_LINKS.syllabus,
    icon: BookOpen,
    external: true,
    live: true,
  },
  {
    label: "Activity points",
    sub: "The 120-point scheme, explained.",
    href: KTUSPOT_LINKS.activityPoints2024,
    icon: Award,
    external: true,
    live: true,
  },
  {
    label: "KTU notice board",
    sub: "The latest circulars in one place.",
    href: "#notices",
    icon: Bell,
    external: false,
    live: true,
  },
  {
    label: "Notes",
    sub: "Coming soon.",
    href: KTUSPOT_LINKS.about,
    icon: NotebookPen,
    external: true,
    live: false,
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#eef5fe] via-[#f7fbff] to-[#fbfdff] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle architectural daylight grid & sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-daylight-grid opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(65%_65%_at_50%_0%,rgba(93,163,245,0.24)_0%,rgba(223,240,255,0.34)_45%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-[1040px] px-5 sm:px-8 text-center">
        {/* Eyebrow */}
        <p className="inline-flex items-center gap-2 rounded-full border border-[#2a5e8c]/15 bg-white/90 px-4 py-1.5 text-xs font-medium text-[#2a5e8c] shadow-[0_2px_12px_rgba(9,23,46,0.05)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5da3f5]" />
          <span>Built by students. For students.</span>
        </p>

        {/* Headline */}
        <h1 className="mx-auto mt-7 max-w-3xl text-5xl font-medium tracking-[-0.04em] text-[#09172e] sm:text-6xl lg:text-[4.55rem] leading-[1.03] text-balance">
          Help at{" "}
          <span className="relative inline-block px-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1.5 top-2 z-0 -rotate-1 rounded-lg bg-[#d7ebff]"
            />
            <span className="relative z-10 font-serif italic font-normal text-[#1e4d82]">
              every step
            </span>
          </span>{" "}
          of your KTU journey.
        </h1>

        {/* Subline */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4f6482] sm:text-lg">
          KTUSPOT is a student-centric ecosystem helping students of APJ Abdul
          Kalam Technological University (KTU) in Kerala at every phase—from the
          first semester to the first job and beyond—through technology,
          information, community and collaboration.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={KTUSPOT_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_28px_-8px_rgba(9,23,46,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#2a5e8c]"
          >
            <span>Open student tools</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="/community/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#2a5e8c]/25 bg-white px-5 py-2.5 text-sm font-medium text-[#09172e] shadow-[0_6px_18px_-8px_rgba(9,23,46,0.12)] transition-all hover:-translate-y-0.5 hover:border-[#2a5e8c] hover:bg-[#eef5fc]"
          >
            <Users className="h-4 w-4 text-[#2a5e8c]" />
            <span>Community by KTUSpot</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#2a5e8c]" />
          </a>
          <a
            href="#why-we-exist"
            className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e]"
          >
            <span>Why we exist</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>

        {/* Proof line */}
        <p className="mx-auto mt-5 text-xs text-[#5b708e] sm:text-sm">
          Question papers, syllabus and activity points for the 2019 and 2024
          schemes. Core resources stay free for every student.
        </p>

        {/* Quick Access Bar */}
        <div className="mt-14 sm:mt-16">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <a
                  key={tool.label}
                  href={tool.href}
                  target={tool.external ? "_blank" : undefined}
                  rel={tool.external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col items-start rounded-2xl border border-[#09172e]/8 bg-white/90 p-4 text-left shadow-[0_10px_28px_-14px_rgba(9,23,46,0.1)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#2a5e8c]/30 hover:bg-white hover:shadow-[0_16px_34px_-14px_rgba(42,94,140,0.18)]"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef5fc] text-[#2a5e8c] transition-colors group-hover:bg-[#dff0ff]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9bb0c9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09172e]" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-[#09172e]">
                    {tool.label}
                  </span>
                  <span
                    className={`mt-1 text-xs leading-snug ${
                      tool.live ? "text-[#5b708e]" : "text-amber-700"
                    }`}
                  >
                    {tool.sub}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
