"use client";

import React from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

const PRINCIPLES = [
  {
    index: "01",
    title: "Built by a student, with students",
    description:
      "Started by Karthik S Kailas out of real semester frustration—and shaped by students flagging missing papers and suggesting what to fix next.",
  },
  {
    index: "02",
    title: "Free forever. No paywalls.",
    description:
      "Every academic resource on KTUSPOT is free today and built to stay free—no account walls, no subscriptions, and no unnecessary steps.",
  },
  {
    index: "03",
    title: "One conversation can help thousands",
    description:
      "Reporting one missing question paper or clarifying one confusing circular saves hundreds of students hours of searching every semester.",
  },
];

export function ImpactSection() {
  return (
    <section
      id="community"
      className="relative overflow-hidden border-t border-[#09172e]/10 bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Typography-led Manifesto (no fabricated numbers) */}
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2a5e8c]">
              05 · Community &amp; Impact
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#09172e] sm:text-6xl lg:text-[4.25rem] leading-[1.04]">
              Built by students.{" "}
              <span className="font-serif italic font-normal text-[#2a5e8c]">
                Made for students.
              </span>
            </h2>

            {/* Oversized Editorial Pull-Statement with clean KTUSPOT sky pills */}
            <p className="mx-auto mt-10 max-w-4xl text-2xl font-medium tracking-tight text-[#09172e] sm:text-4xl lg:text-[2.6rem] leading-[1.32]">
              An easier academic experience starts with{" "}
              <span className="inline-block rounded-full bg-[#dff0ff] px-4 py-0.5 font-serif italic text-[#1b4f9c]">
                shared knowledge
              </span>{" "}
              — free across{" "}
              <span className="inline-block rounded-full border border-[#09172e]/18 bg-[#f6f9fe] px-4 py-0.5 font-mono text-[0.72em] font-semibold text-[#09172e] align-middle">
                2019 &amp; 2024 Schemes
              </span>{" "}
              with zero paywalls.
            </p>
          </div>
        </Reveal>

        {/* Narrative + Community CTA */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 rounded-3xl border border-[#09172e]/12 bg-[#f8fbff] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base leading-relaxed text-[#3b4f6b] sm:text-lg">
              KTUSPOT exists because finding academic resources shouldn&apos;t
              depend on knowing the right person, being part of the right
              group, or searching through endless messages.
            </p>
            <p className="text-base leading-relaxed text-[#536885]">
              Knowledge becomes more useful when it&apos;s easier to access and
              share. Every missing paper flagged or idea suggested in the
              community directly improves the platform for the next batch.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 lg:items-end">
            <a
              href={KTUSPOT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#09172e] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2a5e8c]"
            >
              <Users className="h-4 w-4" />
              <span>Join our WhatsApp Community</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={KTUSPOT_LINKS.about}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#09172e]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#09172e] hover:bg-[#eef5fc]"
            >
              <span>Read the full story on ktuspot.in</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Clean Hairline Index List (no repetitive boxes) */}
        <div className="mx-auto mt-14 max-w-5xl divide-y divide-[#09172e]/12 border-y border-[#09172e]/12">
          {PRINCIPLES.map((item, idx) => (
            <Reveal key={item.index} delay={0.05 * idx}>
              <div className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-xs font-semibold text-[#2a5e8c] sm:col-span-2">
                  {item.index}.
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#09172e] sm:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475b78] sm:col-span-6 sm:text-base">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
