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
  Users,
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
      className="relative bg-gradient-to-b from-[#fbfdff] via-[#f5f9ff] to-[#eef5fc] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1000px] space-y-24 px-5 sm:space-y-36 sm:px-8">
        {/* LIVE PRODUCT WINDOW — Seamless soft sky stage */}
        <Reveal>
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#618ec2] via-[#2a5e8c] to-[#0f3878] p-5 sm:p-9 text-white shadow-[0_32px_70px_-28px_rgba(9,23,46,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <KtuspotLogo showSlogan size="sm" tone="light" />
              <div className="flex items-center gap-1 rounded-full bg-black/25 p-1 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setRevealView("search")}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    revealView === "search"
                      ? "bg-white text-[#09172e] font-semibold"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Home Search
                </button>
                <button
                  type="button"
                  onClick={() => setRevealView("results")}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    revealView === "results"
                      ? "bg-white text-[#09172e] font-semibold"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Course View
                </button>
              </div>
            </div>

            {revealView === "search" ? (
              <div className="mx-auto my-10 max-w-lg text-center">
                <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                  How can I support your{" "}
                  <span className="underline underline-offset-4">learning</span>{" "}
                  today?
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-white/85">
                  Free KTU question papers and syllabus across the 2019 &amp;
                  2024 schemes.
                </p>
                <a
                  href={KTUSPOT_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-between rounded-full border border-white/25 bg-[#091830]/70 px-4 py-2.5 backdrop-blur-md transition-colors hover:bg-[#091830]/90"
                >
                  <span className="flex items-center gap-2 font-mono text-xs text-white/85">
                    <Search className="h-3.5 w-3.5" />
                    Try &apos;CST301&apos; or &apos;Data Structures&apos;...
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#09172e]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            ) : (
              <div className="mx-auto my-6 max-w-xl rounded-2xl border border-white/15 bg-[#0c1422]/90 p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs">
                  <span className="font-mono font-semibold text-[#77d4ff]">
                    CST301 · Question Papers &amp; Syllabus
                  </span>
                  <span className="text-white/65">2019 Scheme · S5</span>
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
        </Reveal>

        {/* CHAPTER 01 — THE PROBLEM */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                01 · The Problem
              </span>
              <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Every semester,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  the same search.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Students spend hours scrolling through forwarded WhatsApp PDFs,
                broken Drive folders, and unlabeled files—every exam season.
              </p>
            </div>

            <div className="rounded-[28px] bg-white/80 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)] backdrop-blur-sm">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {[
                  {
                    icon: MessageSquare,
                    tag: "Forwarded",
                    title: "IMG_2023_WA0019.pdf",
                    sub: "“bro anyone has cst301 qp?”",
                    rotate: -1.8,
                  },
                  {
                    icon: FolderOpen,
                    tag: "Drive Link",
                    title: "New Folder (4) > S5_OLD",
                    sub: "48 unsorted PDFs",
                    rotate: 1.8,
                  },
                  {
                    icon: FileText,
                    tag: "Unknown Scheme",
                    title: "scan_doc_08.pdf",
                    sub: "2019 scheme or 2015?",
                    rotate: -1.2,
                  },
                  {
                    icon: Search,
                    tag: "Dead Link",
                    title: "Syllabus_copy_final.pdf",
                    sub: "File unavailable",
                    rotate: 1.4,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      whileHover={prefersReduced ? undefined : { rotate: 0, y: -2 }}
                      style={{ rotate: prefersReduced ? 0 : item.rotate }}
                      className="rounded-2xl bg-[#f7faff] p-4 shadow-[0_8px_20px_-14px_rgba(9,23,46,0.16)]"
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

        {/* CHAPTER 02 — HOW WE TACKLED IT */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <div className="order-2 lg:order-1 rounded-[28px] bg-white/85 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <div className="flex flex-wrap items-center gap-2 border-b border-[#09172e]/8 pb-3.5">
                <Search className="h-4 w-4 text-[#2a5e8c]" />
                <span className="font-mono text-xs text-[#5b708e]">
                  Try a course:
                </span>
                {["CST301", "CST201", "GYEST104"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setActiveCode(code)}
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      activeCode === code
                        ? "bg-[#09172e] text-white"
                        : "bg-[#eef5fc] text-[#475b78] hover:text-[#09172e]"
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
                <p className="mt-1.5 text-base font-semibold text-[#09172e]">
                  {course.title}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2 font-mono text-[11px] text-[#3b4f6b]">
                  <span className="rounded-full bg-[#eef5fc] px-3 py-1">
                    {course.papers.length} Question Papers
                  </span>
                  <span className="rounded-full bg-[#eef5fc] px-3 py-1">
                    Official Syllabus
                  </span>
                  <span className="rounded-full bg-[#eef5fc] px-3 py-1">
                    Zero Login
                  </span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                02 · How We Tackled It
              </span>
              <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                One search.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Everything organized.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                We collected public KTU question papers and official syllabi
                and indexed them by course code, scheme, and semester—free for
                everyone.
              </p>
            </div>
          </div>
        </Reveal>

        {/* CHAPTER 03 — WHAT IS KTUSPOT (PAPERS + SYLLABUS) */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                03 · What KTUSPOT Offers
              </span>
              <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Papers and syllabus,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  side by side.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Select the exam sessions you need, download a ZIP or a single
                Merged PDF, or read the official syllabus right on the page.
              </p>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Open search on ktuspot.in</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[28px] bg-white/85 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <div className="flex items-center gap-2 border-b border-[#09172e]/8 pb-3">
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
                        className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#f7faff] px-3 py-2.5 text-left transition-colors hover:bg-[#eef5fc] cursor-pointer"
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
                      className="flex items-start gap-2 rounded-xl bg-[#f7faff] px-3 py-2"
                    >
                      <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2a5e8c]" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* CHAPTER 04 — BUILT BY STUDENTS & COLLABORATION */}
        <Reveal>
          <div
            id="about"
            className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16"
          >
            <div className="order-2 lg:order-1 space-y-3 rounded-[28px] bg-white/85 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <a
                href={KTUSPOT_LINKS.activityPoints2024}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#f7faff] p-4 transition-colors hover:bg-[#eaf3fc]"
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
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#09172e]/15 bg-[#fbfdff] px-4 py-3">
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
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#09172e]/15 bg-[#fbfdff] px-4 py-3">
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

              <a
                href={KTUSPOT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#09172e] px-4 py-3 text-white transition-colors hover:bg-[#2a5e8c]"
              >
                <span className="inline-flex items-center gap-2 text-xs font-medium">
                  <Users className="h-4 w-4 text-[#77d4ff]" />
                  Community &amp; Campus Collaborations
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="order-1 lg:order-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                04 · Student-Driven &amp; Open
              </span>
              <h2 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Built by students.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Open to collaborate.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Started by KTU students to remove everyday academic friction.
                Free forever—and open to student communities, campus chapters,
                and contributors helping expand what comes next.
              </p>
              <a
                href={KTUSPOT_LINKS.about}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Read our full story</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
