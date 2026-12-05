"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckSquare,
  Compass,
  Cpu,
  Handshake,
  Info,
  Lock,
  Search,
  Square,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS, SAMPLE_COURSES } from "@/data/ktuspot";

export function StorySection() {
  const [activeCode, setActiveCode] = useState<string>("CST301");
  const [activeTab, setActiveTab] = useState<"papers" | "syllabus">("papers");
  const [deselected, setDeselected] = useState<string[]>([]);
  const [onboardingView, setOnboardingView] = useState<"early" | "late">("early");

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
        {/* CORE IDEOLOGY OPENING */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
              Our Philosophy
            </span>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-5xl leading-[1.1] text-balance">
              Everything we become is shaped by{" "}
              <span className="font-serif italic font-normal text-[#2a5e8c]">
                what we&apos;re exposed to.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#4f6482] sm:text-lg">
              Too many students only discover communities, hackathons, and the
              right tools in their final years—not for lack of ability, but
              because exposure arrived too late. KTUSPOT exists to bring that
              exposure to students faster.
            </p>
          </div>
        </Reveal>

        {/* PILLAR 01 — TECHNOLOGY */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                <Cpu className="h-3.5 w-3.5" />
                01 · Technology
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                One way to help a student is{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  through technology.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Instead of spending hours hunting through forwarded WhatsApp
                PDFs and dead Drive links, simple tools give students back
                their time to learn and build.
              </p>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Try the live course lookup</span>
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

        {/* PILLAR 02 — INFORMATION */}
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
                      2024 &amp; 2019 Activity Points Guide
                    </p>
                    <p className="text-xs text-[#5b708e]">
                      120 total points · 40 min across 3 groups · Official
                      circular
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
                      KTU Circulars &amp; Updates Board
                    </p>
                    <p className="text-xs text-[#5b708e]">
                      Clear academic updates without digging through chats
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
                Clear guidance{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  before confusion hits.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Students shouldn&apos;t miss deadlines or graduation rules just
                because information is scattered. We organize official syllabi,
                scheme rules, and university updates clearly.
              </p>
            </div>
          </div>
        </Reveal>

        {/* PILLAR 03 — COMMUNITY & EARLY EXPOSURE */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                <Users className="h-3.5 w-3.5" />
                03 · Community
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Belonging that creates{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  early exposure.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Community builds a strong sense of belonging—where one peer
                conversation can change a student&apos;s trajectory. Onboarding
                first-years early helps them grow years ahead.
              </p>
              <a
                href={KTUSPOT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Join our WhatsApp community</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <div className="flex items-center justify-between border-b border-[#09172e]/8 pb-3">
                <span className="font-mono text-xs text-[#5b708e]">
                  When exposure happens
                </span>
                <div className="flex items-center gap-1 rounded-full bg-[#eef5fc] p-0.5">
                  <button
                    type="button"
                    onClick={() => setOnboardingView("early")}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      onboardingView === "early"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e]"
                    }`}
                  >
                    Year 1 Onboarding
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnboardingView("late")}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      onboardingView === "late"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e]"
                    }`}
                  >
                    Without Community
                  </button>
                </div>
              </div>

              {onboardingView === "early" ? (
                <div className="mt-4 space-y-2.5">
                  {[
                    {
                      sem: "SEM 1–2",
                      title: "Onboarded early",
                      desc: "Clarity on scheme, peers, and where to look from day one.",
                    },
                    {
                      sem: "SEM 3–4",
                      title: "Building & exploring",
                      desc: "Discovering hackathons, projects, and communities early.",
                    },
                    {
                      sem: "SEM 5–8",
                      title: "Compounding growth",
                      desc: "Leading initiatives and passing exposure down to juniors.",
                    },
                  ].map((step) => (
                    <div
                      key={step.sem}
                      className="flex items-start gap-3 rounded-xl bg-[#f7faff] px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 shrink-0 rounded-full bg-[#dff0ff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1b4f9c]">
                        {step.sem}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#09172e]">
                          {step.title}
                        </p>
                        <p className="text-xs text-[#5b708e]">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {[
                    {
                      sem: "SEM 1–4",
                      title: "Figuring it out alone",
                      desc: "Hunting scattered PDFs and missing out on student circles.",
                    },
                    {
                      sem: "SEM 6–7",
                      title: "Late discovery",
                      desc: "Finding out about hackathons, building, and communities late.",
                    },
                  ].map((step) => (
                    <div
                      key={step.sem}
                      className="flex items-start gap-3 rounded-xl bg-[#fbfdff] border border-dashed border-[#09172e]/12 px-3.5 py-3"
                    >
                      <span className="mt-0.5 shrink-0 rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                        {step.sem}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#09172e]">
                          {step.title}
                        </p>
                        <p className="text-xs text-[#5b708e]">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* PILLAR 04 — COLLABORATION */}
        <Reveal>
          <div
            id="about"
            className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16"
          >
            <div className="order-2 lg:order-1 space-y-3 rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <div className="rounded-2xl bg-[#f7faff] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                  What&apos;s Next Together
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-xl border border-dashed border-[#09172e]/15 bg-white px-3.5 py-2.5">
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
                  <div className="flex items-center justify-between rounded-xl border border-dashed border-[#09172e]/15 bg-white px-3.5 py-2.5">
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

              <a
                href={KTUSPOT_LINKS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#09172e] px-4 py-3.5 text-white transition-colors hover:bg-[#2a5e8c]"
              >
                <span className="text-xs font-medium">
                  Partner or collaborate with KTUSPOT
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
                Growing together{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  with student orgs.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Real exposure grows when communities collaborate. We team up
                with campus clubs, student organizations, and contributors so
                opportunities reach students faster across Kerala.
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
