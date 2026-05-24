import React, { useEffect, useState } from "react";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";

export function HeroSlideshowBackground({
  images,
  intervalMs = 2000,
  overlayClassName = "bg-black/35",
}: {
  images: string[];
  intervalMs?: number;
  overlayClassName?: string;
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  useEffect(() => {
    if (total <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, Math.max(1500, intervalMs));
    return () => clearInterval(id);
  }, [total, intervalMs]);

  if (total === 0) return null;

  return (
    <>
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <ResponsiveCmsImage
            src={src}
            alt=""
            className="h-full w-full object-cover object-center"
            sizes="100vw"
            disableFadeIn={i > 0}
            fetchPriority={i === 0 ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
      ))}
      <div className={`absolute inset-0 ${overlayClassName}`} aria-hidden />
    </>
  );
}
