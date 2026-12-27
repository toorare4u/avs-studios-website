"use client";

import { Camera } from "lucide-react";
import { CropMarks } from "@/components/CropMarks";
import { EditorialReveal } from "@/components/EditorialReveal";
import { FOUNDERS } from "@/data/studioData";

export function Founders() {
  return (
    <section
      id="founders"
      className="border-b border-rule bg-paper-alt/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <EditorialReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-rule">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                <span className="h-1.5 w-1.5 bg-plum" aria-hidden="true" />
                <span>[ 04 ] — The People Behind AVS°</span>
              </div>
              <h2 className="font-sans font-bold uppercase text-ink leading-[0.9] tracking-[-0.045em] text-[clamp(2.4rem,5.8vw,4.8rem)]">
                Three{" "}
                <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                  founders.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-ink-muted leading-relaxed max-w-xs lg:ml-auto">
                Equal partners across creative direction, film production,
                photography, post-production, and events.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Equal visual importance 3-column grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {FOUNDERS.map((founder, idx) => (
            <EditorialReveal key={founder.name} delay={idx * 0.08}>
              <article className="flex flex-col h-full">
                {/* Metadata bar */}
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                  <span className="text-ink">{founder.frameNo}</span>
                  <span>PORTRAIT PENDING</span>
                </div>

                {/* Editorial Portrait Placeholder — NO AI-generated faces */}
                <div className="relative aspect-[3/4] border border-ink/25 placeholder-sheet flex flex-col items-center justify-center p-6 text-center">
                  <CropMarks tone="dark" size="md" />

                  {/* Subtle center crosshair */}
                  <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15"
                    aria-hidden="true"
                  >
                    <span className="absolute w-12 h-px bg-ink" />
                    <span className="absolute h-12 w-px bg-ink" />
                  </div>

                  <div className="relative z-10 flex flex-col items-center gap-3 max-w-[230px]">
                    <div className="h-11 w-11 border border-ink/30 bg-paper grid place-items-center text-ink-muted">
                      <Camera className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink bg-lime px-2 py-0.5 border border-ink/20">
                      Real Portrait Placeholder
                    </p>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {founder.placeholderNote}
                    </p>
                    <code className="font-mono text-[10px] text-ink-subtle bg-paper px-2 py-0.5 border border-rule">
                      {founder.filenameHint}
                    </code>
                  </div>
                </div>

                {/* Name & Role */}
                <div className="mt-5 pt-4 border-t border-ink/20">
                  <h3 className="font-sans text-lg sm:text-xl font-bold uppercase tracking-[-0.02em] leading-tight text-ink">
                    {founder.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {founder.role}
                  </p>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
