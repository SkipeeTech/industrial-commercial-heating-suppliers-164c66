import React from "react";
import { useIsMobile } from "../../ui/use-mobile";
import { heroIntroForDisplay } from "../utils/hero-utils";

export type HeroHeadlineSizePreset = "default" | "overlay-subpage" | "overlay-home";

const HEADLINE_SIZE_PRESETS: Record<HeroHeadlineSizePreset, string> = {
  default: "typo-role-h1 leading-tight tracking-tight text-[var(--text)]",
  "overlay-subpage":
    "text-[1.375rem] font-bold leading-[1.15] tracking-tight text-white sm:text-2xl md:text-[1.75rem] lg:text-[1.875rem] max-w-3xl mx-auto",
  "overlay-home":
    "text-2xl font-bold leading-[1.1] tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[2.75rem] max-w-4xl mx-auto",
};

interface HeroHeadlineProps {
  headline: string;
  spacing?: string;
  multiplier?: number;
  className?: string;
  sizePreset?: HeroHeadlineSizePreset;
  truncateOnMobile?: boolean;
  hasGenericBelow?: boolean;
}

export function HeroHeadline({
  headline,
  spacing,
  multiplier = 1,
  className = "",
  sizePreset = "default",
  truncateOnMobile = false,
  hasGenericBelow = false,
}: HeroHeadlineProps) {
  const isMobile = useIsMobile();
  const displayHeadline =
    truncateOnMobile && isMobile
      ? heroIntroForDisplay(headline, { hasGenericBelow, mode: "headline" })
      : headline;
  const sizeClass =
    sizePreset !== "default"
      ? HEADLINE_SIZE_PRESETS[sizePreset]
      : multiplier >= 1.1
        ? "typo-role-h1 leading-tight tracking-tight text-[var(--text)]"
        : "typo-role-h1 leading-tight tracking-tight text-[var(--text)]";

  return (
    <h1
      className={`block w-full whitespace-pre-line font-[family-name:var(--font-family)] ${sizeClass} ${spacing ? "mb-2" : ""} ${className}`}
      style={{ fontWeight: "var(--font-weight)" }}
    >
      {displayHeadline}
    </h1>
  );
}
