"use client";

import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-10">
        {/* Top editorial row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-paper/15">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-2.5 w-2.5 bg-lime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/75">
                {STUDIO_INFO.tagline}
              </span>
            </div>

            <h2 className="font-sans font-bold uppercase leading-[0.88] tracking-[-0.05em] text-[clamp(2.8rem,7.8vw,6.4rem)] text-paper">
              AVS<span className="text-lime font-normal">°</span> STUDIOS
            </h2>

            <p className="mt-5 font-serif italic text-2xl sm:text-3xl text-paper/85 leading-snug max-w-lg">
              {STUDIO_INFO.footerStatement}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pt-8 font-mono text-xs">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.12em] text-paper/55 mb-3">
                Navigation
              </h3>
              <ul className="space-y-2.5 uppercase tracking-[0.06em]">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Work", href: "#work" },
                  { label: "Services", href: "#services" },
                  { label: "About", href: "#about" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="focus-on-dark editorial-link text-paper/85 hover:text-lime transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.12em] text-paper/55 mb-3">
                Studio Direct
              </h3>
              <div className="space-y-3 text-paper/85">
                <p className="leading-relaxed">{STUDIO_INFO.locationFull}.</p>
                <p>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-on-dark editorial-link hover:text-lime transition-colors"
                  >
                    Instagram: {STUDIO_INFO.instagramHandle}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="focus-on-dark editorial-link hover:text-lime transition-colors break-all"
                  >
                    Email: {STUDIO_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/60">
          <p>
            © <span suppressHydrationWarning>{year}</span> {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p>&ldquo;{STUDIO_INFO.statement}&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
