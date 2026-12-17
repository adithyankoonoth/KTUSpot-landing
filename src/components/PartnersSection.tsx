"use client";

import React from "react";
import { ArrowUpRight, BarChart3, Handshake, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

const PARTNER_POINTS = [
  {
    icon: BarChart3,
    label: "Reach",
    text: "Thousands of KTU students across Kerala use KTUSPOT every month to cut through semester friction and find help faster.",
  },
  {
    icon: ShieldCheck,
    label: "Trust first",
    text: "Core resources stay free, and we never sell student data.",
  },
  {
    icon: Users,
    label: "Student-led",
    text: "Built by KTU students and graduates, with contributors and campus ambassadors across colleges.",
  },
  {
    icon: Handshake,
    label: "Ways to work together",
    text: "Co-host events with certificates, sponsor initiatives, offer internships, or support us through CSR.",
  },
];

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="bg-[#fbfdff] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl sm:rounded-[28px] bg-[#eef5fc] p-5 sm:p-10">
            <div className="flex flex-col gap-5 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2a5e8c]">
                  For colleges, companies and partners
                </span>
                <h2 className="mt-2 sm:mt-2.5 text-[1.85rem] font-medium tracking-[-0.035em] text-[#09172e] sm:text-4xl leading-[1.12] sm:leading-[1.1]">
                  Why work with{" "}
                  <span className="font-serif italic font-normal text-[#2a5e8c]">
                    KTUSPOT
                  </span>
                </h2>
              </div>

              <a
                href={KTUSPOT_LINKS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#09172e] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a5e8c] sm:w-fit"
              >
                <span>Partner with us</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 sm:grid-cols-2">
              {PARTNER_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/95 p-5 shadow-[0_10px_28px_-16px_rgba(9,23,46,0.1)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#dff0ff] text-[#2a5e8c]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#09172e]">
                        {item.label}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4f6482]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
