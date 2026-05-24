import React from "react";

interface ContactImageProps {
  src: string;
  alt: string;
  height?: string | number;
  width?: string | number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  borderRadius?: string;
  overlay?: string;
  border?: string;
  className?: string;
}

const objectFitClass: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export function ContactImage({
  src,
  alt,
  objectFit = "cover",
  overlay,
  className = "",
}: ContactImageProps) {
  const fitClass = objectFitClass[objectFit] ?? "object-cover";

  return (
    <div className={`relative h-[600px] w-full overflow-hidden rounded-2xl ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`h-full w-full ${fitClass}`}
        loading="eager"
        decoding="async"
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
