"use client";

import Image from "next/image";
import { CropMarks } from "@/components/CropMarks";
import { EditorialReveal } from "@/components/EditorialReveal";
import { STUDIO_INFO } from "@/data/studioData";
import { assetPath } from "@/lib/assetPath";

export function About() {
  return (
    <section id="about" className="border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Statement */}
          <EditorialReveal className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-4">
              <span className="h-1.5 w-1.5 bg-lime border border-ink/50" aria-hidden="true" />
              <span>[ 03 ] — About the Studio</span>
            </div>

            <h2 className="font-sans font-bold uppercase text-ink leading-[0.91] tracking-[-0.045em] text-[clamp(2.4rem,5.8vw,4.8rem)]">
              NOT JUST CONTENT.
              <br />
              A CREATIVE{" "}
              <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                point of view.
              </span>
            </h2>

            <div className="mt-8 sm:mt-10 max-w-xl space-y-5 text-base sm:text-lg leading-relaxed text-ink-muted">
              <p className="text-ink font-medium">
                {STUDIO_INFO.name} is an independent creative production studio
                based in Mumbai.
              </p>
              <p>
                We bring together photography, filmmaking, design and creative
                direction to produce meaningful visual experiences.
              </p>
              <p>
                From small creative ideas to complete commercial productions, we
                believe every detail matters.
              </p>
              <p>
                Our approach combines creativity, experimentation and a strong
                understanding of visual storytelling.
              </p>
            </div>

            {/* Minimal production metadata row */}
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-rule pt-6 font-mono text-[11px] uppercase tracking-[0.08em]">
              <div>
                <dt className="text-ink-subtle">Base</dt>
                <dd className="mt-1 text-ink font-medium">Mumbai, IN</dd>
              </div>
              <div>
                <dt className="text-ink-subtle">Discipline</dt>
                <dd className="mt-1 text-ink font-medium">
                  Photo · Film · Design
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-ink-subtle">Ethos</dt>
                <dd className="mt-1 text-ink font-medium">Intentional Craft</dd>
              </div>
            </dl>
          </EditorialReveal>

          {/* Right Contact Sheet Image */}
          <EditorialReveal delay={0.12} className="lg:col-span-5">
            <figure>
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                <span>FR. ABT-01</span>
                <span>LIGHT GELS &amp; NEGATIVES</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-ink/20 bg-paper-alt">
                <Image
                  src={assetPath("/images/studio-contact-sheet.jpg")}
                  alt="Overhead view of AVS° STUDIOS worktable featuring a matte black loupe, subtle purple and electric lime translucent lighting gels, slate board, and 35mm film negatives on warm linen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <CropMarks tone="dark" size="sm" />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs font-mono text-ink-subtle">
                <span>Studio notes — colour tests &amp; contact sheets.</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-plum border border-ink/30" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 bg-lime border border-ink/30" aria-hidden="true" />
                </span>
              </figcaption>
            </figure>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
