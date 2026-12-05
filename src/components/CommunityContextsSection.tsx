"use client";

import React from "react";
import {
  Award,
  BookOpenCheck,
  Compass,
  FileSearch,
  GraduationCap,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CommunityContextsSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6f9fe] py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-daylight-grid"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2a5e8c]">
                04 · Built for Every KTU Student
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09172e] sm:text-5xl leading-[1.08]">
                Different branches. Different semesters.{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  One shared journey.
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#475b78] sm:text-lg">
                Whether you&apos;re just beginning your engineering journey or
                preparing for your final semester, KTUSPOT is here to make the
                academic side a little easier.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Art-directed Editorial Collage */}
        <div className="mt-12 grid gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* 1. First-year students */}
          <Reveal className="md:col-span-3 lg:col-span-4" delay={0.04}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/12 bg-white p-6 shadow-[0_14px_30px_-16px_rgba(9,23,46,0.12)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff0ff] text-[#1b4f9c]">
                    <Compass className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#536885]">
                    SEM 01–02
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#09172e]">
                  First-year students figuring out their semester
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475b78]">
                  New to KTU course codes and schemes? Set your branch and
                  semester once to put your S1/S2 subjects right up front.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#09172e]/10 pt-4 font-mono text-[11px] text-[#2a5e8c]">
                <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5">
                  MAT101
                </span>
                <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5">
                  MAT102
                </span>
                <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5">
                  GYEST104
                </span>
              </div>
            </div>
          </Reveal>

          {/* 2. Exam prep wide spread */}
          <Reveal className="md:col-span-3 lg:col-span-8" delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#2a5e8c]/25 bg-gradient-to-br from-[#ffffff] via-[#f6faff] to-[#e6f1fc] p-6 sm:p-8 shadow-[0_18px_40px_-18px_rgba(42,94,140,0.2)]">
              <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-7">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2a5e8c]">
                    <GraduationCap className="h-4 w-4" />
                    University Exam Preparation
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-normal text-[#09172e] sm:text-[2rem] leading-[1.15]">
                    Students preparing for university examinations
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475b78] sm:text-base">
                    Instead of hunting down individual PDFs the night before an
                    exam, select the sessions you need and export one Merged PDF
                    or ZIP archive.
                  </p>
                </div>
                <div className="sm:col-span-5">
                  <div className="rounded-xl border border-[#09172e]/12 bg-white p-4 font-mono text-xs shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#536885]">
                      Batch Revision Kit
                    </p>
                    <div className="mt-2.5 space-y-2 text-[#09172e]">
                      <div className="flex items-center justify-between">
                        <span>NOV 2024</span>
                        <span className="font-semibold text-emerald-700">
                          Selected
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>JUN 2024</span>
                        <span className="font-semibold text-emerald-700">
                          Selected
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>DEC 2023</span>
                        <span className="font-semibold text-emerald-700">
                          Selected
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 rounded-lg bg-[#09172e] px-3 py-1.5 text-center font-sans text-xs font-semibold text-white">
                      Merged PDF Ready
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3. Searching PYQs */}
          <Reveal className="md:col-span-2 lg:col-span-4" delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/12 bg-white p-6 shadow-[0_14px_30px_-16px_rgba(9,23,46,0.1)]">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef5fc] text-[#09172e]">
                  <FileSearch className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#09172e]">
                  Searching for previous-year questions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475b78]">
                  Type either the course code or the subject name—suggestions
                  surface the matching scheme and department right away.
                </p>
              </div>
              <p className="mt-5 font-mono text-[11px] text-[#536885]">
                Code or Subject Name lookup
              </p>
            </div>
          </Reveal>

          {/* 4. Activity point checks */}
          <Reveal className="md:col-span-2 lg:col-span-4" delay={0.14}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#09172e]/12 bg-white p-6 shadow-[0_14px_30px_-16px_rgba(9,23,46,0.1)]">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff0ff] text-[#1b4f9c]">
                  <Award className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#09172e]">
                  Checking activity point requirements
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475b78]">
                  Verify whether an NSS camp, internship, or technical event
                  counts under Group I, II, or III before graduation.
                </p>
              </div>
              <p className="mt-5 font-mono text-[11px] font-semibold text-[#2a5e8c]">
                2019 &amp; 2024 Scheme Guides
              </p>
            </div>
          </Reveal>

          {/* 5. Exploring notes & learning materials */}
          <Reveal className="md:col-span-2 lg:col-span-4" delay={0.18}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#09172e]/24 bg-[#eef5fc]/65 p-6">
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#09172e]">
                  Exploring notes &amp; upcoming materials
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475b78]">
                  Study Resources are actively being shaped with student
                  feedback. Spot a missing paper or bottleneck? Flag it directly
                  with the community.
                </p>
              </div>
              <p className="mt-5 font-mono text-[11px] font-semibold text-amber-800">
                Expanding continuously with students
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
