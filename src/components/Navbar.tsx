"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS, TOOLS_NAV_ITEMS } from "@/data/ktuspot";

const CENTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Explore", href: "#explore" },
  { label: "Community", href: "#community" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setToolsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setToolsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/88 backdrop-blur-xl border-b border-[#09172e]/10 shadow-[0_8px_30px_rgba(9,23,46,0.06)]"
          : "bg-[#f6f9fe]/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      {/* Clean sky-blue progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[#2a5e8c] via-[#5da3f5] to-[#00a5ef]"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Left: KTUSPOT logo & brand */}
        <a
          href="#home"
          className="flex items-center gap-3 rounded-lg"
          aria-label="KTUSPOT Home"
        >
          <KtuspotLogo showSlogan size="sm" tone="dark" />
          <span className="sr-only">KTUSPOT</span>
        </a>

        {/* Center: Clean Editorial Nav Pill + Tools Dropdown */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-[#09172e]/12 bg-white/90 px-2 py-1 shadow-[0_2px_12px_rgba(9,23,46,0.05)]">
          {CENTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#3b4f6b] transition-colors hover:bg-[#eef5fc] hover:text-[#09172e]"
            >
              {item.label}
            </a>
          ))}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                toolsOpen
                  ? "bg-[#09172e] text-white"
                  : "text-[#09172e] hover:bg-[#eef5fc]"
              }`}
            >
              <span>Tools</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  toolsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {toolsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  role="menu"
                  aria-label="KTUSPOT Tools"
                  className="absolute left-1/2 top-full mt-3 w-[370px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#09172e]/14 bg-white p-2 shadow-[0_24px_60px_rgba(9,23,46,0.16)]"
                >
                  <div className="mb-1 flex items-center justify-between border-b border-[#09172e]/8 px-3 py-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#2a5e8c]">
                      KTUSPOT Tools
                    </span>
                    <span className="font-mono text-[10px] text-[#5c718f]">
                      ktuspot.in
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    {TOOLS_NAV_ITEMS.map((tool) => (
                      <a
                        key={tool.id}
                        href={tool.href}
                        target={tool.external ? "_blank" : undefined}
                        rel={tool.external ? "noopener noreferrer" : undefined}
                        role="menuitem"
                        onClick={() => setToolsOpen(false)}
                        className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f2f7fd]"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="pt-0.5 font-mono text-xs text-[#2a5e8c]">
                            {tool.index}.
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#09172e] group-hover:text-[#2a5e8c] transition-colors">
                                {tool.label}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                                  tool.status === "Live"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : "bg-amber-50 text-amber-800 border border-amber-200"
                                }`}
                              >
                                {tool.status}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs leading-snug text-[#536885]">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#889bb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09172e]" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Primary CTA + Mobile trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={KTUSPOT_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex min-h-10 items-center gap-2 rounded-full bg-[#09172e] px-5 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(9,23,46,0.18)] transition-all hover:bg-[#2a5e8c] active:scale-[0.98]"
          >
            <span>Explore Resources</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#09172e]/18 bg-white text-[#09172e] shadow-sm transition-colors hover:bg-[#eef5fc] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#09172e]/10 bg-white/98 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-[1360px] space-y-5 px-4 py-6 sm:px-6">
              <div className="grid grid-cols-2 gap-2">
                {CENTER_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center rounded-xl border border-[#09172e]/10 bg-[#f6f9fe] px-4 text-sm font-semibold text-[#09172e] hover:bg-[#eaf2fc]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-[#2a5e8c]">
                  Tools &amp; Resources
                </p>
                <div className="space-y-1.5">
                  {TOOLS_NAV_ITEMS.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-xl border border-[#09172e]/10 bg-[#f8fbff] px-3.5 py-2.5 hover:bg-[#eaf2fc]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-[#2a5e8c]">
                          {tool.index}.
                        </span>
                        <span className="text-sm font-semibold text-[#09172e]">
                          {tool.label}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          tool.status === "Live"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {tool.status}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#09172e] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Explore Resources on KTUSPOT</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
