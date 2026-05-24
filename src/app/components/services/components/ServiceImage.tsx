import React from "react";

interface ServiceImageProps {
  src: string;
  alt: string;
  height?: string | number;
  width?: string | number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  borderRadius?: string;
  className?: string;
}

const objectFitClass: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export function ServiceImage({
  src,
  alt,
  objectFit = "cover",
  className = "",
}: ServiceImageProps) {
  const fitClass = objectFitClass[objectFit] ?? "object-cover";

  return (
    <div
      className={`h-[200px] w-full overflow-hidden rounded-lg ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full ${fitClass}`}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
