import React from "react";
import type { TimelineItem } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface AboutTimelineProps {
  items: TimelineItem[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export function AboutTimeline({
  items,
}: AboutTimelineProps) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-6">
      {items.map((item, i) => (
        <div key={i} className="flex gap-4 items-start">
          <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] min-w-[90px] shrink-0">
            {item.year}
          </div>
          <div className="font-[family-name:var(--font-family)] text-base text-[var(--text)] pt-1 border-l-2 border-[var(--stroke)] pl-4">
            {item.event || item.title || item.description}
          </div>
        </div>
      ))}
    </div>
  );
}
