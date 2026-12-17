"use client";

import React, { useState } from "react";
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
    description: "Projects, labs, events, and practical skills.",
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

const PRINCIPLES = [
  {
    title: "Students first",
    desc: "Decisions begin with a real student need.",
  },
  {
    title: "Core resources stay free",
    desc: "Essential academic support remains accessible without a subscription.",
  },
  {
    title: "Never sell student data",
    desc: "Student information is not a commodity.",
  },
  {
    title: "Trust before growth",
    desc: "Accuracy, transparency, and student welfare come before reach.",
  },
  {
    title: "Choice, not pressure",
    desc: "No spam, manipulative notifications, or forced participation.",
  },
  {
    title: "Build with students",
    desc: "Listen to students and enable them to shape the ecosystem.",
  },
  {
    title: "Evidence over assumptions",
    desc: "Validate needs and measure whether a solution actually helps.",
  },
  {
    title: "Focus before expansion",
    desc: "Build a dependable foundation before opening too many workstreams.",
  },
  {
    title: "Sustainable by design",
    desc: "Grow at a pace the team can responsibly maintain.",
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
      className="relative bg-gradient-to-b from-[#f6faff] via-[#f2f7fe] to-[#eef5fc] py-16 sm:py-32"
    >
      <div className="mx-auto max-w-[1040px] space-y-16 px-5 sm:space-y-32 sm:px-8">
        {/* 4. HOW WE SOLVE IT: THE 5 PILLARS */}
        <div className="space-y-16 sm:space-y-28">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                How we help: the pillars
              </span>
              <h2 className="mt-2.5 sm:mt-3 text-[2rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-5xl leading-[1.08] text-balance">
                Five ways we support{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  every stage.
                </span>
              </h2>
            </div>
          </Reveal>

          {/* 01 TECHNOLOGY */}
          <Reveal>
            <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Cpu className="h-3.5 w-3.5" />
                  01 · Technology
                </span>
                <h3 className="mt-2 sm:mt-2.5 text-[1.75rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                  Stop searching.{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    Start learning.
                  </span>
                </h3>
                <p className="mt-3 sm:mt-4 max-w-sm text-[15px] sm:text-base leading-relaxed text-[#4f6482]">
                  Technology should serve the student experience—prioritizing
                  discoverability, speed, reliability, and privacy so less time
                  goes into hunting through forwards.
                </p>
                <a
                  href={KTUSPOT_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 sm:mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
                >
                  <span>Open student tools</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="min-w-0 overflow-hidden rounded-3xl sm:rounded-[28px] border border-[#09172e]/8 bg-white/95 p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(9,23,46,0.12)]">
                <div className="flex flex-col gap-2.5 border-b border-[#09172e]/8 pb-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#2a5e8c]" />
                    {["CST301", "CST201", "GYEST104"].map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setActiveCode(code)}
                        className={`min-h-9 shrink-0 rounded-full px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer sm:min-h-0 sm:py-1 ${
                          activeCode === code
                            ? "bg-[#09172e] text-white"
                            : "bg-[#eef5fc] text-[#475b78] hover:text-[#09172e]"
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                  <div className="grid w-full grid-cols-2 items-center gap-1 rounded-full bg-[#eef5fc] p-1 sm:flex sm:w-auto sm:p-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("papers")}
                      className={`min-h-8 rounded-full px-3 py-1 text-xs sm:min-h-0 sm:text-[11px] font-medium transition-colors cursor-pointer ${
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
                      className={`min-h-8 rounded-full px-3 py-1 text-xs sm:min-h-0 sm:text-[11px] font-medium transition-colors cursor-pointer ${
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
                            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-[#f7faff] px-3 py-2.5 text-left transition-colors hover:bg-[#eef5fc] cursor-pointer"
                          >
                            <span className="flex flex-1 items-center gap-2.5 min-w-0">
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
            <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 min-w-0 space-y-3 rounded-3xl sm:rounded-[28px] border border-[#09172e]/8 bg-white/95 p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(9,23,46,0.12)]">
                <a
                  href={KTUSPOT_LINKS.activityPoints2024}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#f7faff] p-3.5 sm:p-4 transition-colors hover:bg-[#eaf3fc]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dff0ff] text-[#2a5e8c]">
                      <Award className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#09172e]">
                        Activity Points · 2019 &amp; 2024 Schemes
                      </p>
                      <p className="text-xs text-[#5b708e]">
                        120-point rules, 3 groups and official circular
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5b708e]" />
                </a>

                <a
                  href="#notices"
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#f7faff] p-3.5 sm:p-4 transition-colors hover:bg-[#eaf3fc]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef5fc] text-[#2a5e8c]">
                      <Compass className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#09172e]">
                        Verified University Updates
                      </p>
                      <p className="text-xs text-[#5b708e]">
                        Exam guidance and circulars organised in one place
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5b708e]" />
                </a>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    "By scheme & branch",
                    "Course syllabus",
                    "Lab references",
                    "Accuracy over raw count",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#eef5fc] px-2.5 py-1 font-mono text-[10px] text-[#2a5e8c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Info className="h-3.5 w-3.5" />
                  02 · Information
                </span>
                <h3 className="mt-2 sm:mt-2.5 text-[1.75rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                  The right information,{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    at the right time.
                  </span>
                </h3>
                <p className="mt-3 sm:mt-4 max-w-sm text-[15px] sm:text-base leading-relaxed text-[#4f6482]">
                  Question papers, syllabus, scheme rules, activity points, and
                  verified academic updates—accuracy and clarity matter more
                  than simply piling up files.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 03 COMMUNITY (Concise brief linking to /community/) */}
          <Reveal>
            <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Users className="h-3.5 w-3.5" />
                  03 · Community
                </span>
                <h3 className="mt-2 sm:mt-2.5 text-[1.75rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                  A KTU-wide{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    student family.
                  </span>
                </h3>
                <p className="mt-3 sm:mt-4 max-w-sm text-[15px] sm:text-base leading-relaxed text-[#4f6482]">
                  Not another link-forwarding group. An open space across
                  colleges where students meet, ask, share, and co-create what
                  comes next.
                </p>
                <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href="/community/"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#09172e] hover:text-[#2a5e8c]"
                  >
                    <span>Explore Community by KTUSpot</span>
                    <ArrowRight className="h-4 w-4 text-[#2a5e8c]" />
                  </a>
                  <a
                    href={KTUSPOT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-[#5b708e] hover:text-[#09172e]"
                  >
                    <span>Join WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <a
                href="/community/"
                className="group block min-w-0 rounded-3xl sm:rounded-[28px] bg-[#071326] p-5 sm:p-8 text-white shadow-[0_24px_60px_-20px_rgba(9,23,46,0.35)] transition-transform hover:-translate-y-1 active:scale-[0.99]"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#77d4ff]">
                    Community by KTUSpot
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#77d4ff] transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-4 sm:mt-5 text-lg font-medium tracking-tight sm:text-2xl">
                  &ldquo;Should we need a name for the community?&rdquo;
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#a6c2e2]">
                  Step inside the interactive community story—built around
                  belonging, building together, and early exposure.
                </p>
              </a>
            </div>
          </Reveal>

          {/* 04 COLLABORATION */}
          <Reveal>
            <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="order-2 lg:order-1 min-w-0 rounded-3xl sm:rounded-[28px] border border-[#09172e]/8 bg-white/95 p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(9,23,46,0.12)] space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                  Build &amp; Contribute Together
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                  {[
                    "Spot a recurring problem",
                    "Form a student team",
                    "Build a small fix with support",
                    "Contribute corrections & links",
                  ].map((step) => (
                    <div
                      key={step}
                      className="rounded-xl bg-[#f7faff] px-3.5 py-2.5 sm:py-3 text-xs font-semibold text-[#09172e]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
                <a
                  href={KTUSPOT_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-[#09172e] px-4 py-3 text-white transition-colors hover:bg-[#2a5e8c]"
                >
                  <span className="text-xs font-medium">
                    Propose a tool or contribute resources
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>

              <div className="order-1 lg:order-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Handshake className="h-3.5 w-3.5" />
                  04 · Collaboration
                </span>
                <h3 className="mt-2 sm:mt-2.5 text-[1.75rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                  Build with us,{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    not just for us.
                  </span>
                </h3>
                <p className="mt-3 sm:mt-4 max-w-sm text-[15px] sm:text-base leading-relaxed text-[#4f6482]">
                  Students can identify a recurring bottleneck, form a team, and
                  build a fix with our support—or contribute resources,
                  explanations, and corrections that help every batch after them.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 05 OPPORTUNITIES AND GROWTH */}
          <Reveal>
            <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  <Rocket className="h-3.5 w-3.5" />
                  05 · Opportunities and growth
                </span>
                <h3 className="mt-2 sm:mt-2.5 text-[1.75rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                  Every phase brings{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    new questions.
                  </span>
                </h3>
                <p className="mt-3 sm:mt-4 max-w-sm text-[15px] sm:text-base leading-relaxed text-[#4f6482]">
                  As the foundation matures, we aim to connect students with
                  project ideas, workshops, learning paths, and work-readiness
                  guidance that fit where they are right now.
                </p>
              </div>

              <div className="min-w-0 overflow-hidden rounded-3xl sm:rounded-[28px] border border-[#09172e]/8 bg-white/95 p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(9,23,46,0.12)]">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { label: "Mini & final-year projects", icon: Compass },
                    { label: "Buildathons & workshops", icon: Rocket },
                    { label: "Internships & placements", icon: Briefcase },
                    { label: "Peers & mentors", icon: Users },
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
                        <span className="min-w-0 text-xs sm:text-sm font-medium text-[#09172e]">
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
          <div id="about" className="pt-2 sm:pt-4">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                Every phase
              </span>
              <h2 className="mt-2.5 sm:mt-3 text-[1.85rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1] text-balance">
                One student, many phases.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  Help at each one.
                </span>
              </h2>
            </div>

            <div className="mt-8 sm:mt-10 grid gap-3.5 sm:gap-4 sm:grid-cols-2">
              {PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-2xl sm:rounded-3xl border border-[#09172e]/8 bg-white/95 p-5 sm:p-6 shadow-[0_16px_40px_-22px_rgba(9,23,46,0.1)]"
                >
                  <span className="inline-block rounded-full bg-[#dff0ff] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#1b4f9c]">
                    {item.phase}
                  </span>
                  <h3 className="mt-2.5 sm:mt-3 text-lg sm:text-xl font-semibold text-[#09172e]">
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

        {/* PRINCIPLES — Clean Hairline Editorial Index (no noisy boxes) */}
        <Reveal>
          <div className="pt-2 sm:pt-4">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                Guiding Principles
              </span>
              <h2 className="mt-2.5 sm:mt-3 text-[1.85rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1]">
                Built responsibly,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  students first.
                </span>
              </h2>
            </div>

            <div className="mt-7 sm:mt-8 grid gap-x-10 gap-y-5 sm:gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((p, idx) => (
                <div
                  key={p.title}
                  className="border-t border-[#09172e]/14 pt-3.5 sm:pt-4"
                >
                  <span className="font-mono text-[10px] text-[#2a5e8c]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-[#09172e]">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5b708e]">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 6. WHAT'S NEXT */}
        <Reveal>
          <div className="rounded-3xl sm:rounded-[28px] border border-[#09172e]/8 bg-white/90 p-5 sm:p-9 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
            <div className="flex flex-col gap-5 sm:gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xs">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
                  What&apos;s next
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#09172e] sm:text-3xl leading-[1.15]">
                  Focus before expansion.
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5b708e]">
                  We grow step by step—only adding what we can maintain well.
                </p>
              </div>

              <ul className="min-w-0 flex-1 space-y-2 sm:space-y-2.5">
                {WHATS_NEXT.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#f7faff] px-3.5 sm:px-4 py-3 text-xs sm:text-sm font-medium text-[#09172e]"
                  >
                    <span className="min-w-0">{item}</span>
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
