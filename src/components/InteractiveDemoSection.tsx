"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckSquare,
  FileText,
  Info,
  Search,
  Square,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS, SAMPLE_COURSES } from "@/data/ktuspot";

const SEMESTERS = ["All", "S1", "S3", "S5", "S7"] as const;
const BRANCHES = [
  "All Branches",
  "Computer Science & Engineering",
  "First Year / Common",
  "All Engineering Branches",
] as const;

export function InteractiveDemoSection() {
  const [scheme, setScheme] = useState<"All" | "2019" | "2024">("2019");
  const [branch, setBranch] = useState<string>("All Branches");
  const [semester, setSemester] = useState<string>("All");
  const [query, setQuery] = useState<string>("CST301");
  const [selectedCode, setSelectedCode] = useState<string>("CST301");
  const [activeTab, setActiveTab] = useState<"papers" | "syllabus">("papers");
  const [downloadMode, setDownloadMode] = useState<"zip" | "merged">("zip");
  const [deselectedIds, setDeselectedIds] = useState<string[]>([]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_COURSES.filter((c) => {
      if (scheme !== "All" && c.scheme !== scheme) return false;
      if (branch !== "All Branches" && c.branch !== branch) return false;
      if (semester !== "All" && c.semester !== semester) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)
      );
    });
  }, [scheme, branch, semester, query]);

  const activeCourse = useMemo(() => {
    return (
      filteredCourses.find((c) => c.code === selectedCode) ??
      filteredCourses[0] ??
      SAMPLE_COURSES.find((c) => c.code === selectedCode) ??
      SAMPLE_COURSES[0]
    );
  }, [filteredCourses, selectedCode]);

  const selectedCount = activeCourse.papers.filter(
    (p) => !deselectedIds.includes(p.id)
  ).length;

  const togglePaper = (id: string) => {
    setDeselectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllPapers = () => {
    const coursePaperIds = activeCourse.papers.map((p) => p.id);
    if (selectedCount === activeCourse.papers.length) {
      setDeselectedIds((prev) => Array.from(new Set([...prev, ...coursePaperIds])));
    } else {
      setDeselectedIds((prev) =>
        prev.filter((id) => !coursePaperIds.includes(id))
      );
    }
  };

  const selectCourse = (code: string) => {
    const found = SAMPLE_COURSES.find((c) => c.code === code);
    if (found) {
      setSelectedCode(found.code);
      setQuery(found.code);
      setScheme(found.scheme);
      setSemester("All");
      setBranch("All Branches");
    }
  };

  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-[#0b1b36] py-24 sm:py-32 text-white"
    >
      {/* Signature KTUSPOT Midnight Navy Blueprint Grid (matching ktuspot.in Menu overlay) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-navy-grid"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#77d4ff]">
              03 · Interactive Demonstration
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.08]">
              Finding a resource{" "}
              <span className="font-serif italic font-normal text-[#b8e6fe]">
                should be this simple.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/75 sm:text-base">
              Test the discovery workflow with sample courses like{" "}
              <code className="font-mono text-[#77d4ff]">CST301</code>,{" "}
              <code className="font-mono text-[#77d4ff]">CST201</code>, or{" "}
              <code className="font-mono text-[#77d4ff]">GYEST104</code>.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/15 bg-white text-[#09172e] shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
            {/* Honest Simulation Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#09172e]/10 bg-[#eef5fc] px-5 py-3 text-xs text-[#3b4f6b]">
              <span className="inline-flex items-center gap-2 font-mono">
                <Info className="h-3.5 w-3.5 text-[#2a5e8c]" />
                Interactive Workflow Preview — Mirrors ktuspot.in. Actual files
                download on the live site.
              </span>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#1b4f9c] hover:underline"
              >
                <span>Open live ktuspot.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left Filter Controls */}
              <div className="border-b border-[#09172e]/10 bg-[#f8fbff] p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div>
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#536885]">
                    Scheme
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(["2019", "2024", "All"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setScheme(s)}
                        className={`min-h-10 rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          scheme === s
                            ? "bg-[#09172e] text-white"
                            : "border border-[#09172e]/18 bg-white text-[#09172e] hover:bg-[#eef5fc]"
                        }`}
                      >
                        {s === "All" ? "Both Schemes" : `${s} Scheme`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="demo-branch"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#536885]"
                  >
                    Branch / Department
                  </label>
                  <select
                    id="demo-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#09172e]/18 bg-white px-3.5 py-2.5 text-sm font-medium text-[#09172e] outline-none focus:border-[#2a5e8c]"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#536885]">
                    Semester
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SEMESTERS.map((sem) => (
                      <button
                        key={sem}
                        type="button"
                        onClick={() => setSemester(sem)}
                        className={`min-h-9 rounded-full px-3.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          semester === sem
                            ? "bg-[#2a5e8c] text-white"
                            : "border border-[#09172e]/18 bg-white text-[#09172e] hover:bg-[#eef5fc]"
                        }`}
                      >
                        {sem}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="demo-search"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#536885]"
                  >
                    Course Code or Subject Name
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#536885]" />
                    <input
                      id="demo-search"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Try 'CST301' or 'Data Structures'..."
                      className="w-full rounded-full border border-[#09172e]/20 bg-white py-2.5 pl-10 pr-4 font-mono text-sm text-[#09172e] placeholder:text-[#889bb5] focus:border-[#2a5e8c] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[11px] text-[#536885]">
                    Quick sample courses:
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SAMPLE_COURSES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => selectCourse(c.code)}
                        className={`rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          activeCourse.code === c.code
                            ? "border-[#2a5e8c] bg-[#dff0ff] text-[#09172e]"
                            : "border-[#09172e]/15 bg-white text-[#475b78] hover:border-[#2a5e8c]/50"
                        }`}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredCourses.length > 0 ? (
                  <div className="mt-5 space-y-1.5">
                    {filteredCourses.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => setSelectedCode(c.code)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                          activeCourse.code === c.code
                            ? "border-[#2a5e8c] bg-[#eef5fc]"
                            : "border-[#09172e]/10 bg-white hover:bg-[#f6f9fe]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#09172e]">
                            {c.code}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-[#2a5e8c]">
                            {c.scheme} · {c.semester}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#475b78]">
                          {c.title}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-dashed border-[#09172e]/20 bg-white p-4 text-xs text-[#475b78]">
                    No sample match for those filters. Click a quick chip above
                    or search the full catalog on{" "}
                    <a
                      href={KTUSPOT_LINKS.home}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2a5e8c] underline"
                    >
                      ktuspot.in
                    </a>
                    .
                  </div>
                )}
              </div>

              {/* Right Results Ledger */}
              <div className="bg-white p-5 sm:p-7 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#09172e]/10 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#dff0ff] px-2.5 py-0.5 font-mono text-xs font-bold text-[#1b4f9c]">
                        {activeCourse.code}
                      </span>
                      <span className="font-mono text-xs text-[#536885]">
                        {activeCourse.departmentTag}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#09172e] sm:text-xl">
                      {activeCourse.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#09172e]/15 bg-[#f6f9fe] px-3 py-1 font-mono text-xs font-semibold text-[#09172e]">
                    {activeCourse.credits} Credits
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("papers")}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === "papers"
                        ? "bg-[#09172e] text-white"
                        : "border border-[#09172e]/15 bg-[#f6f9fe] text-[#475b78] hover:text-[#09172e]"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Question Papers ({activeCourse.papers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("syllabus")}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === "syllabus"
                        ? "bg-[#09172e] text-white"
                        : "border border-[#09172e]/15 bg-[#f6f9fe] text-[#475b78] hover:text-[#09172e]"
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Syllabus Preview
                  </button>
                </div>

                {activeTab === "papers" ? (
                  <div className="mt-4">
                    <div className="divide-y divide-[#09172e]/10 rounded-2xl border border-[#09172e]/12 bg-[#f8fbff]">
                      {activeCourse.papers.map((paper) => {
                        const checked = !deselectedIds.includes(paper.id);
                        return (
                          <button
                            key={paper.id}
                            type="button"
                            onClick={() => togglePaper(paper.id)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#eef5fc] cursor-pointer"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              {checked ? (
                                <CheckSquare className="h-4 w-4 shrink-0 text-[#2a5e8c]" />
                              ) : (
                                <Square className="h-4 w-4 shrink-0 text-[#889bb5]" />
                              )}
                              <span
                                className={`truncate text-xs sm:text-sm font-medium ${
                                  checked ? "text-[#09172e]" : "text-[#889bb5]"
                                }`}
                              >
                                {paper.label}
                              </span>
                            </span>
                            <span className="shrink-0 rounded-full border border-[#09172e]/12 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2a5e8c]">
                              {paper.session}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg border border-[#09172e]/15 px-3 py-1.5 font-mono text-xs font-medium text-[#09172e]">
                          {selectedCount} of {activeCourse.papers.length}{" "}
                          selected
                        </span>
                        <button
                          type="button"
                          onClick={toggleAllPapers}
                          className="rounded-lg border border-[#09172e]/15 bg-[#f6f9fe] px-3 py-1.5 text-xs font-semibold text-[#09172e] hover:bg-[#eef5fc] cursor-pointer"
                        >
                          {selectedCount === activeCourse.papers.length
                            ? "Deselect All"
                            : "Select All"}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex rounded-lg border border-[#09172e]/15 bg-[#f6f9fe] p-1 text-xs">
                          <button
                            type="button"
                            onClick={() => setDownloadMode("zip")}
                            className={`rounded px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                              downloadMode === "zip"
                                ? "bg-[#09172e] text-white"
                                : "text-[#536885] hover:text-[#09172e]"
                            }`}
                          >
                            ZIP
                          </button>
                          <button
                            type="button"
                            onClick={() => setDownloadMode("merged")}
                            className={`rounded px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                              downloadMode === "merged"
                                ? "bg-[#09172e] text-white"
                                : "text-[#536885] hover:text-[#09172e]"
                            }`}
                          >
                            Merged PDF
                          </button>
                        </div>

                        <a
                          href={KTUSPOT_LINKS.home}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#2a5e8c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#09172e]"
                        >
                          <span>
                            {downloadMode === "zip"
                              ? "Try Download ZIP on KTUSPOT"
                              : "Try Merged PDF on KTUSPOT"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-2xl border border-[#09172e]/12 bg-[#f8fbff] p-5">
                    <div className="flex items-center justify-between border-b border-[#09172e]/10 pb-3">
                      <span className="font-mono text-xs font-semibold text-[#2a5e8c]">
                        SYLLABUS STRUCTURE · {activeCourse.scheme} SCHEME
                      </span>
                      <span className="font-mono text-[11px] text-[#536885]">
                        Preview Summary
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {activeCourse.syllabusModules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#09172e]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2a5e8c]" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex justify-end border-t border-[#09172e]/10 pt-4">
                      <a
                        href={KTUSPOT_LINKS.syllabus}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#09172e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2a5e8c]"
                      >
                        <span>Open Official Syllabus on KTUSPOT</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-9 flex justify-center">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#09172e] shadow-lg transition-all hover:bg-[#dff0ff] hover:-translate-y-0.5"
            >
              <span>Try it yourself</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
