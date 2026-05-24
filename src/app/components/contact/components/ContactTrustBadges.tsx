import React from "react";
import { Clock, CheckCircle2, Shield, Award, Zap } from "lucide-react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface ContactTrustBadgesProps {
  trustItems: string[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "horizontal" | "grid" | "vertical";
  styleFamily?: string;
}

const trustIcons = [Clock, CheckCircle2, Shield, Award, Zap];

export function ContactTrustBadges({
  trustItems,
  variant = "horizontal",
  styleFamily = "clean-modern",
}: ContactTrustBadgesProps) {
  if (!trustItems || trustItems.length === 0) return null;

  const textWeight = styleFamily === "bold-commercial" ? "font-bold" : "font-semibold";

  if (variant === "vertical") {
    return (
      <div className="flex flex-col gap-4">
        {trustItems.map((item, i) => {
          const IconComponent = trustIcons[i % trustIcons.length];
          return (
            <div
              key={i}
              className="flex cursor-default items-center gap-3 transition-transform duration-200 hover:scale-105"
            >
              <IconComponent size={20} className="shrink-0 text-[var(--accent)]" />
              <span className={`font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 transition-opacity duration-200 hover:opacity-100 ${textWeight}`}>
                {item}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === "grid") {
    const cols = Math.min(trustItems.length, 3);
    const gridClass =
      cols === 1 ? "grid-cols-1" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    return (
      <div className={`grid gap-4 ${gridClass}`}>
        {trustItems.map((item, i) => {
          const IconComponent = trustIcons[i % trustIcons.length];
          return (
            <div
              key={i}
              className="flex cursor-default items-center gap-3 transition-transform duration-200 hover:scale-105"
            >
              <IconComponent size={20} className="shrink-0 text-[var(--accent)]" />
              <span className={`font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 hover:opacity-100 ${textWeight}`}>
                {item}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6">
      {trustItems.map((item, i) => {
        const IconComponent = trustIcons[i % trustIcons.length];
        return (
          <div
            key={i}
            className="flex cursor-default items-center gap-3 transition-transform duration-200 hover:scale-105"
          >
            <IconComponent size={20} className="shrink-0 text-[var(--accent)]" />
            <span className={`font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 hover:opacity-100 ${textWeight}`}>
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
}
