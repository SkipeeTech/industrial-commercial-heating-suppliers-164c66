import React from "react";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";

interface AboutImageProps {
  src: string;
  alt: string;
  height?: string | number;
  width?: string | number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  borderRadius?: string;
  overlay?: string;
  className?: string;
}

const objectFitClass: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export function AboutImage({
  src,
  alt,
  objectFit = "cover",
  overlay,
  className = "",
}: AboutImageProps) {
  const fitClass = objectFitClass[objectFit] ?? "object-cover";

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <ResponsiveCmsImage
        src={src}
        alt={alt}
        className={`block h-full w-full ${fitClass}`}
        sizes="(min-width: 1024px) 40vw, 100vw"
        disableFadeIn
        loading="eager"
        decoding="async"
      />

      {overlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: overlay }}
          aria-hidden
        />
      )}
    </div>
  );
}