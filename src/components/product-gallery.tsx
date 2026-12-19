"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { ProductGalleryItem } from "@/data/boomtec-data";

interface ProductGalleryProps {
  model: string;
  seriesBadge: string;
  items: ProductGalleryItem[];
}

export function ProductGallery({
  model,
  seriesBadge,
  items,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  const current = items[activeIndex] ?? items[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setLightboxOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  if (!current) return null;

  const hasMultiple = items.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <div className="space-y-4">
      {/* Main Interactive Viewport */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#c9d1d1] bg-[#0c1e21] shadow-sm">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-opacity duration-300"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1e21]/85 via-transparent to-[#0c1e21]/25"
        />

        {/* Top Badges & Expand */}
        <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2 sm:inset-x-5 sm:top-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[#0c1e21]/85 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#7be0e0] backdrop-blur-sm">
              {model}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e8a8a]/95 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <Award className="size-3.5" aria-hidden="true" />
              <span>{seriesBadge}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand image fullscreen"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#0c1e21]/70 px-3 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#1e8a8a] hover:bg-[#1e8a8a] focus-visible:outline-2 focus-visible:outline-white"
          >
            <Maximize2 className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        </div>

        {/* Previous / Next Overlay Controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous product image"
              className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0c1e21]/65 text-white backdrop-blur-sm transition-all hover:border-[#1e8a8a] hover:bg-[#1e8a8a] focus-visible:outline-2 focus-visible:outline-white sm:left-4 sm:size-11"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0c1e21]/65 text-white backdrop-blur-sm transition-all hover:border-[#1e8a8a] hover:bg-[#1e8a8a] focus-visible:outline-2 focus-visible:outline-white sm:right-4 sm:size-11"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Caption & Image Counter */}
        <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-4">
          <p className="text-xs font-medium leading-snug text-white/95 sm:text-sm">
            {current.caption}
          </p>
          {hasMultiple && (
            <span className="shrink-0 rounded-full border border-white/20 bg-[#0c1e21]/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
              {activeIndex + 1} / {items.length}
            </span>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div
          role="group"
          aria-label="Product gallery thumbnails"
          className="grid grid-cols-3 gap-3 sm:gap-4"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`View image ${idx + 1}: ${item.caption}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative aspect-[16/10] min-h-11 w-full overflow-hidden rounded-[10px] border-2 bg-[#0c1e21] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a] ${
                  isSelected
                    ? "border-[#1e8a8a] shadow-sm ring-2 ring-[#1e8a8a]/25"
                    : "border-[#c9d1d1] opacity-75 hover:border-[#1e8a8a]/60 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 22vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className={`absolute right-2 bottom-2 inline-flex size-6 items-center justify-center rounded-full font-mono text-[10px] font-bold backdrop-blur-sm ${
                    isSelected
                      ? "bg-[#1e8a8a] text-white"
                      : "bg-[#0c1e21]/70 text-white/85"
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        closedby="any"
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e)) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="boomtec-modal m-auto w-[min(72rem,calc(100dvw-1.5rem))] max-h-[92dvh] overflow-hidden rounded-[16px] border border-white/15 bg-[#0c1e21] p-0 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="truncate font-mono text-xs font-semibold tracking-wider text-[#7be0e0] sm:text-sm"
            >
              {model} — Image {activeIndex + 1} of {items.length}
            </h2>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close fullscreen image"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#1e8a8a]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-[min(65dvh,40rem)] w-full bg-[#071214]">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="95vw"
            className="object-contain"
          />
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute top-1/2 left-4 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0c1e21]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#1e8a8a]"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute top-1/2 right-4 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0c1e21]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#1e8a8a]"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-white/10 px-5 py-3.5 text-center sm:px-6">
          <p className="text-xs text-[#d8e5e5] sm:text-sm">{current.caption}</p>
        </div>
      </dialog>
    </div>
  );
}
