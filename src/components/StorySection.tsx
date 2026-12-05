"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckSquare,
  FileText,
  FolderOpen,
  Lock,
  MessageSquare,
  Search,
  Square,
} from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS, SAMPLE_COURSES } from "@/data/ktuspot";

export function StorySection() {
  const prefersReduced = useReducedMotion();
  const [revealView, setRevealView] = useState<"search" | "results">("search");
  const [activeCode, setActiveCode] = useState<string>("CST301");
  const [activeTab, setActiveTab] = useState<"papers" | "syllabus">("papers");
  const [deselected, setDeselected] = useState<string[]>([]);

  const course =
    SAMPLE_COURSES.find((c) => c.code === activeCode) ?? SAMPLE_COURSES[0];

  const togglePaper = (id: string) => {
    setDeselected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="story"
      className="bg-[#fbfdff] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1000px] space-y-28 px-5 sm:space-y-44 sm:px-8">
        {/* ZERO-COPY PRODUCT REVEAL STAGE */}
        <Reveal>
          <div className="rounded-[28px] bg-[#eef5fc] p-4 sm:p-8">
            <div className="overflow-hidden rounded-2xl border border-[#09172e]/10 bg-gradient-to-br from-[#5d87b2] via-[#2a5e8c] to-[#0f3878] p-6 sm:p-10 text-white shadow-[0_24px_60px_-20px_rgba(9,23,46,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <KtuspotLogo showSlogan size="sm" tone="light" />
                <div className="flex items-center gap-1 rounded-full bg-black/30 p-1 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setRevealView("search")}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      revealView === "search"
                        ? "bg-white text-[#09172e] font-semibold"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealView("results")}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      revealView === "results"
                        ? "bg-white text-[#09172e] font-semibold"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    Results
                  </button>
                </div>
              </div>

              {revealView === "search" ? (
                <div className="mx-auto my-8 max-w-lg text-center">
                  <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                    How can I support your{" "}
                    <span className="underline underline-offset-4">learning</span>{" "}
                    today?
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-white/85">
                    Free KTU question papers and syllabus. Covers 2019 &amp; 2024
                    schemes.
                  </p>
                  <div className="mt-5 flex items-center justify-between rounded-full border border-white/25 bg-[#091830]/75 px-4 py-2 backdrop-blur-md">
                    <span className="flex items-center gap-2 font-mono text-xs text-white/80">
                      <Search className="h-3.5 w-3.5" />
                      Try &apos;CST301&apos; or &apos;Automata&apos;...
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#09172e]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mx-auto my-6 max-w-xl rounded-2xl border border-white/15 bg-[#0c1422]/90 p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs">
                    <span className="font-mono font-semibold text-[#77d4ff]">
                      CST301 · Question Papers &amp; Syllabus
                    </span>
                    <span className="text-white/60">2019 Scheme · S5</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs text-white/90">
                    <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                      <span>CST301 Formal Languages, Nov 2024</span>
                      <span className="font-mono text-[#77d4ff]">PDF</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                      <span>CST301 Formal Languages, Dec 2023</span>
                      <span className="font-mono text-[#77d4ff]">PDF</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* BEAT 01 — THE PROBLEM */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Every semester,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  the same search.
                </span>
              </h2>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-[#5b708e]">
                Forwarded WhatsApp PDFs, broken Drive links, and folders named
                final_v2—just to find one question paper or the right syllabus.
              </p>
            </div>

            <div className="rounded-[28px] bg-[#eef5fc] p-6 sm:p-8">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {[
                  {
                    icon: MessageSquare,
                    tag: "Forwarded",
                    title: "IMG_2023_WA0019.pdf",
                    sub: "“bro anyone has cst301 qp?”",
                    rotate: -2,
                  },
                  {
                    icon: FolderOpen,
                    tag: "Drive Link",
                    title: "New Folder (4) > S5_OLD",
                    sub: "48 unsorted PDFs",
                    rotate: 2,
                  },
                  {
                    icon: FileText,
                    tag: "Unknown Scheme",
                    title: "scan_doc_08.pdf",
                    sub: "2019 scheme or 2015?",
                    rotate: -1.5,
                  },
                  {
                    icon: Search,
                    tag: "Dead Link",
                    title: "Syllabus_copy_final.pdf",
                    sub: "File unavailable",
                    rotate: 1.5,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      whileHover={prefersReduced ? undefined : { rotate: 0, y: -2 }}
                      style={{ rotate: prefersReduced ? 0 : item.rotate }}
                      className="rounded-2xl border border-[#09172e]/10 bg-white p-4 shadow-[0_10px_24px_-14px_rgba(9,23,46,0.14)]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-700">
                        <Icon className="h-3 w-3" />
                        {item.tag}
                      </span>
                      <p className="mt-2 truncate font-mono text-xs font-semibold text-[#09172e]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5b708e]">{item.sub}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* BEAT 02 — HOW WE TACKLED IT */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <div className="order-2 lg:order-1 rounded-[28px] bg-[#eef5fc] p-6 sm:p-8">
              <div className="rounded-2xl border border-[#09172e]/10 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 border-b border-[#09172e]/10 pb-3.5">
                  <Search className="h-4 w-4 text-[#2a5e8c]" />
                  <span className="font-mono text-xs text-[#5b708e]">
                    Pick a code:
                  </span>
                  {["CST301", "CST201", "GYEST104"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setActiveCode(code)}
                      className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                        activeCode === code
                          ? "bg-[#09172e] text-white"
                          : "bg-[#f4f8fe] text-[#475b78] hover:text-[#09172e]"
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#2a5e8c]">
                      {course.code} · {course.scheme} Scheme · {course.semester}
                    </span>
                    <span className="font-mono text-[11px] text-[#5b708e]">
                      {course.credits} Credits
                    </span>
                  </div>
                  <p className="mt-1 text-base font-semibold text-[#09172e]">
                    {course.title}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[#475b78]">
                    <span className="rounded-full bg-[#eef5fc] px-3 py-1">
                      {course.papers.length} Question Papers
                    </span>
                    <span className="rounded-full bg-[#eef5fc] px-3 py-1">
                      Official Syllabus
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                How we tackled it:{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  one clean lookup.
                </span>
              </h2>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-[#5b708e]">
                We organized public KTU papers and syllabi by course code,
                scheme, and semester—free, instant, and without an account.
              </p>
            </div>
          </div>
        </Reveal>

        {/* BEAT 03 — WHAT IS KTUSPOT (PAPERS + SYLLABUS SIDE BY SIDE) */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Papers and syllabus,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  side by side.
                </span>
              </h2>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-[#5b708e]">
                Untick what you don&apos;t need, download a ZIP or one Merged
                PDF, or preview the official syllabus right next to it.
              </p>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Try live search on ktuspot.in</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[28px] bg-[#eef5fc] p-6 sm:p-8">
              <div className="rounded-2xl border border-[#09172e]/10 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-[#09172e]/10 pb-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("papers")}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === "papers"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e] hover:text-[#09172e]"
                    }`}
                  >
                    Question Papers
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("syllabus")}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === "syllabus"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e] hover:text-[#09172e]"
                    }`}
                  >
                    Syllabus
                  </button>
                </div>

                {activeTab === "papers" ? (
                  <div className="mt-3 space-y-2">
                    {course.papers.slice(0, 3).map((paper) => {
                      const checked = !deselected.includes(paper.id);
                      return (
                        <button
                          key={paper.id}
                          type="button"
                          onClick={() => togglePaper(paper.id)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#f8fbff] px-3 py-2.5 text-left transition-colors hover:bg-[#eef5fc] cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {checked ? (
                              <CheckSquare className="h-4 w-4 shrink-0 text-[#2a5e8c]" />
                            ) : (
                              <Square className="h-4 w-4 shrink-0 text-[#9aaec7]" />
                            )}
                            <span className="truncate text-xs font-medium text-[#09172e]">
                              {paper.label}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[#2a5e8c]">
                            {paper.session}
                          </span>
                        </button>
                      );
                    })}
                    <div className="flex items-center justify-between pt-2 text-xs text-[#5b708e]">
                      <span>ZIP or Merged PDF on ktuspot.in</span>
                      <a
                        href={KTUSPOT_LINKS.home}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#09172e] hover:underline"
                      >
                        Open →
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2 text-xs text-[#3b4f6b]">
                    {course.syllabusModules.slice(0, 3).map((mod) => (
                      <div
                        key={mod}
                        className="flex items-start gap-2 rounded-xl bg-[#f8fbff] px-3 py-2"
                      >
                        <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2a5e8c]" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* BEAT 04 — ACTIVITY POINTS & STUDENT-DRIVEN GROWTH */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <div className="order-2 lg:order-1 rounded-[28px] bg-[#eef5fc] p-6 sm:p-8">
              <div className="space-y-3">
                <a
                  href={KTUSPOT_LINKS.activityPoints2024}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#09172e]/10 bg-white p-4 transition-colors hover:border-[#2a5e8c]/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dff0ff] text-[#2a5e8c]">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#09172e]">
                        Activity Points Guide
                      </p>
                      <p className="text-xs text-[#5b708e]">
                        2024 &amp; 2019 Schemes · 120 pts / 3 Groups
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#5b708e]" />
                </a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#09172e]/15 bg-white/75 px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold text-[#09172e]">
                        Study Resources / Notes
                      </p>
                      <p className="font-mono text-[10px] text-amber-800">
                        Coming Soon
                      </p>
                    </div>
                    <Lock className="h-3.5 w-3.5 text-[#889bb5]" />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#09172e]/15 bg-white/75 px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold text-[#09172e]">
                        Class Scheduler
                      </p>
                      <p className="font-mono text-[10px] text-amber-800">
                        Coming Soon
                      </p>
                    </div>
                    <Lock className="h-3.5 w-3.5 text-[#889bb5]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Built by students.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Still growing.
                </span>
              </h2>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-[#5b708e]">
                Started by Karthik S Kailas to make student life simpler—from
                Activity Points guides today to Notes and new tools next.
              </p>
              <a
                href={KTUSPOT_LINKS.about}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Read the full story</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
