"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckSquare,
  Compass,
  Cpu,
  Handshake,
  Info,
  Lock,
  Rocket,
  Search,
  Square,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS, SAMPLE_COURSES } from "@/data/ktuspot";

const PHASES = [
  {
    phase: "Sem 1–2",
    title: "Find your feet",
    description: "Your people, your resources and how KTU works, early.",
    note: "Most students find communities and hackathons only in their final years. We bring that exposure earlier.",
  },
  {
    phase: "Sem 3–4",
    title: "Explore and build",
    description: "Projects, events, clubs and skills.",
  },
  {
    phase: "Sem 5–8",
    title: "Lead and prepare",
    description:
      "Lead initiatives, mentor juniors, get ready for placements and final-year projects.",
  },
  {
    phase: "After graduation",
    title: "Grow",
    description:
      "Jobs, higher studies and growing at work, with seniors who've walked the same path.",
  },
];

const WHATS_NEXT = [
  "Notes and study resources: coming soon.",
  "Class scheduler: coming soon.",
  "Exam timetable alerts from KTU announcements: coming soon.",
  "Career and placement guidance: coming soon.",
  "Alumni and mentor connect: coming soon.",
];

export function StorySection() {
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
      className="relative bg-gradient-to-b from-[#fbfdff] via-[#f5f9ff] to-[#eef5fc] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1000px] space-y-24 px-5 sm:space-y-36 sm:px-8">
        {/* 3. WHY WE EXIST */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
              Why we exist
            </span>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-5xl leading-[1.1] text-balance">
              For the students{" "}
              <span className="font-serif italic font-normal text-[#2a5e8c]">
                we may never meet.
              </span>
            </h2>
            <div className="mx-auto mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#4f6482] sm:text-lg">
              <p>
                KTUSPOT started with one problem: as a KTU student, finding a
                question paper was harder than it should be. Papers, syllabus,
                notes, guidance and opportunities are scattered across WhatsApp
                forwards, broken Drive links, groups and people.
              </p>
              <p>
                That is only the first phase. A student goes through many: the
                first semester, exams, labs, projects, internships, placements
                and life after graduating. Each phase has its own questions, and
                each one deserves help.
              </p>
              <p className="font-medium text-[#09172e]">
                KTUSPOT is one of the ways we give that help, built with the
                students who are here today, for the ones who come next.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 4. HOW WE HELP: THE PILLARS */}
        <div className="space-y-24 sm:space-y-32">
          <Reveal>
            <div className="text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                How we help: the pillars
              </span>
            </div>
          </Reveal>

          {/* 01 TECHNOLOGY */}
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Cpu className="h-3.5 w-3.5" />
                  01 · Technology
                </span>
                <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                  Stop searching.{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    Start learning.
                  </span>
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                  Fast, reliable tools built around how KTU students actually
                  search: by scheme, branch, semester and course code. Less time
                  hunting through forwards, more time preparing.
                </p>
                <a
                  href={KTUSPOT_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
                >
                  <span>Open student tools</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#09172e]/8 pb-3.5">
                  <div className="flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5 text-[#2a5e8c]" />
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
                  <div className="flex items-center gap-1 rounded-full bg-[#eef5fc] p-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("papers")}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        activeTab === "papers"
                          ? "bg-white text-[#09172e] shadow-xs"
                          : "text-[#5b708e]"
                      }`}
                    >
                      Papers
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("syllabus")}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        activeTab === "syllabus"
                          ? "bg-white text-[#09172e] shadow-xs"
                          : "text-[#5b708e]"
                      }`}
                    >
                      Syllabus
                    </button>
                  </div>
                </div>

                <div className="mt-3.5">
                  <p className="font-mono text-[11px] text-[#2a5e8c]">
                    {course.code} · {course.scheme} Scheme · {course.semester}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#09172e]">
                    {course.title}
                  </p>

                  {activeTab === "papers" ? (
                    <div className="mt-3 space-y-2">
                      {course.papers.slice(0, 3).map((paper) => {
                        const checked = !deselected.includes(paper.id);
                        return (
                          <button
                            key={paper.id}
                            type="button"
                            onClick={() => togglePaper(paper.id)}
                            className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#f7faff] px-3 py-2 text-left transition-colors hover:bg-[#eef5fc] cursor-pointer"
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
            </div>
          </Reveal>

          {/* 02 INFORMATION */}
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 space-y-3 rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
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
                        Activity Points · 2019 &amp; 2024 Schemes
                      </p>
                      <p className="text-xs text-[#5b708e]">
                        120-point rules, 3 groups and official circular
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#5b708e]" />
                </a>

                <a
                  href="#notices"
                  className="flex items-center justify-between rounded-2xl bg-[#f7faff] p-4 transition-colors hover:bg-[#eaf3fc]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef5fc] text-[#2a5e8c]">
                      <Compass className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#09172e]">
                        Verified University Updates
                      </p>
                      <p className="text-xs text-[#5b708e]">
                        Circulars and scheme rules organised in one place
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5b708e]" />
                </a>
              </div>

              <div className="order-1 lg:order-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Info className="h-3.5 w-3.5" />
                  02 · Information
                </span>
                <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                  The right information,{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    at the right time.
                  </span>
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                  Syllabus, scheme rules, activity points and verified
                  university updates, organised so no student misses a deadline
                  or a graduation rule.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 03 COMMUNITY */}
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Users className="h-3.5 w-3.5" />
                  03 · Community
                </span>
                <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                  A KTU-wide{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    student family.
                  </span>
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                  Not another forward-only group. A welcoming space across
                  colleges where students meet, ask, share and help the next
                  batch. Students are participants and co-creators, not an
                  audience.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <Link
                    href="/community"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09172e] hover:text-[#2a5e8c]"
                  >
                    <span>Explore Community by KTUSpot</span>
                    <ArrowRight className="h-4 w-4 text-[#2a5e8c]" />
                  </Link>
                  <a
                    href={KTUSPOT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#5b708e] hover:text-[#09172e]"
                  >
                    <span>Join WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)] space-y-3">
                {[
                  {
                    tag: "ASK",
                    title: "Questions answered by peers who've been there",
                  },
                  {
                    tag: "SHARE",
                    title: "Flag missing papers, clarify rules, pass it forward",
                  },
                  {
                    tag: "BELONG",
                    title: "Students across Kerala colleges, not just one group",
                  },
                ].map((item) => (
                  <div
                    key={item.tag}
                    className="flex items-center gap-3 rounded-xl bg-[#f7faff] px-4 py-3"
                  >
                    <span className="shrink-0 rounded-full bg-[#dff0ff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1b4f9c]">
                      {item.tag}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#09172e]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 04 COLLABORATION */}
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)] space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                  How We Collaborate
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    "Spot real bottlenecks",
                    "Form student teams",
                    "Build practical fixes",
                    "Share across colleges",
                  ].map((step) => (
                    <div
                      key={step}
                      className="rounded-xl bg-[#f7faff] px-3.5 py-3 text-xs font-semibold text-[#09172e]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
                <a
                  href={KTUSPOT_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#09172e] px-4 py-3 text-white transition-colors hover:bg-[#2a5e8c]"
                >
                  <span className="text-xs font-medium">
                    Build or collaborate with us
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="order-1 lg:order-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Handshake className="h-3.5 w-3.5" />
                  04 · Collaboration
                </span>
                <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                  Build with us,{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    not just for us.
                  </span>
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                  Students spot a problem, form a team and build the fix, with
                  our support. Anyone who wants to help students can step in and
                  build together—we don&apos;t need to lead everything, we make
                  it possible.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 05 OPPORTUNITIES AND GROWTH */}
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Rocket className="h-3.5 w-3.5" />
                  05 · Opportunities and growth
                </span>
                <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                  Every phase brings{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    new questions.
                  </span>
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                  What to learn next, which project to build, where to apply. We
                  connect students with project ideas, hackathons, workshops,
                  internships, placements and the people who&apos;ve been there.
                </p>
              </div>

              <div className="rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { label: "Project ideas", icon: Compass },
                    { label: "Hackathons & workshops", icon: Rocket },
                    { label: "Internships & placements", icon: Briefcase },
                    { label: "People who've been there", icon: Users },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl bg-[#f7faff] px-3.5 py-3"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#dff0ff] text-[#2a5e8c]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#09172e]">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 5. EVERY PHASE */}
        <Reveal>
          <div id="about" className="pt-4">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                Every phase
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                One student, many phases.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Help at each one.
                </span>
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-3xl bg-white/90 p-6 shadow-[0_16px_40px_-22px_rgba(9,23,46,0.1)]"
                >
                  <span className="inline-block rounded-full bg-[#dff0ff] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#1b4f9c]">
                    {item.phase}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#09172e]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4f6482]">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-3 border-t border-[#09172e]/8 pt-3 text-xs leading-relaxed text-[#2a5e8c]">
                      {item.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 6. WHAT'S NEXT */}
        <Reveal>
          <div className="rounded-[28px] bg-white/85 p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xs">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                  What&apos;s next
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#09172e] sm:text-3xl leading-[1.15]">
                  Building the next steps together.
                </h2>
              </div>

              <ul className="flex-1 space-y-2.5">
                {WHATS_NEXT.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#f7faff] px-4 py-3 text-xs sm:text-sm font-medium text-[#09172e]"
                  >
                    <span>{item}</span>
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#889bb5]" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
