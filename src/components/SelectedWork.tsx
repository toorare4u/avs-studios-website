"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CropMarks } from "@/components/CropMarks";
import { EditorialReveal } from "@/components/EditorialReveal";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type StudioProject,
} from "@/data/studioData";

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(
          (p) => p.category === activeCategory || p.tags.includes(activeCategory)
        );

  return (
    <section id="work" className="border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <EditorialReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-rule">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-3">
                <span className="h-1.5 w-1.5 bg-lime border border-ink/50" aria-hidden="true" />
                <span>[ 01 ] — Selected Work &amp; Concepts</span>
              </div>
              <h2 className="font-sans font-bold uppercase text-ink leading-[0.9] tracking-[-0.045em] text-[clamp(2.5rem,6.5vw,5.4rem)]">
                Archive{" "}
                <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                  of frames.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-ink-muted leading-relaxed max-w-md lg:ml-auto">
                Mixed-format studies across product campaigns, urban film
                essays, commercial post-production, and celebrations. Concept
                studies are clearly marked as self-initiated work.
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.09em] text-plum">
                ● Concept pieces are not paid client commissions
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-7 mb-12 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            const count =
              category === "All"
                ? PORTFOLIO_PROJECTS.length
                : PORTFOLIO_PROJECTS.filter(
                    (p) => p.category === category || p.tags.includes(category)
                  ).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-[11px] uppercase tracking-[0.07em] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-ink text-paper border-ink"
                    : "bg-transparent text-ink-muted border-ink/20 hover:border-ink hover:text-ink"
                }`}
              >
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 bg-lime shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{category}</span>
                <span
                  className={isActive ? "text-paper/65" : "text-ink-subtle"}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        {filteredProjects.length === 0 ? (
          <div className="border border-dashed border-ink/25 py-16 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-subtle">
              No projects filed under {activeCategory} yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-4 border border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] hover:bg-lime transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 items-start">
            {filteredProjects.map((project, idx) => {
              // Intentional asymmetric rhythm when viewing all items
              const colClass =
                activeCategory === "All"
                  ? idx === 0
                    ? "md:col-span-5"
                    : idx === 1
                      ? "md:col-span-7 md:mt-14"
                      : idx === 2
                        ? "md:col-span-4"
                        : idx === 3
                          ? "md:col-span-4 md:mt-10"
                          : "md:col-span-4"
                  : filteredProjects.length === 1
                    ? "md:col-span-8"
                    : "md:col-span-6";

              const aspectClass =
                project.coverAspect === "portrait"
                  ? "aspect-[3/4]"
                  : project.coverAspect === "wide"
                    ? "aspect-[16/10]"
                    : "aspect-[4/3]";

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${colClass} group`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left block cursor-pointer"
                    aria-label={`Open ${project.title} — ${project.subtitle} case study`}
                  >
                    {/* Metadata top edge */}
                    <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.09em] text-ink-subtle">
                      <span className="text-ink">FR. {project.index}</span>
                      <span>TC {project.timecode}</span>
                    </div>

                    {/* Visual Frame */}
                    <div
                      className={`relative overflow-hidden border border-ink/15 bg-paper-alt ${aspectClass}`}
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 720px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                      <CropMarks
                        tone="light"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Clear self-initiated concept stamp */}
                      {project.isConcept && (
                        <div className="absolute top-3 left-3 bg-paper/95 text-ink border border-ink/25 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.11em]">
                          {project.conceptLabel ?? "SELF-INITIATED CONCEPT"}
                        </div>
                      )}

                      {/* Hover reveal open chip */}
                      <div className="absolute bottom-3 right-3 bg-lime text-ink border border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] inline-flex items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        Inspect
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Caption block */}
                    <div className="mt-4 pt-3 border-t border-rule flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-sans text-2xl sm:text-[1.7rem] font-bold uppercase tracking-[-0.03em] leading-none text-ink group-hover:text-plum transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-serif italic text-lg text-ink-muted leading-snug">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="text-right shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                        <div>{project.category}</div>
                        <div className="mt-0.5 text-ink">{project.year}</div>
                      </div>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-muted max-w-lg">
                      {project.description}
                    </p>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Expandable Archive Footer Note */}
        <div className="mt-16 pt-6 border-t border-dashed border-ink/25 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.07em] text-ink-subtle">
          <span>
            Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
            {String(PORTFOLIO_PROJECTS.length).padStart(2, "0")} frames — Edit{" "}
            <code className="text-ink bg-paper-alt px-1.5 py-0.5">
              src/data/studioData.ts
            </code>{" "}
            to publish new work
          </span>
          <a
            href="#contact"
            className="editorial-link text-ink"
          >
            Commission a shoot
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
