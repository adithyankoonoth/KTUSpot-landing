"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileQuestion,
  FolderOpen,
  MessageSquare,
  Search,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SCATTERED_SLIPS = [
  {
    id: "wa",
    icon: MessageSquare,
    tag: "WhatsApp · Forwarded",
    title: "IMG_20231104_WA0019.pdf",
    note: "“bro anyone has cst301 2022 qp??”",
    tilt: -2.6,
  },
  {
    id: "drive",
    icon: FolderOpen,
    tag: "Random Drive Folder",
    title: "New Folder (4) > S5_OLD > final_v2",
    note: "48 unsorted PDFs · mixed schemes",
    tilt: 2.2,
  },
  {
    id: "scan",
    icon: FileQuestion,
    tag: "Unclear Scan",
    title: "scan_doc_08_compressed.pdf",
    note: "Is this 2019 scheme or 2015?",
    tilt: -1.8,
  },
  {
    id: "search",
    icon: AlertCircle,
    tag: "Every Semester Again",
    title: "“Which syllabus applies to my batch?”",
    note: "3 group chats · broken links",
    tilt: 2.5,
  },
];

export function ProblemSection() {
  const [unified, setUnified] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="problem"
      className="relative overflow-hidden border-t border-[#09172e]/10 bg-[#eef5fc] py-20 sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Narrative Side */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2a5e8c]">
                01 · The Reality
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#09172e] sm:text-4xl lg:text-[2.85rem] leading-[1.1]">
                Finding the right resource{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  shouldn&apos;t be another subject to study.
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475b78] sm:text-lg">
                Every semester, KTU students search through WhatsApp groups,
                scattered PDFs, old links, forwarded messages, and countless
                folders just to find one question paper or the right syllabus.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-[#09172e]/12 bg-white p-5 sm:p-6 shadow-[0_14px_34px_-14px_rgba(9,23,46,0.12)]">
                <p className="text-lg font-bold text-[#09172e]">
                  What if everything you needed was already in one place?
                </p>
                <p className="mt-1.5 text-sm text-[#536885]">
                  Switch between the scattered reality and one organized
                  KTUSPOT course sheet.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setUnified(false)}
                    className={`min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                      !unified
                        ? "bg-[#09172e] text-white"
                        : "border border-[#09172e]/20 bg-white text-[#09172e] hover:bg-[#eef5fc]"
                    }`}
                  >
                    Before: Scattered chats
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnified(true)}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                      unified
                        ? "bg-[#2a5e8c] text-white shadow-sm"
                        : "border border-[#2a5e8c]/35 bg-[#eef5fc] text-[#1b4f9c] hover:bg-[#dff0ff]"
                    }`}
                  >
                    <span>After: Unified in KTUSPOT</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Tactile Paper Spread Side */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="relative rounded-3xl border border-[#09172e]/12 bg-white/75 p-5 sm:p-8 shadow-[0_24px_60px_-20px_rgba(9,23,46,0.14)] backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-[#09172e]/10 pb-4">
                  <span className="font-mono text-xs text-[#536885]">
                    {unified
                      ? "ORGANIZED BY COURSE CODE"
                      : "TYPICAL EXAM-WEEK SEARCH"}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-medium ${
                      unified
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {unified ? "1 Clean Workspace" : "4+ Dead Ends"}
                  </span>
                </div>

                {!unified ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {SCATTERED_SLIPS.map((slip, idx) => {
                      const Icon = slip.icon;
                      return (
                        <motion.div
                          key={slip.id}
                          layout
                          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            rotate: prefersReduced ? 0 : slip.tilt,
                          }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className="rounded-2xl border border-[#09172e]/14 bg-white p-4 shadow-[0_10px_24px_-12px_rgba(9,23,46,0.16)]"
                        >
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                            <Icon className="h-3.5 w-3.5" />
                            {slip.tag}
                          </span>
                          <p className="mt-2 truncate font-mono text-xs font-bold text-[#09172e]">
                            {slip.title}
                          </p>
                          <p className="mt-1 text-xs text-[#536885]">
                            {slip.note}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <motion.div
                    layout
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 rounded-2xl border border-[#2a5e8c]/30 bg-white p-5 sm:p-6 shadow-[0_16px_40px_-14px_rgba(42,94,140,0.2)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#09172e]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff0ff] text-[#1b4f9c]">
                          <Search className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-bold text-[#09172e]">
                              CST301
                            </span>
                            <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2a5e8c]">
                              2019 · S5
                            </span>
                          </div>
                          <p className="text-xs text-[#475b78]">
                            Formal Languages and Automata Theory
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Ready to download
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#09172e]/10 bg-[#f6f9fe] p-4">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2a5e8c]">
                          Tab 01 · Question Papers
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#09172e]">
                          Sorted by exam session
                        </p>
                        <p className="mt-1 text-xs text-[#536885]">
                          Untick what you don&apos;t need and download as ZIP
                          or Merged PDF.
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#09172e]/10 bg-[#f6f9fe] p-4">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2a5e8c]">
                          Tab 02 · Official Syllabus
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#09172e]">
                          Right beside the papers
                        </p>
                        <p className="mt-1 text-xs text-[#536885]">
                          Preview the official PDF outline inline or save it
                          directly.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
