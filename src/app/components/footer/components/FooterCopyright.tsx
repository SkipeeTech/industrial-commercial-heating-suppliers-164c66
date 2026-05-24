/**
 * Footer Copyright Component - Copyright text and legal links
 */

import React from "react";
import type { FooterLink } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface FooterCopyrightProps {
  copyrightText: string;
  legalLinks?: FooterLink[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  align?: "left" | "center" | "right";
}

export function FooterCopyright({
  copyrightText,
  legalLinks = [],
  align = "left",
}: FooterCopyrightProps) {
  const alignClass =
    align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
  const justifyClass =
    align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-between";

  if (legalLinks.length === 0) {
    return (
      <div
        className={`font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)] ${alignClass}`}
      >
        {copyrightText}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-6 ${justifyClass}`}>
      <div className="font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)]">
        {copyrightText}
      </div>
      <div className="flex gap-4">
        {legalLinks.map((link, i) => (
          <span
            key={i}
            className="cursor-pointer font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)] hover:text-[var(--text)]"
          >
            {link.label}
          </span>
        ))}
      </div>
    </div>
  );
}
