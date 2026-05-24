import React from "react";
import type { TypographyTokens, SpacingTokens } from "../types";

interface Stat {
  value: string;
  label: string;
}

interface HeroStatsProps {
  stats: Stat[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "horizontal" | "grid" | "vertical";
  textColor?: string;
  valueColor?: string;
  borderTop?: boolean;
}

export function HeroStats({
  stats,
  variant = "horizontal",
  borderTop = false,
}: HeroStatsProps) {
  if (stats.length === 0) return null;

  const containerClass =
    variant === "vertical"
      ? "flex flex-col gap-4"
      : variant === "grid"
        ? "grid grid-cols-2 gap-4"
        : `flex flex-wrap justify-center gap-8 ${borderTop ? "border-t border-white/20 pt-6" : ""}`;

  const alignClass = variant === "grid" ? "text-left" : "text-center";

  return (
    <div className={containerClass}>
      {stats.map((stat, i) => (
        <div key={i} className={alignClass}>
          <div className="font-[family-name:var(--font-family)] text-2xl font-bold text-[var(--accent)] mb-1">
            {stat.value}
          </div>
          <div className="font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
