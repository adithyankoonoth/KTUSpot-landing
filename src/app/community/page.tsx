import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Handshake, MessageCircle } from "lucide-react";
import { CommunityHero } from "@/components/community/CommunityHero";
import { CommunityManifesto } from "@/components/community/CommunityManifesto";
import { CommunityChapters } from "@/components/community/CommunityChapters";
import CommunityTheme from "@/components/community/CommunityTheme";
import { Footer } from "@/components/Footer";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export const metadata: Metadata = {
  title: "Community by KTUSpot — Should we need a name for the community?",
  description:
    "Community by KTUSpot: a KTU-wide student space built on early exposure, belonging, building together, and growing across semesters.",
};

export default function CommunityPage() {
  return (
    <div className="community-reader relative min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <CommunityTheme />
      <CommunityHero />

      <main id="manifesto-scroll">
        <CommunityManifesto />
        <CommunityChapters />

        {/* Closing Echo */}
        <section className="border-t border-[var(--line-soft)] bg-[var(--paper)] py-16 sm:py-32 text-[var(--ink)]">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--blue)]">
              Community by KTUSpot
            </span>
            <h2 className="mt-3 text-[2rem] font-medium tracking-[-0.04em] text-[var(--ink)] sm:text-5xl leading-[1.08] text-balance">
              Still wondering if we need a name?{" "}
              <span className="font-serif italic font-normal text-[var(--blue)]">
                Come help shape it.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] sm:text-base text-[var(--ink-2)]">
              Whether it&apos;s your first semester or your final project, step
              in early and build with students across Kerala.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={KTUSPOT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--blue)] px-6 py-2.5 text-sm font-semibold text-[var(--on-blue)] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Join WhatsApp Community</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={KTUSPOT_LINKS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--tint-line)] bg-[var(--card)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--tint)]"
              >
                <Handshake className="h-4 w-4 text-[var(--blue)]" />
                <span>Collaborate with us</span>
              </a>
              <Link
                href="/"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to KTUSPOT</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <div className="community-footer">
        <Footer />
      </div>
    </div>
  );
}
