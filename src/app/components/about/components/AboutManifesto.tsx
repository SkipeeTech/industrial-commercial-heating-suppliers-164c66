import React from "react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface AboutManifestoProps {
  manifesto: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "large" | "medium" | "small";
  color?: string;
  lineHeight?: number | string;
}

export function AboutManifesto({
  manifesto,
  variant = "medium",
}: AboutManifestoProps) {
  const sizeClass =
    variant === "large"
      ? "text-2xl"
      : variant === "small"
        ? "text-base"
        : "text-lg";
  const leadingClass = variant === "large" ? "leading-normal" : "leading-relaxed";

  return (
    <p
      className={`font-[family-name:var(--font-family)] ${sizeClass} font-normal text-[var(--textMuted)] ${leadingClass} mb-12`}
    >
      {manifesto}
    </p>
  );
}
