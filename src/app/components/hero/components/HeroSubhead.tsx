import React from "react";
import { cn } from "../../ui/utils";
import { useIsMobile } from "../../ui/use-mobile";
import { heroIntroForDisplay } from "../utils/hero-utils";

export type HeroSubheadSizePreset = "default" | "overlay-tagline" | "overlay-body";

const SUBHEAD_SIZE_PRESETS: Record<HeroSubheadSizePreset, string> = {
  default:
    "text-base leading-relaxed text-[var(--accent)] opacity-100 sm:text-lg md:text-xl lg:text-2xl",
  "overlay-tagline":
    "text-sm font-semibold leading-snug text-white/95 sm:text-base md:text-lg max-w-2xl mx-auto",
  "overlay-body":
    "text-sm leading-relaxed text-white/90 sm:text-base md:text-[1.0625rem] max-w-2xl mx-auto",
};

interface HeroSubheadProps {
  subhead: string;
  spacing?: string;
  className?: string;
  sizePreset?: HeroSubheadSizePreset;
  /** Shorten copy on mobile only; desktop shows full text. */
  truncateOnMobile?: boolean;
  hasGenericBelow?: boolean;
  truncateMode?: "headline" | "body";
}

export function HeroSubhead({
  subhead,
  spacing,
  className = "",
  sizePreset = "default",
  truncateOnMobile = false,
  hasGenericBelow = false,
  truncateMode = "body",
}: HeroSubheadProps) {
  const isMobile = useIsMobile();
  const displayText =
    truncateOnMobile && isMobile
      ? heroIntroForDisplay(subhead, { hasGenericBelow, mode: truncateMode })
      : subhead;
  return (
    <p
      className={cn(
        "min-w-0 max-w-full font-[family-name:var(--font-family)] break-words",
        SUBHEAD_SIZE_PRESETS[sizePreset],
        spacing && "mb-2",
        className,
      )}
      style={{ fontWeight: "var(--font-weight)" }}
    >
      {displayText}
    </p>
  );
}
