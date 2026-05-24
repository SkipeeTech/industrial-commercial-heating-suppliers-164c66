import React, { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryLightboxSlide = {
  imageUrl: string;
  alt?: string;
  caption?: string;
};

type GalleryImageLightboxProps = {
  slides: GalleryLightboxSlide[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function GalleryImageLightbox({
  slides,
  index,
  onClose,
  onIndexChange,
}: GalleryImageLightboxProps) {
  const total = slides.length;
  const slide = slides[index];
  const hasMultiple = total > 1;

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + total) % total);
  }, [index, onIndexChange, total]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % total);
  }, [index, onIndexChange, total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasMultiple) goPrev();
      if (e.key === "ArrowRight" && hasMultiple) goNext();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, goPrev, goNext, hasMultiple]);

  if (!slide) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-none bg-white/10 text-white hover:bg-white/20"
      >
        <X className="h-6 w-6" />
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-white/10 text-white hover:bg-white/20 md:left-4"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-white/10 text-white hover:bg-white/20 md:right-4"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </>
      )}

      <figure
        className="relative mx-auto flex max-h-full max-w-full flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={slide.imageUrl}
          alt={slide.alt || "Gallery image"}
          className="max-h-[calc(100vh-8rem)] max-w-full object-contain"
          decoding="async"
        />
        {slide.caption ? (
          <figcaption className="mt-3 max-w-2xl text-center text-sm text-white/90 md:text-base">
            {slide.caption}
          </figcaption>
        ) : null}
        {hasMultiple ? (
          <p className="mt-2 text-xs text-white/60">
            {index + 1} / {total}
          </p>
        ) : null}
      </figure>
    </div>
  );
}
