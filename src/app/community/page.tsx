import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Handshake, MessageCircle } from "lucide-react";
import { CommunityHero } from "@/components/community/CommunityHero";
import { CommunityManifesto } from "@/components/community/CommunityManifesto";
import { CommunityChapters } from "@/components/community/CommunityChapters";
import { Footer } from "@/components/Footer";
import { KTUSPOT_LINKS } from "@/data/ktuspot";

export const metadata: Metadata = {
  title: "Community by KTUSpot — Should we need a name for the community?",
  description:
    "Community by KTUSpot: a KTU-wide student space built on early exposure, belonging, building together, and growing across semesters.",
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-[#040a16] text-white">
      <CommunityHero />

      <main id="manifesto-scroll">
        <CommunityManifesto />
        <CommunityChapters />

        {/* Closing Echo */}
        <section className="bg-gradient-to-b from-[#fbfdff] to-[#f2f7fd] py-16 sm:py-32 text-[#09172e]">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2a5e8c]">
              Community by KTUSpot
            </span>
            <h2 className="mt-3 text-[2rem] font-medium tracking-[-0.04em] text-[#09172e] sm:text-5xl leading-[1.08] text-balance">
              Still wondering if we need a name?{" "}
              <span className="font-serif italic font-normal text-[#2a5e8c]">
                Come help shape it.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] sm:text-base text-[#4f6482]">
              Whether it&apos;s your first semester or your final project, step
              in early and build with students across Kerala.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={KTUSPOT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#09172e] px-6 py-2.5 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(9,23,46,0.28)] transition-colors hover:bg-[#2a5e8c]"
              >
                <MessageCircle className="h-4 w-4 text-[#77d4ff]" />
                <span>Join WhatsApp Community</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={KTUSPOT_LINKS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#09172e] shadow-[0_6px_18px_-8px_rgba(9,23,46,0.15)] transition-colors hover:bg-[#eef5fc]"
              >
                <Handshake className="h-4 w-4 text-[#2a5e8c]" />
                <span>Collaborate with us</span>
              </a>
              <Link
                href="/"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to KTUSPOT</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
