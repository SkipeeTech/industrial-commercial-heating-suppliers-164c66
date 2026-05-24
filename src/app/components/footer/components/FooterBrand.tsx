/**
 * Footer Brand Component - Logo + Business Name + Tagline
 */

import React from "react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface FooterBrandProps {
  businessName: string;
  logoUrl?: string;
  tagline?: string;
  iconNames: { badge: any };
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "minimal" | "prominent" | "centered";
}

export function FooterBrand({
  businessName,
  logoUrl,
  tagline,
  iconNames,
  variant = "minimal",
}: FooterBrandProps) {
  const BadgeIcon = iconNames.badge;

  if (variant === "centered") {
    return (
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-3">
          {logoUrl ? (
            <img src={logoUrl} alt={businessName} className="h-8 w-auto" loading="eager" decoding="async" />
          ) : (
            <BadgeIcon size={32} className="text-[var(--accent)]" />
          )}
          <div className="font-[family-name:var(--font-family)] font-bold text-xl text-[var(--text)]">
            {businessName}
          </div>
        </div>
        {tagline && (
          <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)] leading-relaxed text-center">
            {tagline}
          </p>
        )}
      </div>
    );
  }

  if (variant === "prominent") {
    return (
      <div className="min-w-0">
        <div className={`flex items-center gap-3 ${tagline ? "mb-4" : ""}`}>
          {logoUrl ? (
            <img src={logoUrl} alt={businessName} className="h-8 w-auto" loading="eager" decoding="async" />
          ) : (
            <BadgeIcon size={32} className="text-[var(--accent)]" />
          )}
          <div className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)]">
            {businessName}
          </div>
        </div>
        {tagline && (
          <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)] leading-relaxed break-words">
            {tagline}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 min-w-0">
      {logoUrl ? (
        <img src={logoUrl} alt={businessName} className="h-8 w-auto shrink-0" loading="eager" decoding="async" />
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)]">
          <BadgeIcon size={18} className="text-[var(--surface)]" />
        </div>
      )}
      <div className="font-[family-name:var(--font-family)] font-semibold text-base text-[var(--text)] min-w-0">
        {businessName}
      </div>
    </div>
  );
}
