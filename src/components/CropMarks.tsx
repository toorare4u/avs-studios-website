interface CropMarksProps {
  className?: string;
  tone?: "dark" | "light" | "lime";
  size?: "sm" | "md";
}

/**
 * Minimal architectural viewfinder corner ticks used sparingly on editorial frames.
 */
export function CropMarks({
  className = "",
  tone = "dark",
  size = "sm",
}: CropMarksProps) {
  const colorClass =
    tone === "lime"
      ? "border-lime"
      : tone === "light"
        ? "border-paper/80"
        : "border-ink/45";
  const dim = size === "md" ? "w-3.5 h-3.5" : "w-2.5 h-2.5";

  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`absolute top-2 left-2 ${dim} border-t border-l ${colorClass}`}
      />
      <span
        className={`absolute top-2 right-2 ${dim} border-t border-r ${colorClass}`}
      />
      <span
        className={`absolute bottom-2 left-2 ${dim} border-b border-l ${colorClass}`}
      />
      <span
        className={`absolute bottom-2 right-2 ${dim} border-b border-r ${colorClass}`}
      />
    </div>
  );
}
