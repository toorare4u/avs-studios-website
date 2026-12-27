const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes local static asset paths with NEXT_PUBLIC_BASE_PATH so images work
 * identically at root (/) and under a GitHub Pages subpath (/avs-studios-website).
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
