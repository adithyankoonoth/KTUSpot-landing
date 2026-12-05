"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckSquare,
  Download,
  FileText,
  RotateCcw,
  Search,
} from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function IntroSection() {
  const [view, setView] = useState<"search" | "results">("search");

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#699cd4] via-[#2a5e8c] to-[#123770] py-24 sm:py-32 text-white"
    >
      {/* Soft atmospheric cloud highlights matching live ktuspot.in sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.28),transparent_42%),radial-gradient(circle_at_82%_26%,rgba(255,255,255,0.22),transparent_48%),radial-gradient(circle_at_50%_95%,rgba(9,23,46,0.45),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-white/35 bg-white/15 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              MADE FOR KTU STUDENTS
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] leading-[1.04]">
              Meet KTUSPOT.
            </h2>
            <p className="mt-3 font-serif italic text-3xl text-[#dff0ff] sm:text-4xl">
              Less searching. More learning.
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              An academic resource platform built with KTU students in mind—to
              make finding question papers, syllabi, and university guidelines
              simpler, faster, and completely free.
            </p>
            <div className="mt-5">
              <a
                href={KTUSPOT_LINKS.about}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white/90 underline decoration-white/50 underline-offset-4 hover:text-white"
              >
                <span>Read our story on ktuspot.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Realistic Product Composition floating in the KTUSPOT sky */}
        <Reveal delay={0.12}>
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-white/25 bg-[#09172e]/92 shadow-[0_36px_90px_-20px_rgba(4,12,28,0.65)] backdrop-blur-md">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#061022] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="ml-2 rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-white/80">
                  https://www.ktuspot.in/
                </span>
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 p-1">
                <button
                  type="button"
                  onClick={() => setView("search")}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    view === "search"
                      ? "bg-white text-[#09172e]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  01. Home Search
                </button>
                <button
                  type="button"
                  onClick={() => setView("results")}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    view === "results"
                      ? "bg-white text-[#09172e]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  02. CST301 Results
                </button>
              </div>
            </div>

            {/* Authentic KTUSPOT Sky Viewport */}
            <div className="relative min-h-[400px] bg-gradient-to-br from-[#5d87b2] via-[#2a5e8c] to-[#0c3c86] p-6 sm:p-10">
              <div className="relative flex items-center justify-between">
                <KtuspotLogo showSlogan size="sm" tone="light" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  Menu ▾
                </span>
              </div>

              {view === "search" ? (
                <div className="relative mx-auto mt-10 max-w-2xl text-center">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl [text-shadow:0_2px_20px_rgba(2,20,50,0.45)]">
                    How can I support your{" "}
                    <span className="underline decoration-white decoration-2 underline-offset-4">
                      learning
                    </span>{" "}
                    today?
                  </h3>
                  <p className="mt-3 text-sm text-white/90 sm:text-base">
                    Free KTU question papers and syllabus to download. Covers
                    2019 scheme and 2024 scheme.
                  </p>
                  <p className="mt-5 text-xs text-white/90 underline underline-offset-4">
                    Set your branch (puts your courses first)
                  </p>

                  <div className="mx-auto mt-4 flex max-w-xl items-center justify-between rounded-full border border-white/25 bg-[#091830]/75 px-4 py-2 backdrop-blur-md">
                    <span className="flex items-center gap-2.5 font-mono text-xs sm:text-sm text-white/85">
                      <Search className="h-4 w-4 text-white/75" />
                      Try &apos;PH100&apos; or &apos;Engineering Physics&apos;..
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs font-medium text-white/90">
                      Trending
                    </span>
                    {["MCN401", "MAT101", "MAT102"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/25 bg-black/25 px-3 py-1 font-mono text-xs text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="relative mx-auto mt-8 max-w-3xl">
                  <div className="flex items-end justify-between">
                    <div className="flex items-end gap-1">
                      <span className="rounded-t-xl bg-[#162033] px-4 py-2 text-xs font-semibold text-white">
                        Question Papers
                      </span>
                      <span className="rounded-t-xl bg-[#162033]/60 px-4 py-2 text-xs font-medium text-white/80">
                        Syllabus
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setView("search")}
                      className="mb-1 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/45 px-3 py-1.5 text-xs text-white hover:bg-black/65 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Search Again
                    </button>
                  </div>

                  <div className="rounded-b-2xl rounded-tr-2xl border border-white/15 bg-[#0c1422]/95 p-4 sm:p-5 text-white shadow-2xl">
                    <p className="text-xs sm:text-sm text-white/85">
                      <strong className="text-white">Results for CST301.</strong>{" "}
                      Select the papers you want to download.
                    </p>
                    <div className="mt-3 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#141d2e]">
                      {[
                        "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, NOVEMBER 2024",
                        "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, JUNE 2024",
                        "CST301 FORMAL LANGUAGES AND AUTOMATA THEORY, DECEMBER 2023",
                      ].map((row) => (
                        <div
                          key={row}
                          className="flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm text-white/90"
                        >
                          <CheckSquare className="h-4 w-4 shrink-0 text-[#5da3f5]" />
                          <span className="truncate font-medium">{row}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-lg border border-white/20 px-3 py-1.5 font-mono text-xs text-white/80">
                        3 of 3 selected
                      </span>
                      <a
                        href={KTUSPOT_LINKS.home}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-[#dff0ff]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Open live KTUSPOT
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-white/80">
                <span>© 2026 KTUSPOT · About Us · Contact</span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <FileText className="h-3 w-3" />
                  Actual ktuspot.in interface
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
