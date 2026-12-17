"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { KtuspotLogo } from "@/components/KtuspotLogo";
import { KTUSPOT_LINKS, TOOLS_NAV_ITEMS } from "@/data/ktuspot";

const NAV_LINKS = [
  { label: "Why we exist", href: "#story" },
  { label: "Community", href: "/community", isRoute: true },
  { label: "Notice Board", href: "#notices" },
  { label: "Partners", href: "#partners" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
          ? "bg-white/85 backdrop-blur-xl border-b border-[#09172e]/8 shadow-[0_4px_24px_rgba(9,23,46,0.04)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="flex items-center rounded-lg"
          aria-label="KTUSPOT Home"
        >
          <KtuspotLogo size="sm" tone="dark" />
        </a>

        {/* Clean Center Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#2a5e8c] transition-colors hover:text-[#09172e]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e]"
              >
                {item.label}
              </a>
            )
          )}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#475b78] transition-colors hover:text-[#09172e] cursor-pointer"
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
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  role="menu"
                  aria-label="KTUSPOT Tools"
                  className="absolute left-1/2 top-full mt-3 w-[340px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#09172e]/10 bg-white p-2 shadow-[0_24px_50px_rgba(9,23,46,0.12)]"
                >
                  {TOOLS_NAV_ITEMS.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setToolsOpen(false)}
                      className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f4f8fe]"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#09172e]">
                            {tool.label}
                          </span>
                          {tool.status === "Coming Soon" && (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 font-mono text-[10px] text-amber-800">
                              Soon
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#5b708e]">
                          {tool.description}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#889bb5] group-hover:text-[#09172e]" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Primary Pill */}
        <div className="flex items-center gap-2">
          <a
            href={KTUSPOT_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#09172e] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#2a5e8c]"
          >
            <span>Open KTUSPOT</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#09172e]/12 bg-white text-[#09172e] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#09172e]/8 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-4 px-5 py-5">
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((item) =>
                  item.isRoute ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-base font-medium text-[#2a5e8c]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-base font-medium text-[#09172e]"
                    >
                      {item.label}
                    </a>
                  )
                )}
              </div>
              <div className="border-t border-[#09172e]/10 pt-3 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b708e]">
                  Tools
                </p>
                {TOOLS_NAV_ITEMS.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-1 text-sm text-[#3b4f6b]"
                  >
                    <span>{tool.label}</span>
                    <span className="font-mono text-[11px] text-[#5b708e]">
                      {tool.status}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={KTUSPOT_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#09172e] text-sm font-medium text-white"
              >
                <span>Open KTUSPOT</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
