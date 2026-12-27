"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CropMarks } from "@/components/CropMarks";
import { EditorialReveal } from "@/components/EditorialReveal";
import { SERVICE_DIVISIONS } from "@/data/studioData";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDivision = SERVICE_DIVISIONS[activeIndex];

  return (
    <section
      id="services"
      className="border-b border-rule bg-paper-alt/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <EditorialReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-rule">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                <span className="h-1.5 w-1.5 bg-plum" aria-hidden="true" />
                <span>[ 02 ] — Studio Capabilities</span>
              </div>
              <h2 className="font-sans font-bold uppercase text-ink leading-[0.9] tracking-[-0.045em] text-[clamp(2.5rem,6.5vw,5.4rem)]">
                Six{" "}
                <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                  divisions.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-ink-muted max-w-sm lg:ml-auto">
                Every commission is scoped around the story, timeline, and
                production reality—no fixed templates, packages, or generic
                tiers.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Editorial Split Layout: Interactive Division Rows + Live Preview Plate */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 01–06 Editorial Divisions */}
          <div className="lg:col-span-7 divide-y divide-ink/15 border-b border-ink/15">
            {SERVICE_DIVISIONS.map((division, idx) => {
              const isSelected = idx === activeIndex;

              return (
                <div
                  key={division.number}
                  className="py-7 sm:py-8 transition-colors"
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isSelected}
                    className="w-full text-left flex items-baseline justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs sm:text-sm tracking-[0.06em] transition-colors ${
                          isSelected
                            ? "bg-lime text-ink px-1.5 py-0.5 font-medium"
                            : "text-ink-subtle group-hover:text-ink"
                        }`}
                      >
                        {division.number}
                      </span>
                      <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2.15rem] font-bold uppercase tracking-[-0.035em] leading-[0.98] text-ink group-hover:text-plum transition-colors">
                        {division.title}
                      </h3>
                    </div>

                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle shrink-0">
                      {division.metaCode}
                    </span>
                  </button>

                  <div className="mt-4 sm:pl-14">
                    <p className="text-sm leading-relaxed text-ink-muted max-w-xl">
                      {division.summary}
                    </p>

                    <ul
                      className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2"
                      aria-label={`${division.title} deliverables`}
                    >
                      {division.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-ink border-b border-rule pb-1.5"
                        >
                          <span
                            className={`h-1 w-1 shrink-0 transition-colors ${
                              isSelected ? "bg-lime border border-ink/40" : "bg-ink/35"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Editorial Preview Plate */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
              <span>PLATE {activeDivision.number} / 06</span>
              <span>{activeDivision.metaCode}</span>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden border border-ink/20 bg-paper-alt">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDivision.number}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activeDivision.featuredImage}
                    alt={activeDivision.featuredAlt}
                    fill
                    sizes="480px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <CropMarks tone="light" size="md" />
              <div className="absolute bottom-4 left-4 bg-ink/85 text-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em]">
                {activeDivision.number} — {activeDivision.title}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-rule pt-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-subtle">
                Bespoke production scope
              </span>
              <a
                href="#contact"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.08em] text-ink font-medium"
              >
                Discuss a brief
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
