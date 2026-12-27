"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CropMarks } from "@/components/CropMarks";
import { STUDIO_INFO } from "@/data/studioData";
import { assetPath } from "@/lib/assetPath";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mumbaiTime, setMumbaiTime] = useState<string>("--:--:--");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date());
        setMumbaiTime(formatted);
      } catch {
        setMumbaiTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative border-b border-rule overflow-x-clip"
    >
      {/* Top Production Metadata Bar */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-5 pb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <span className="h-1.5 w-1.5 bg-plum" aria-hidden="true" />
            INDEX 2026
          </span>
          <span className="text-ink/25" aria-hidden="true">
            /
          </span>
          <span>{STUDIO_INFO.positioning}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{STUDIO_INFO.city}</span>
          <span className="hidden sm:inline text-ink/25" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline tabular-nums text-ink">
            MUM {mumbaiTime} IST
          </span>
        </div>
      </div>

      {/* Main Editorial Hero Composition */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Oversized Typography */}
          <div className="lg:col-span-9">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans font-bold uppercase text-ink leading-[0.88] tracking-[-0.05em] text-[clamp(3.15rem,9.8vw,8.6rem)]"
            >
              AVS<span className="text-plum font-normal">°</span> STUDIOS
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 sm:mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1"
            >
              <p className="font-serif italic text-ink text-[clamp(1.7rem,4.2vw,3.4rem)] leading-[1.02] tracking-[-0.015em]">
                {STUDIO_INFO.tagline}
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink bg-lime px-2 py-0.5 border border-ink/20">
                24 FPS // STILL &amp; MOTION
              </span>
            </motion.div>
          </div>

          {/* Right Statement & Navigation Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-3 lg:border-l lg:border-rule lg:pl-6 flex flex-col justify-between gap-5"
          >
            <div>
              <p className="font-serif italic text-xl sm:text-2xl text-ink leading-tight">
                &ldquo;{STUDIO_INFO.statement}&rdquo;
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {STUDIO_INFO.supportingStatement}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[11px] uppercase tracking-[0.09em]">
              <a
                href="#work"
                className="editorial-link text-ink font-medium"
              >
                Selected Work
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-ink/25" aria-hidden="true">
                /
              </span>
              <a
                href="#contact"
                className="editorial-link text-ink-muted hover:text-ink"
              >
                Contact
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Dominant Cinematic Visual with Parallax & Viewfinder Metadata */}
        <motion.figure
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10"
        >
          <div className="relative overflow-hidden border border-ink/20 bg-paper-alt aspect-[16/9] lg:aspect-[21/9]">
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className="relative w-full h-full will-change-transform"
            >
              <Image
                src={assetPath("/images/hero-camera-set.jpg")}
                alt="Matte black cinema camera rig with anamorphic prime lens, electric lime gaffer tape mark, light meter, and 35mm film rolls on warm travertine stone"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover object-center"
              />
            </motion.div>

            <CropMarks tone="light" size="md" />

            {/* Subtle top-left production frame label */}
            <div className="absolute top-4 left-4 bg-ink/85 text-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em]">
              FR. 00 — STUDIO TABLE / MUM
            </div>

            {/* Subtle bottom-right lime marker */}
            <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-2 bg-paper/95 text-ink border border-ink/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]">
              <span className="h-2 w-2 bg-lime border border-ink/40" aria-hidden="true" />
              TC 00:00:00:00
            </div>
          </div>

          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-subtle">
            <span>{STUDIO_INFO.coordinates}</span>
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 text-ink hover:text-plum transition-colors"
            >
              <span>Scroll to explore archive</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
