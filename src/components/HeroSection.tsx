"use client";

import React from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  FileText,
  NotebookPen,
} from "lucide-react";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

const PILLARS_TAGS = ["Technology", "Information", "Community", "Collaboration"];

const QUICK_TOOLS = [
  {
    label: "Question Papers",
    sub: "2019 & 2024 Scheme",
    href: KTUSPOT_LINKS.questionPapers,
    icon: FileText,
    external: true,
    live: true,
  },
  {
    label: "Official Syllabus",
    sub: "Inline preview + PDF",
    href: KTUSPOT_LINKS.syllabus,
    icon: BookOpen,
    external: true,
    live: true,
  },
  {
    label: "Activity Points",
    sub: "120-pt Scheme Guide",
    href: KTUSPOT_LINKS.activityPoints2024,
    icon: Award,
    external: true,
    live: true,
  },
  {
    label: "KTU Notice Board",
    sub: "Latest circulars",
    href: "#notices",
    icon: Bell,
    external: false,
    live: true,
  },
  {
    label: "Notes",
    sub: "Coming Soon",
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
      className="relative overflow-hidden bg-gradient-to-b from-[#f3f8fe] via-[#f9fcff] to-[#fbfdff] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(65%_65%_at_50%_0%,rgba(93,163,245,0.22)_0%,rgba(223,240,255,0.28)_45%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-[1000px] px-5 sm:px-8 text-center">
        {/* 4-Pillar Identity Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-medium text-[#2a5e8c] shadow-[0_2px_12px_rgba(9,23,46,0.05)] backdrop-blur-sm">
          {PILLARS_TAGS.map((pillar, i) => (
            <React.Fragment key={pillar}>
              <span>{pillar}</span>
              {i < PILLARS_TAGS.length - 1 && (
                <span className="text-[#9bb0c9]" aria-hidden="true">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Ideology-Led Headline (NOT "we are a PDF platform") */}
        <h1 className="mx-auto mt-7 max-w-3xl text-5xl font-medium tracking-[-0.04em] text-[#09172e] sm:text-6xl lg:text-[4.35rem] leading-[1.04] text-balance">
          Early exposure{" "}
          <span className="font-serif italic font-normal text-[#2a5e8c]">
            changes everything.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#4f6482] sm:text-lg">
          A student-driven KTU community helping students get the right
          exposure from day one—through technology, clear information,
          belonging, and collaboration.
        </p>

        {/* Actions: For Students + For Deeper Story/Orgs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#story"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(9,23,46,0.3)] transition-colors hover:bg-[#2a5e8c]"
          >
            <span>Why we exist</span>
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={KTUSPOT_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#2a5e8c] transition-colors hover:text-[#09172e]"
          >
            <span>Open student tools</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Instant 1-click Student Access Dock */}
        <div className="mt-14 sm:mt-16">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6d819c]">
            Quick access for students
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {QUICK_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <a
                  key={tool.label}
                  href={tool.href}
                  target={tool.external ? "_blank" : undefined}
                  rel={tool.external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col items-start rounded-2xl bg-white/85 p-3.5 text-left shadow-[0_8px_24px_-12px_rgba(9,23,46,0.1)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(42,94,140,0.18)]"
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
                    className={`mt-0.5 text-[11px] ${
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
