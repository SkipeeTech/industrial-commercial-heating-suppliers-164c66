import React from "react";
import type { TypographyToken, SpacingTokens } from "../types";

interface HeroTrustBadgesProps {
  trustItems: string[];
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };
  typography: TypographyToken;
  spacing: SpacingTokens;
  maxItems?: number;
  variant?: "horizontal" | "vertical" | "accent-bg";
  iconColor?: string;
  textColor?: string;
}

export function HeroTrustBadges({
  trustItems,
  iconNames,
  maxItems = 3,
  variant = "horizontal",
}: HeroTrustBadgesProps) {
  if (trustItems.length === 0) return null;

  const itemsToShow = trustItems.slice(0, maxItems);

  const containerClass =
    variant === "vertical"
      ? "flex flex-col gap-4"
      : "flex flex-wrap items-center gap-4";

  const badgeClass =
    variant === "accent-bg"
      ? "flex items-center gap-2 text-[var(--surface)] transition-all duration-200 cursor-default group hover:scale-105"
      : "flex items-center gap-1.5 text-[var(--textMuted)] transition-all duration-200 cursor-default group hover:scale-105 group-hover:text-[var(--accent)]";

  const textClass =
    variant === "accent-bg"
      ? "font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--surface)] group-hover:opacity-100"
      : "font-[family-name:var(--font-family)] text-sm opacity-90 group-hover:opacity-100";

  return (
    <div className={containerClass}>
      {itemsToShow.map((item: string, i: number) => {
        const IconComponent = iconNames.primary[i % iconNames.primary.length];
        return (
          <div key={i} className={badgeClass}>
            <IconComponent
              size={variant === "accent-bg" ? 20 : 18}
              className="shrink-0 size-[1.125rem] [&>svg]:w-full [&>svg]:h-full"
            />
            <span className={textClass}>{item}</span>
          </div>
        );
      })}
    </div>
  );
}
