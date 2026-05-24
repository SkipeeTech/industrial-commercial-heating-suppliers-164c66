/**
 * Footer Trust Badges Component - Trust signals/certifications
 */

import React from "react";
import { Shield, Award, Clock } from "lucide-react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface FooterTrustBadgesProps {
  trustItems: string[];
  iconNames: { trust: any };
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "horizontal" | "grid" | "badges";
}

export function FooterTrustBadges({
  trustItems,
  iconNames,
  typography,
  variant = "horizontal",
}: FooterTrustBadgesProps) {
  if (trustItems.length === 0) return null;

  const TrustIcon = iconNames.trust;

  const iconFor = (i: number) => {
    if (i === 0) return <Shield size={20} className="text-[var(--accent)]" />;
    if (i === 1) return <Clock size={20} className="text-[var(--accent)]" />;
    return <Award size={20} className="text-[var(--accent)]" />;
  };

  if (variant === "grid") {
    return (
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        {trustItems.map((item, i) => (
          <div
            key={i}
            className="flex cursor-default items-center gap-2 rounded-[var(--radius-md)] border border-[var(--stroke)] bg-[var(--bgAlt)] p-4 transition-all duration-200 hover:scale-105 hover:shadow-md"
          >
            {iconFor(i)}
            <div className="font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] opacity-90 transition-opacity hover:opacity-100">
              {item}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "badges") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-8">
        {trustItems.map((item, i) => (
          <div
            key={i}
            className="flex cursor-default items-center gap-2 rounded-[var(--radius-md)] border border-[var(--stroke)] bg-[var(--bgAlt)] p-4 transition-all duration-200 hover:scale-105 hover:shadow-md"
          >
            {iconFor(i)}
            <div className="font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] opacity-90 hover:opacity-100">
              {item}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {trustItems.map((item, i) => (
        <div
          key={i}
          className="cursor-default font-[family-name:var(--font-family)] text-base text-[var(--textMuted)] transition-all duration-200 hover:scale-105 hover:text-[var(--text)]"
        >
          {item}
        </div>
      ))}
    </div>
  );
}
