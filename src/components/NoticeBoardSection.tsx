"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Bell, Pin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";
import { KTU_NOTICES, type NoticeCategory } from "@/data/notices";

const CATEGORIES: ("All" | NoticeCategory)[] = [
  "All",
  "KTU Circular",
  "Scheme",
  "KTUSPOT",
  "Community",
];

export function NoticeBoardSection() {
  const [filter, setFilter] = useState<"All" | NoticeCategory>("All");

  const visibleNotices = useMemo(() => {
    if (filter === "All") return KTU_NOTICES;
    return KTU_NOTICES.filter((n) => n.category === filter);
  }, [filter]);

  return (
    <section
      id="notices"
      className="bg-gradient-to-b from-[#eef5fc] via-[#f6f9fe] to-[#fbfdff] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#2a5e8c]">
                <Bell className="h-3.5 w-3.5" />
                Notice Board
              </span>
              <h2 className="mt-2 sm:mt-2.5 text-[1.85rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1]">
                Latest KTU{" "}
                <span className="font-serif italic font-normal text-[#2a5e8c]">
                  updates &amp; circulars.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:min-h-8 sm:py-1 ${
                    filter === cat
                      ? "bg-[#09172e] text-white"
                      : "bg-[#eef5fc] text-[#475b78] hover:text-[#09172e]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-6 sm:mt-8 overflow-hidden rounded-3xl sm:rounded-[28px] bg-white shadow-[0_24px_60px_-24px_rgba(9,23,46,0.12)]">
            <div className="divide-y divide-[#09172e]/8">
              {visibleNotices.map((notice) => (
                <a
                  key={notice.id}
                  href={notice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6 transition-colors hover:bg-[#f6faff]"
                >
                  <div className="min-w-0 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      {notice.pinned && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#dff0ff] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1b4f9c]">
                          <Pin className="h-2.5 w-2.5" />
                          Pinned
                        </span>
                      )}
                      <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5 font-mono text-[10px] text-[#2a5e8c]">
                        {notice.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6d819c]">
                        {notice.date}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold text-[#09172e] group-hover:text-[#2a5e8c] transition-colors sm:text-lg">
                      {notice.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5b708e]">
                      {notice.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[#09172e] sm:ml-6">
                    <span>{notice.linkLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#5b708e] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09172e]" />
                  </span>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#09172e]/8 bg-[#f8fbff] px-6 py-3.5 sm:px-8 text-xs text-[#5b708e]">
              <span>Have a new KTU circular or exam update to share?</span>
              <a
                href={KTUSPOT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#2a5e8c] hover:text-[#09172e]"
              >
                <span>Submit via WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
