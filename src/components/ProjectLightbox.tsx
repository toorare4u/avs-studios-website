"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { CropMarks } from "@/components/CropMarks";
import type { StudioProject } from "@/data/studioData";

interface ProjectLightboxProps {
  project: StudioProject | null;
  onClose: () => void;
}

/**
 * Accessible native <dialog> case study lightbox.
 * Implements showModal(), Esc & back-gesture closing, and pointer light-dismiss
 * fallback for browsers lacking closedby="any" (per Modern Web Guidance).
 */
export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [galleryState, setGalleryState] = useState<{
    projectId: string | null;
    index: number;
  }>({ projectId: null, index: 0 });

  const frameIndex =
    project && galleryState.projectId === project.id ? galleryState.index : 0;

  const setFrameIndex = useCallback(
    (next: number | ((prev: number) => number)) => {
      if (!project) return;
      setGalleryState((prev) => {
        const current = prev.projectId === project.id ? prev.index : 0;
        const resolved = typeof next === "function" ? next(current) : next;
        return { projectId: project.id, index: resolved };
      });
    },
    [project]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light dismiss for browsers without closedby support
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      }
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  useEffect(() => {
    if (!project || project.gallery.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setFrameIndex((i) => (i + 1) % project.gallery.length);
      } else if (e.key === "ArrowLeft") {
        setFrameIndex(
          (i) => (i - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, setFrameIndex]);

  const activeFrame = project?.gallery[frameIndex] ?? null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-project-title"
      className="editorial-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project && activeFrame && (
        <div className="flex flex-col">
          {/* Top Metadata Bar */}
          <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 bg-paper px-5 py-3.5 sm:px-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em]">
              <span className="text-ink font-medium">
                FR. {project.index} / TC {project.timecode}
              </span>
              {project.isConcept && (
                <span className="bg-plum text-paper px-2 py-0.5 text-[10px] tracking-[0.1em]">
                  {project.conceptLabel ?? "SELF-INITIATED CONCEPT"}
                </span>
              )}
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                aria-label="Close project preview"
                className="inline-flex h-9 items-center gap-1.5 border border-ink/25 px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-paper transition-colors"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Gallery Column */}
            <div className="lg:col-span-8 border-b lg:border-b-0 lg:border-r border-rule p-5 sm:p-7">
              <div className="relative overflow-hidden border border-ink/15 bg-paper-alt aspect-[4/3]">
                <Image
                  key={activeFrame.src}
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
                <CropMarks tone="light" size="sm" />
                <div className="absolute bottom-3 left-3 bg-ink/85 text-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]">
                  {activeFrame.frameCode}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-ink-muted font-mono">
                  {activeFrame.caption}
                </p>

                {project.gallery.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setFrameIndex(
                          (i) =>
                            (i - 1 + project.gallery.length) %
                            project.gallery.length
                        )
                      }
                      aria-label="Previous frame"
                      className="inline-flex h-9 w-9 items-center justify-center border border-ink/25 hover:bg-ink hover:text-paper transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-[11px] tabular-nums px-1.5 text-ink">
                      {String(frameIndex + 1).padStart(2, "0")} /{" "}
                      {String(project.gallery.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFrameIndex((i) => (i + 1) % project.gallery.length)
                      }
                      aria-label="Next frame"
                      className="inline-flex h-9 w-9 items-center justify-center border border-ink/25 hover:bg-ink hover:text-paper transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {/* Contact-sheet thumbnails */}
              {project.gallery.length > 1 && (
                <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {project.gallery.map((frame, idx) => (
                    <button
                      key={frame.frameCode}
                      type="button"
                      onClick={() => setFrameIndex(idx)}
                      aria-label={`View frame ${idx + 1}: ${frame.frameCode}`}
                      aria-current={idx === frameIndex ? "true" : undefined}
                      className={`relative aspect-[4/3] overflow-hidden border transition-all ${
                        idx === frameIndex
                          ? "border-ink ring-2 ring-lime"
                          : "border-ink/15 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={frame.src}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Metadata Column */}
            <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle">
                  {project.category} — {project.year}
                </p>
                <h1
                  id="lightbox-project-title"
                  className="mt-2 font-sans text-3xl sm:text-4xl font-bold uppercase tracking-[-0.04em] leading-[0.95] text-ink"
                >
                  {project.title}
                </h1>
                <p className="mt-1 font-serif italic text-xl text-ink-muted">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                {project.isConcept && (
                  <p className="mt-5 border-l-2 border-plum bg-plum/5 px-3.5 py-2.5 text-xs leading-relaxed text-ink">
                    <strong className="font-mono uppercase text-[10px] tracking-[0.08em] text-plum block mb-1">
                      Note — Non-Client Concept
                    </strong>
                    {project.editorialNote}
                  </p>
                )}

                {/* Production Credits */}
                <div className="mt-6 border-t border-rule pt-4">
                  <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mb-3">
                    Production Credits
                  </h2>
                  <dl className="space-y-2.5">
                    {project.credits.map((credit) => (
                      <div
                        key={credit.role}
                        className="flex items-baseline justify-between gap-3 border-b border-rule pb-2 text-xs"
                      >
                        <dt className="font-mono uppercase text-[10px] text-ink-subtle shrink-0">
                          {credit.role}
                        </dt>
                        <dd className="text-right font-medium text-ink">
                          {credit.name}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => dialogRef.current?.close()}
                  className="flex w-full items-center justify-center gap-2 bg-ink text-paper py-3 font-mono text-[11px] uppercase tracking-[0.09em] border border-ink hover:bg-lime hover:text-ink transition-colors"
                >
                  Enquire About Similar Work ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
