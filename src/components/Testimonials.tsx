"use client";

import { EditorialReveal } from "@/components/EditorialReveal";
import { TESTIMONIAL_SLOTS } from "@/data/studioData";

export function Testimonials() {
  return (
    <section id="testimonials" className="border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <EditorialReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-rule">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                <span className="h-1.5 w-1.5 bg-lime border border-ink/50" aria-hidden="true" />
                <span>[ 05 ] — Client Testimonials</span>
              </div>
              <h2 className="font-sans font-bold uppercase text-ink leading-[0.91] tracking-[-0.045em] text-[clamp(2.4rem,5.8vw,4.8rem)]">
                GOOD WORK.
                <br />
                GOOD{" "}
                <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                  words.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-ink-muted leading-relaxed max-w-sm lg:ml-auto">
                Only real feedback from verified clients will appear here. No
                fabricated names, ratings, or quotes.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Clean Editorial Placeholder Slots */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-l border-ink/15">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <EditorialReveal
              key={slot.id}
              delay={idx * 0.06}
              className="border-r border-b border-ink/15 p-7 sm:p-8 flex flex-col justify-between min-h-[260px] bg-paper"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="text-ink">{slot.frameNo}</span>
                  <span className="text-plum">AWAITING REVIEW</span>
                </div>

                <p className="mt-6 font-serif italic text-xl sm:text-[1.35rem] leading-snug text-ink-muted">
                  &ldquo;{slot.placeholderQuote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-dashed border-ink/20">
                <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-ink-subtle">
                  {slot.status}
                </p>
                <p className="mt-1 text-xs font-medium text-ink">
                  {slot.attributionLabel}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
