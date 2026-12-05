"use client";

import React from "react";
import { ArrowUpRight, Handshake, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function FinalCtaSection() {
  return (
    <section className="bg-gradient-to-b from-[#fbfdff] to-[#f2f7fd] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-4xl font-medium tracking-[-0.04em] text-[#09172e] sm:text-5xl leading-[1.08] text-balance">
            The earlier we share exposure,{" "}
            <span className="font-serif italic font-normal text-[#2a5e8c]">
              the further we all grow.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-[#4f6482]">
            Use the student tools today, find your belonging in the community,
            or collaborate with us to reach first-year students across Kerala.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={KTUSPOT_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(9,23,46,0.28)] transition-colors hover:bg-[#2a5e8c]"
            >
              <span>Explore Student Tools</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={KTUSPOT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#09172e] shadow-[0_6px_18px_-8px_rgba(9,23,46,0.15)] transition-colors hover:bg-[#eef5fc]"
            >
              <MessageCircle className="h-4 w-4 text-[#2a5e8c]" />
              <span>Join Community</span>
            </a>
            <a
              href={KTUSPOT_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e]"
            >
              <Handshake className="h-4 w-4 text-[#2a5e8c]" />
              <span>Collaborate With Us</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
