"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

type Props = {
  images: LightboxImage[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
};

export function ImageLightbox({
  images,
  initialIndex,
  isOpen,
  onClose,
}: Props) {
  const { t } = useLanguage();
  const count = images.length;
  const openKey = isOpen ? `${initialIndex}:${count}` : "closed";
  const [prevOpenKey, setPrevOpenKey] = useState(openKey);
  const [index, setIndex] = useState(initialIndex);

  if (openKey !== prevOpenKey) {
    setPrevOpenKey(openKey);
    if (isOpen) {
      setIndex(initialIndex);
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && count > 1) {
        event.preventDefault();
        setIndex((current) => (current - 1 + count) % count);
      } else if (event.key === "ArrowRight" && count > 1) {
        event.preventDefault();
        setIndex((current) => (current + 1) % count);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, count]);

  if (!isOpen || count === 0) return null;

  const safeIndex = ((index % count) + count) % count;
  const current = images[safeIndex];

  // Klik w przyciemnione tło zamyka; klik w samo zdjęcie lub strzałki nie.
  function handleStageClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) {
      event.stopPropagation();
      return;
    }
    const img = event.currentTarget.querySelector("img");
    if (!img?.naturalWidth) return;
    const rect = img.getBoundingClientRect();
    const scale = Math.min(
      rect.width / img.naturalWidth,
      rect.height / img.naturalHeight,
    );
    const insideX =
      Math.abs(event.clientX - (rect.left + rect.width / 2)) <=
      (img.naturalWidth * scale) / 2;
    const insideY =
      Math.abs(event.clientY - (rect.top + rect.height / 2)) <=
      (img.naturalHeight * scale) / 2;
    if (insideX && insideY) event.stopPropagation();
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.lightbox.dialogLabel}
      className="fixed inset-0 z-[100] flex flex-col bg-anthracite/95"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-paper sm:px-6">
        <p className="font-mono-label text-xs text-muted-dark tabular-nums">
          {safeIndex + 1} / {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex size-11 items-center justify-center rounded-[2px] border border-white/20 bg-white/10 text-paper transition-colors hover:bg-white/15"
          aria-label={t.lightbox.close}
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-12 sm:px-16"
        onClick={handleStageClick}
      >
        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => setIndex((current) => (current - 1 + count) % count)}
              className="absolute top-1/2 left-2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-[2px] border border-white/20 bg-white/10 text-paper transition-colors hover:bg-white/15 sm:left-4"
              aria-label={t.lightbox.previous}
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setIndex((current) => (current + 1) % count)}
              className="absolute top-1/2 right-2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-[2px] border border-white/20 bg-white/10 text-paper transition-colors hover:bg-white/15 sm:right-4"
              aria-label={t.lightbox.next}
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </>
        ) : null}

        <div className="relative h-full max-h-[min(78vh,900px)] w-full max-w-6xl">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="100vw"
            unoptimized={current.src.startsWith("data:")}
            className="object-contain"
            priority
          />
        </div>
      </div>

      {current.caption ? (
        <p className="px-4 py-4 text-center text-sm text-muted-dark sm:px-6">
          {current.caption}
        </p>
      ) : (
        <div className="h-4" aria-hidden />
      )}
    </div>,
    document.body,
  );
}
