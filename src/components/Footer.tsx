"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f2f7fd] pt-10 pb-12 border-t border-[#09172e]/6">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <KtuspotLogo size="sm" tone="dark" />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#5b708e]">
              Students helping students of KTU at every phase, from the first
              semester to the first job and beyond.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 text-sm text-[#475b78] sm:flex sm:flex-wrap sm:gap-x-10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                Resources
              </p>
              <ul className="space-y-1 text-xs">
                <li>
                  <a
                    href={KTUSPOT_LINKS.questionPapers}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Question Papers
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.syllabus}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Syllabus
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.activityPoints2024}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Activity Points
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.about}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Notes (Coming Soon)
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                KTUSPOT
              </p>
              <ul className="space-y-1 text-xs">
                <li>
                  <a
                    href={KTUSPOT_LINKS.about}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.contact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.privacyPolicy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.terms}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#2a5e8c]">
                Connect
              </p>
              <ul className="space-y-1 text-xs">
                <li>
                  <a
                    href={KTUSPOT_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={KTUSPOT_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-[#09172e]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#09172e]/8 pt-6 text-[11px] text-[#6d819c] sm:flex-row sm:items-center sm:justify-between">
          <p>
            KTUSPOT — Built by students. For students. An independent
            student-led initiative, not an official KTU website.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-full border border-[#09172e]/12 bg-white px-4 py-1.5 text-xs font-medium text-[#09172e] hover:bg-[#eef5fc] cursor-pointer sm:min-h-0 sm:px-3 sm:py-1"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
