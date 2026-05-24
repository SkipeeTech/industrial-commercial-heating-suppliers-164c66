import React from "react";
import type { TypographyToken } from "../types";

interface HeroSubtitleProps {
  subtitle: string;
  typography: TypographyToken;
  spacing?: string;
  className?: string;
}

export function HeroSubtitle({
  subtitle,
  typography,
  spacing,
  className = "",
}: HeroSubtitleProps) {
  if (!subtitle) return null;

  return (
    <div
      className={`typo-role-subheader font-[family-name:var(--font-family)] font-bold uppercase tracking-wider text-[var(--accent)] ${spacing ? "mb-4" : ""} ${className}`}
    >
      {subtitle}
    </div>
  );
}
