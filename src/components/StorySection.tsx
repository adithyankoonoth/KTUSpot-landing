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
  Info,
  Lock,
  Rocket,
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
  const [gradPath, setGradPath] = useState<"career" | "startup">("career");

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
        {/* CORE JOURNEY STATEMENT */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
              The KTU Journey
            </span>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-5xl leading-[1.1] text-balance">
              From day one in college to{" "}
              <span className="font-serif italic font-normal text-[#2a5e8c]">
                what comes next.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#4f6482] sm:text-lg">
              Every KTU student enters with a destination ahead—whether
              stepping into a career or building a venture of their own. KTUSPOT
              exists to remove friction at every step along that road.
            </p>
          </div>
        </Reveal>

        {/* STEP 01 — TECHNOLOGY: SEMESTER ESSENTIALS */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                <Cpu className="h-3.5 w-3.5" />
                01 · Clear the Semester Noise
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Papers and syllabus,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  without the hunt.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Stop digging through forwarded WhatsApp PDFs and broken Drive
                folders. Search any course code to find papers and official
                syllabi together—free, with zero login.
              </p>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Search courses on ktuspot.in</span>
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

        {/* STEP 02 — INFORMATION: RULES & UPDATES */}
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
                      Important university updates kept clean and readable
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#5b708e]" />
              </a>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                <Info className="h-3.5 w-3.5" />
                02 · Clarity Along the Way
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Right information,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  at the right semester.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Graduation shouldn&apos;t catch you by surprise. Understand your
                scheme, activity point groups, and university circulars before
                deadlines arrive.
              </p>
            </div>
          </div>
        </Reveal>

        {/* STEP 03 — COMMUNITY & EXPOSURE (IN ITS RIGHTFUL PLACE IN THE JOURNEY) */}
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                <Users className="h-3.5 w-3.5" />
                03 · Community &amp; Exposure
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Not walking{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  college alone.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Our student community brings belonging and early exposure—connecting
                students with peers, hackathons, and campus opportunities from
                year one instead of year four.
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

            <div className="rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)] space-y-2.5">
              {[
                {
                  stage: "YEAR 1",
                  title: "Find your footing early",
                  desc: "Get oriented on schemes, peers, and where to ask questions.",
                },
                {
                  stage: "YEAR 2–3",
                  title: "Get exposed to building & communities",
                  desc: "Discover hackathons, student orgs, and real-world projects.",
                },
                {
                  stage: "YEAR 4",
                  title: "Pass it on to the next batch",
                  desc: "Share notes, flag missing papers, and guide incoming juniors.",
                },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="flex items-start gap-3 rounded-xl bg-[#f7faff] px-4 py-3"
                >
                  <span className="mt-0.5 shrink-0 rounded-full bg-[#dff0ff] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1b4f9c]">
                    {item.stage}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#09172e]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#5b708e]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* STEP 04 — GRADUATION & BEYOND (CAREER OR STARTUP) + WHAT'S NEXT */}
        <Reveal>
          <div
            id="about"
            className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16"
          >
            <div className="order-2 lg:order-1 space-y-3 rounded-[28px] bg-white/90 p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(9,23,46,0.1)]">
              <div className="flex items-center justify-between border-b border-[#09172e]/8 pb-3">
                <span className="font-mono text-xs text-[#5b708e]">
                  Where your KTU journey leads
                </span>
                <div className="flex items-center gap-1 rounded-full bg-[#eef5fc] p-0.5">
                  <button
                    type="button"
                    onClick={() => setGradPath("career")}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      gradPath === "career"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e]"
                    }`}
                  >
                    Career / Job
                  </button>
                  <button
                    type="button"
                    onClick={() => setGradPath("startup")}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      gradPath === "startup"
                        ? "bg-[#09172e] text-white"
                        : "text-[#5b708e]"
                    }`}
                  >
                    Start Your Own
                  </button>
                </div>
              </div>

              {gradPath === "career" ? (
                <div className="rounded-2xl bg-[#f7faff] p-4">
                  <div className="flex items-center gap-2.5 text-[#09172e]">
                    <Briefcase className="h-4 w-4 text-[#2a5e8c]" />
                    <p className="text-sm font-semibold">
                      Graduate ready for your career
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5b708e]">
                    Clear backlogs faster, stay on top of credits &amp; activity
                    points, and spend less energy fighting semester logistics so
                    you can focus on skills and placements.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#f7faff] p-4">
                  <div className="flex items-center gap-2.5 text-[#09172e]">
                    <Rocket className="h-4 w-4 text-[#2a5e8c]" />
                    <p className="text-sm font-semibold">
                      Launch a startup or venture of your own
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5b708e]">
                    With academic clarity handled and early exposure to builders
                    and communities, students get the headspace to experiment,
                    collaborate, and start something of their own.
                  </p>
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                <div className="flex items-center justify-between rounded-xl border border-dashed border-[#09172e]/15 bg-[#fbfdff] px-3.5 py-2.5">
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
                <div className="flex items-center justify-between rounded-xl border border-dashed border-[#09172e]/15 bg-[#fbfdff] px-3.5 py-2.5">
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

            <div className="order-1 lg:order-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                04 · Beyond Graduation
              </span>
              <h3 className="mt-2.5 text-3xl font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.1] text-balance">
                Ready for a job,{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  or to build your own.
                </span>
              </h3>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4f6482]">
                Whether your path after KTU is landing a role you love or
                starting your own company, KTUSPOT is built to support you—along
                with student orgs and partners collaborating with us.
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
