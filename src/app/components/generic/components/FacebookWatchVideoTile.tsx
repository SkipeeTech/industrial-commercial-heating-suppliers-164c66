import React from "react";

/**
 * Clickable video tile — poster + play overlay linking to Facebook (embeds are often blocked).
 */
export function FacebookWatchVideoTile({
  watchUrl,
  posterUrl,
  className = "",
  label = "Watch on Facebook",
}: {
  watchUrl: string;
  posterUrl?: string;
  className?: string;
  label?: string;
}) {
  const href = watchUrl.trim();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--surface)] no-underline ${className}`.trim()}
      aria-label={label}
    >
      {posterUrl ? (
        <img
          src={posterUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/20 to-[var(--bg)]" />
      )}
      <div className="absolute inset-0 bg-[var(--bg)]/25 transition-colors group-hover:bg-[var(--bg)]/35" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
        <span
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform group-hover:scale-105"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-current">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="rounded-md bg-[var(--bg)]/90 px-3 py-1.5 text-sm font-semibold text-[var(--text)] shadow">
          {label}
        </span>
      </div>
    </a>
  );
}
