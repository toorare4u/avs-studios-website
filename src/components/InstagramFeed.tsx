"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { CropMarks } from "@/components/CropMarks";
import { EditorialReveal } from "@/components/EditorialReveal";
import { INSTAGRAM_GALLERY, STUDIO_INFO } from "@/data/studioData";

export function InstagramFeed() {
  const reels = INSTAGRAM_GALLERY.filter((item) => item.type === "REEL");

  return (
    <section
      id="instagram"
      className="border-b border-rule bg-paper-alt/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <EditorialReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-rule">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                <InstagramIcon className="w-3.5 h-3.5 text-ink" />
                <span>[ 06 ] — Instagram &amp; Reels Preview</span>
              </div>
              <h2 className="font-sans font-bold uppercase text-ink leading-[0.92] tracking-[-0.04em] text-[clamp(2.2rem,5.2vw,4.2rem)]">
                {STUDIO_INFO.instagramHandle}
              </h2>
              <p className="mt-3 text-sm text-ink-muted max-w-md leading-relaxed">
                Curated visual gallery mirroring recent studies, colour tests,
                and behind-the-scenes frames. Manually updated until an official
                Instagram API embed is connected—no simulated live feed or
                placeholder engagement counts.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] border border-ink hover:bg-lime hover:text-ink transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow {STUDIO_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </EditorialReveal>

        {/* Visual Contact-Sheet Feed Grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.04}>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden border border-ink/15 bg-paper">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 240px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <CropMarks
                    tone="light"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-ink/85 text-paper px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]">
                    {item.type === "REEL" && (
                      <Play className="w-2.5 h-2.5 fill-lime text-lime" aria-hidden="true" />
                    )}
                    <span>{item.type}</span>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                  <span className="text-ink">{item.frameNo}</span>
                  {item.duration && <span>{item.duration}</span>}
                </div>
                <p className="mt-1 text-xs text-ink-muted line-clamp-2 leading-snug group-hover:text-ink transition-colors">
                  {item.caption}
                </p>
              </a>
            </EditorialReveal>
          ))}
        </div>

        {/* Dedicated Reels Preview Strip */}
        <div className="mt-12 pt-8 border-t border-rule">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-medium inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-lime border border-ink/50" aria-hidden="true" />
              Reels Preview — Curated Links ({String(reels.length).padStart(2, "0")})
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
              Opens Instagram profile externally
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reels.map((reel) => (
              <a
                key={`reel-strip-${reel.id}`}
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-ink/15 bg-paper p-3 hover:border-ink transition-colors"
              >
                <div className="relative h-20 w-16 shrink-0 overflow-hidden border border-ink/15 bg-paper-alt">
                  <Image
                    src={reel.image}
                    alt={reel.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                  <span
                    className="absolute inset-0 bg-ink/25 grid place-items-center"
                    aria-hidden="true"
                  >
                    <Play className="w-4 h-4 fill-lime text-lime" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                    REEL · {reel.duration}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink truncate group-hover:text-plum transition-colors">
                    {reel.caption}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase text-ink-muted">
                    Watch on Instagram
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
