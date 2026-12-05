"use client";

import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#09172e] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <KtuspotLogo showSlogan size="md" tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b8cce4]">
              Making KTU academic resources easier to find.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/85 transition-colors hover:border-white/45 hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#77d4ff]" />
              <span>Back to top</span>
            </button>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#77d4ff]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={KTUSPOT_LINKS.questionPapers}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Question Papers
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.syllabus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Syllabus
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.activityPoints2024}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Activity Points
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.about}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span>Notes</span>
                  <span className="rounded-full border border-amber-300/35 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                    Coming Soon
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  All Resources
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#77d4ff]">
              About
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={KTUSPOT_LINKS.about}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  About KTUSPOT
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.about}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Community
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.privacyPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#77d4ff]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={KTUSPOT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href={KTUSPOT_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Independent Disclaimer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 KTUSPOT. All rights reserved.</p>
          <p className="max-w-xl leading-relaxed sm:text-right">
            KTUSPOT is an independent student-driven platform and is not an
            official website of APJ Abdul Kalam Technological University (KTU).
          </p>
        </div>
      </div>
    </footer>
  );
}
