"use client";

import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function FinalCtaSection() {
  return (
    <section className="bg-[#fbfdff] py-24 sm:py-36">
      <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-4xl font-medium tracking-[-0.04em] text-[#09172e] sm:text-5xl leading-[1.06]">
            Your next semester,
            <br />
            <span className="font-serif italic font-normal text-[#2a5e8c]">
              a little simpler.
            </span>
          </h2>
          <p className="mt-4 text-base text-[#5b708e]">
            Free KTU question papers, syllabus, and activity points guides—no
            registration required.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a5e8c]"
            >
              <span>Explore KTUSPOT</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={KTUSPOT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#09172e]/15 bg-white px-6 py-2.5 text-sm font-medium text-[#09172e] transition-colors hover:bg-[#eef5fc]"
            >
              <MessageCircle className="h-4 w-4 text-[#2a5e8c]" />
              <span>Join WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
