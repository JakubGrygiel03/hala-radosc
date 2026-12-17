"use client";

import manifest from "@/data/image-manifest.json";

const entries = manifest as Record<string, { widths: number[] }>;

type LoaderProps = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width }: LoaderProps): string {
  const entry = entries[src];
  if (!entry) return src;
  const best =
    entry.widths.find((w) => w >= width) ??
    entry.widths[entry.widths.length - 1];
  return src.replace(/\.webp$/, `-${best}.webp`);
}
