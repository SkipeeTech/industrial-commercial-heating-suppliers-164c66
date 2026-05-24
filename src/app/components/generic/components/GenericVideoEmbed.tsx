import React from "react";

export function GenericVideoEmbed({
  embedUrl,
  className = "",
  fillContainer = false,
}: {
  embedUrl: string;
  className?: string;
  /** Fill a parent with fixed aspect (e.g. 4/3 image frame) instead of default 16/9 box. */
  fillContainer?: boolean;
}) {
  const url = embedUrl.trim();
  if (!url) return null;
  const shell = fillContainer
    ? "relative h-full min-h-[240px] w-full overflow-hidden"
    : "relative aspect-video w-full overflow-hidden rounded-lg shadow-lg";
  return (
    <div className={`${shell} ${className}`.trim()}>
      <iframe
        src={url}
        title="Video"
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
