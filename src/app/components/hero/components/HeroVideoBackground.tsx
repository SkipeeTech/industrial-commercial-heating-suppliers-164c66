import React from "react";
import { heroEmbedAutoplayUrl } from "../utils/hero-video-url";

interface HeroVideoBackgroundProps {
  url: string;
  kind: "embed" | "file";
  posterUrl?: string;
  overlayClassName?: string;
}

export function HeroVideoBackground({
  url,
  kind,
  posterUrl,
  overlayClassName = "",
}: HeroVideoBackgroundProps) {
  const src = url.trim();
  if (!src) return null;

  return (
    <>
      {kind === "file" ? (
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          poster={posterUrl || undefined}
          aria-hidden
        >
          <source src={src} />
        </video>
      ) : (
        <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
          {posterUrl ? (
            <img
              src={posterUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          ) : null}
          <iframe
            src={heroEmbedAutoplayUrl(src)}
            title=""
            className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            tabIndex={-1}
          />
        </div>
      )}
      {overlayClassName ? (
        <div className={`absolute inset-0 ${overlayClassName}`} aria-hidden />
      ) : null}
    </>
  );
}
