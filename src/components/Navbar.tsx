"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

const NAV_LINKS = [
  { label: "Home", href: "#home", code: "00" },
  { label: "Work", href: "#work", code: "01" },
  { label: "Services", href: "#services", code: "02" },
  { label: "About", href: "#about", code: "03" },
  { label: "Contact", href: "#contact", code: "04" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-sm border-b border-ink/15"
          : "bg-paper border-b border-rule"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.06em] uppercase text-ink"
        >
          <span
            className="h-2.5 w-2.5 bg-lime border border-ink shrink-0"
            aria-hidden="true"
          />
          <span className="font-sans font-bold tracking-[-0.02em] text-[0.95rem]">
            {STUDIO_INFO.name}
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-link text-xs font-mono uppercase tracking-[0.08em] text-ink-muted hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 bg-ink text-paper px-4 py-2 text-[11px] font-mono uppercase tracking-[0.09em] border border-ink hover:bg-lime hover:text-ink transition-colors duration-200"
          >
            LET&apos;S TALK
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-ink/15 bg-paper px-4 py-6"
          >
            <ul className="divide-y divide-rule">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 text-lg font-medium tracking-tight text-ink hover:text-plum transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-ink-subtle">
                      [{link.code}]
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-ink text-paper py-3.5 text-xs font-mono uppercase tracking-[0.1em] hover:bg-lime hover:text-ink border border-ink transition-colors"
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-ink-subtle">
              <span>{STUDIO_INFO.instagramHandle}</span>
              <span>{STUDIO_INFO.city}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
