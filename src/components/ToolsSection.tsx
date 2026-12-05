"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  FileCheck2,
  FileText,
  Layers,
  Lock,
  NotebookPen,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ACTIVITY_CATEGORIES_2024, KTUSPOT_LINKS } from "@/data/ktuspot";

export function ToolsSection() {
  const [expandedResources, setExpandedResources] = useState(false);
  const [hoveredPaper, setHoveredPaper] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="explore"
      className="relative overflow-hidden border-t border-[#09172e]/10 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#09172e]/12 pb-10">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2a5e8c]">
                02 · Explore the Tools
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09172e] sm:text-5xl leading-[1.08]">
                Everything you need for the semester.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Within reach.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#475b78]">
              Different semesters. Different challenges. One place to find the
              resources that help.
            </p>
          </div>
        </Reveal>

        {/* Crisp Editorial Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* CARD 01 — QUESTION PAPERS */}
          <Reveal className="lg:col-span-7" delay={0.04}>
            <article
              onMouseEnter={() => setHoveredPaper(true)}
              onMouseLeave={() => setHoveredPaper(false)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/14 bg-[#f8fbff] p-6 sm:p-8 transition-all duration-300 hover:border-[#2a5e8c]/50 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(9,23,46,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2a5e8c]">
                    <FileText className="h-4 w-4" />
                    01 · Question Papers
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-medium text-emerald-700">
                    2019 &amp; 2024 Scheme
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#09172e]">
                  Prepare with perspective.
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#475b78] sm:text-base">
                  Explore previous-year KTU question papers, organized by course
                  and scheme. Download single files, a ZIP archive, or one
                  merged PDF.
                </p>

                {/* Tactile Paper Sheet Stack */}
                <div className="relative mt-7 h-44 sm:h-48">
                  {[
                    {
                      code: "CST301",
                      sem: "S5 · NOV 2024",
                      label: "Formal Languages & Automata",
                    },
                    {
                      code: "CST201",
                      sem: "S3 · DEC 2023",
                      label: "Data Structures",
                    },
                    {
                      code: "MAT101",
                      sem: "S1 · JAN 2024",
                      label: "Linear Algebra & Calculus",
                    },
                  ].map((doc, idx) => (
                    <motion.div
                      key={doc.code}
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              y: hoveredPaper ? idx * -9 : 0,
                              x: hoveredPaper ? idx * 8 : idx * 3,
                              rotate: hoveredPaper
                                ? (idx - 1) * 2
                                : (idx - 1) * 0.9,
                            }
                      }
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      style={{ top: `${idx * 22}px`, zIndex: 3 - idx }}
                      className="absolute left-0 right-4 sm:right-12 flex items-center justify-between rounded-xl border border-[#09172e]/14 bg-white px-4 py-3 shadow-[0_8px_20px_-8px_rgba(9,23,46,0.14)]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#dff0ff] font-mono text-[10px] font-bold text-[#1b4f9c]">
                          PDF
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-bold text-[#09172e]">
                            {doc.code} · {doc.label}
                          </p>
                          <p className="font-mono text-[11px] text-[#536885]">
                            {doc.sem}
                          </p>
                        </div>
                      </div>
                      <span className="hidden sm:inline-block rounded-full bg-[#eef5fc] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#2a5e8c]">
                        Ready
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#09172e]/10 pt-5">
                <a
                  href={KTUSPOT_LINKS.questionPapers}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2a5e8c]"
                >
                  <span>Find question papers</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="hidden sm:inline font-mono text-xs text-[#536885]">
                  ZIP · Merged PDF
                </span>
              </div>
            </article>
          </Reveal>

          {/* CARD 02 — SYLLABUS */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/14 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#2a5e8c]/50 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(9,23,46,0.1)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2a5e8c]">
                    <BookOpen className="h-4 w-4" />
                    02 · Syllabus
                  </span>
                  <span className="font-mono text-[11px] text-[#536885]">
                    Inline Preview
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#09172e]">
                  Know what you&apos;re learning.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475b78] sm:text-base">
                  Access official KTU syllabus documents and understand your
                  course structure right next to the papers.
                </p>

                <div className="mt-6 rounded-xl border border-[#09172e]/12 bg-[#f6f9fe] p-4">
                  <div className="flex items-center justify-between border-b border-[#09172e]/10 pb-2.5">
                    <span className="font-mono text-xs font-bold text-[#09172e]">
                      CST201 · S3 CSE
                    </span>
                    <span className="rounded bg-[#dff0ff] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1b4f9c]">
                      2019 Scheme
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      "MOD 01 · Asymptotic Notation & Arrays",
                      "MOD 02 · Stacks, Queues & Linked Lists",
                      "MOD 03 · Trees, Graphs & Traversals",
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2 font-mono text-[11px] text-[#3b4f6b]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2a5e8c]" />
                        <span className="truncate">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#09172e]/10 pt-5">
                <a
                  href={KTUSPOT_LINKS.syllabus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#09172e]/22 bg-white px-5 py-2.5 text-sm font-semibold text-[#09172e] transition-all hover:bg-[#09172e] hover:text-white"
                >
                  <span>Explore syllabus</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          </Reveal>

          {/* CARD 03 — ACTIVITY POINTS */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/14 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#2a5e8c]/50 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(9,23,46,0.1)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2a5e8c]">
                    <Award className="h-4 w-4" />
                    03 · Activity Points
                  </span>
                  <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2a5e8c]">
                    Scheme Guide
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#09172e]">
                  Make every activity count.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475b78] sm:text-base">
                  Understand KTU Activity Points, eligible activities,
                  categories, and requirements under the 2024 and 2019 schemes.
                </p>

                <div className="mt-6 rounded-xl border border-[#09172e]/12 bg-[#f6f9fe] p-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-mono text-2xl font-bold text-[#09172e]">
                        120
                      </span>
                      <span className="ml-1.5 text-xs text-[#475b78]">
                        pts to graduate (2024)
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#2a5e8c]">
                      40 min × 3 Groups
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { g: "Group I", desc: "40+ pts" },
                      { g: "Group II", desc: "40+ pts" },
                      { g: "Group III", desc: "40+ pts" },
                    ].map((grp) => (
                      <div
                        key={grp.g}
                        className="rounded-lg border border-[#09172e]/10 bg-white p-2 text-center"
                      >
                        <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#2a5e8c] to-[#5da3f5]" />
                        <p className="mt-1.5 font-mono text-[10px] font-bold text-[#09172e]">
                          {grp.g}
                        </p>
                        <p className="font-mono text-[10px] text-[#536885]">
                          {grp.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ACTIVITY_CATEGORIES_2024.slice(0, 4).map((cat) => (
                      <span
                        key={cat.name}
                        className="rounded-full border border-[#09172e]/10 bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#3b4f6b]"
                      >
                        {cat.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#09172e]/10 pt-5">
                <a
                  href={KTUSPOT_LINKS.activityPoints2024}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#09172e]/22 bg-white px-5 py-2.5 text-sm font-semibold text-[#09172e] transition-all hover:bg-[#09172e] hover:text-white"
                >
                  <span>Explore activity points</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          </Reveal>

          {/* CARD 04 — NOTES */}
          <Reveal className="lg:col-span-7" delay={0.14}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/14 bg-[#f8fbff] p-6 sm:p-8 transition-all duration-300 hover:border-[#2a5e8c]/50 hover:-translate-y-1 shadow-[0_14px_34px_-16px_rgba(9,23,46,0.1)]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2a5e8c]">
                    <NotebookPen className="h-4 w-4" />
                    04 · Notes &amp; Study Resources
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                    <Lock className="h-3 w-3" />
                    Coming Soon on KTUSPOT
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#09172e]">
                  Learn beyond the classroom.
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#475b78] sm:text-base">
                  Discover academic notes and study materials that help you
                  prepare. Study Resources are currently listed as Coming Soon
                  on KTUSPOT while the platform expands beyond question papers
                  and official syllabi.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      tag: "PLANNED",
                      title: "Module-wise Notes",
                      detail: "Curated by semester & subject code",
                    },
                    {
                      tag: "COMMUNITY",
                      title: "Student Feedback",
                      detail: "Flag gaps or share ideas on WhatsApp",
                    },
                    {
                      tag: "LIVE TODAY",
                      title: "Syllabus + PYQs",
                      detail: "Available now for 2019 & 2024",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#09172e]/10 bg-white p-4"
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#2a5e8c]">
                        {item.tag}
                      </span>
                      <p className="mt-1.5 text-sm font-bold text-[#09172e]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#536885]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#09172e]/10 pt-5">
                <a
                  href={KTUSPOT_LINKS.about}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#09172e]/22 bg-white px-5 py-2.5 text-sm font-semibold text-[#09172e] transition-all hover:bg-[#09172e] hover:text-white"
                >
                  <span>Explore notes roadmap</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={KTUSPOT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-semibold text-[#2a5e8c] underline underline-offset-4 hover:text-[#09172e]"
                >
                  Request or share via WhatsApp →
                </a>
              </div>
            </article>
          </Reveal>

          {/* CARD 05 — MORE RESOURCES */}
          <Reveal className="lg:col-span-12" delay={0.18}>
            <article className="rounded-2xl border border-[#09172e]/14 bg-[#eef5fc] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#2a5e8c]">
                    <Layers className="h-4 w-4" />
                    05 · More Resources
                  </span>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#09172e]">
                    There&apos;s more to explore.
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475b78] sm:text-base">
                    Discover additional tools, official circulars, and upcoming
                    utilities available through KTUSPOT.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedResources((prev) => !prev)}
                    aria-expanded={expandedResources}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#09172e]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#09172e] transition-colors hover:bg-[#dff0ff] cursor-pointer"
                  >
                    <span>
                      {expandedResources
                        ? "Hide resource index"
                        : "Expand resource index"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedResources ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <a
                    href={KTUSPOT_LINKS.home}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2a5e8c]"
                  >
                    <span>Explore all resources</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div
                className={`grid transition-all duration-300 ${
                  expandedResources
                    ? "mt-6 grid-rows-[1fr] opacity-100"
                    : "mt-4 grid-rows-[0fr] opacity-95 sm:grid-rows-[1fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
                    <a
                      href={KTUSPOT_LINKS.activityPoints2024}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between rounded-xl border border-[#09172e]/12 bg-white p-4 transition-colors hover:border-[#2a5e8c]"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-semibold text-emerald-700">
                          LIVE · /activity-points/2024
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#09172e]">
                          2024 Activity Points
                        </p>
                        <p className="mt-0.5 text-xs text-[#536885]">
                          7 categories &amp; group rules
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#536885]" />
                    </a>

                    <a
                      href={KTUSPOT_LINKS.activityPoints2019}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between rounded-xl border border-[#09172e]/12 bg-white p-4 transition-colors hover:border-[#2a5e8c]"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-semibold text-emerald-700">
                          LIVE · /activity-points/2019
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#09172e]">
                          2019 Activity Points
                        </p>
                        <p className="mt-0.5 text-xs text-[#536885]">
                          2019 scheme reference guide
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#536885]" />
                    </a>

                    <a
                      href={KTUSPOT_LINKS.activityCircular2024}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between rounded-xl border border-[#09172e]/12 bg-white p-4 transition-colors hover:border-[#2a5e8c]"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-semibold text-[#2a5e8c]">
                          OFFICIAL PDF CIRCULAR
                        </span>
                        <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#09172e]">
                          <FileCheck2 className="h-3.5 w-3.5 text-[#2a5e8c]" />
                          2024 Activity Circular
                        </p>
                        <p className="mt-0.5 text-xs text-[#536885]">
                          Original KTU scheme document
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#536885]" />
                    </a>

                    <div className="flex items-start justify-between rounded-xl border border-dashed border-[#09172e]/20 bg-white/70 p-4">
                      <div>
                        <span className="font-mono text-[10px] font-semibold text-amber-800">
                          COMING SOON ON KTUSPOT
                        </span>
                        <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#09172e]">
                          <Calendar className="h-3.5 w-3.5 text-amber-700" />
                          Class Scheduler
                        </p>
                        <p className="mt-0.5 text-xs text-[#536885]">
                          Listed in KTUSPOT&apos;s tools menu
                        </p>
                      </div>
                      <Lock className="h-4 w-4 text-[#889bb5]" />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
