import React from "react";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { cn } from "../../ui/utils";

interface HeroImageProps {
  src: string;
  alt: string;
  width?: string | number;
  height?: string | number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  /** Default `4 / 5`. Use `"none"` when the wrapper height is fully controlled by classes (avoids conflicting with `aspect-ratio`). */
  aspectRatio?: React.CSSProperties["aspectRatio"];
  sizes?: string;
  borderRadius?: string;
  boxShadow?: string;
  overlay?: string;
  className?: string;
  /** Wrapper height follows the image; border/radius hug the photo (use with landscape, no crop). */
  frameToImage?: boolean;
  /** Extra classes on the img (e.g. max height on small screens). */
  imgClassName?: string;
}

const objectFitClass: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export function HeroImage({
  src,
  alt,
  objectFit = "cover",
  aspectRatio,
  sizes = "100vw",
  overlay,
  className = "",
  frameToImage = false,
  imgClassName = "",
}: HeroImageProps) {
  const containerClass =
    className ||
    "h-[260px] md:h-[360px] lg:h-[480px] rounded-2xl shadow-lg";
  const fitClass = objectFitClass[objectFit] ?? "object-cover";
  const letterboxBg =
    objectFit === "contain" && !frameToImage ? "bg-black/5" : "";

  const resolvedAspectRatio = aspectRatio ?? "4 / 5";
  const wrapperStyle: React.CSSProperties = frameToImage
    ? {}
    : { aspectRatio: resolvedAspectRatio };

  const imageClassName = frameToImage
    ? cn("block h-auto w-full max-w-full", imgClassName)
    : cn("h-full w-full", fitClass, imgClassName);

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        letterboxBg,
        containerClass,
        !frameToImage && "w-full",
        frameToImage &&
          "w-full max-md:mx-auto max-md:w-fit max-md:max-w-full md:w-full",
      )}
      style={wrapperStyle}
    >
      <ResponsiveCmsImage
        src={src}
        alt={alt}
        sizes={sizes}
        disableFadeIn
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className={imageClassName}
      />
      {overlay && (
        <div
          className="absolute inset-0"
          style={{ background: overlay }}
          aria-hidden
        />
      )}
    </div>
  );
}
