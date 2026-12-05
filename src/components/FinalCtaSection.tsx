"use client";

import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#09172e]/10 bg-gradient-to-b from-[#eef5fc] via-[#dcebfa] to-[#c7e1f8] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ktuspot-daylight-grid opacity-65"
      />

      <div className="relative mx-auto max-w-[1100px] px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-[#2a5e8c]/25 bg-white/85 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2a5e8c]">
            READY WHEN THE SEMESTER BEGINS
          </span>
          <h2 className="mt-6 text-4xl font-bold tracking-tight text-[#09172e] sm:text-5xl lg:text-6xl leading-[1.08]">
            Your next semester starts with
            <br className="hidden sm:block" />{" "}
            <span className="font-serif italic font-normal text-[#1b4f9c]">
              a better place to look.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#3b4f6b] sm:text-lg">
            Explore resources, find what you need, and spend less time
            searching.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#09172e] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(9,23,46,0.35)] transition-all hover:bg-[#2a5e8c] hover:-translate-y-0.5"
            >
              <span>Explore KTUSPOT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={KTUSPOT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#09172e]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#09172e] shadow-sm transition-colors hover:bg-[#f6f9fe]"
            >
              <MessageCircle className="h-4 w-4 text-[#2a5e8c]" />
              <span>Join the community</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
