import React from "react";
import type { TypographyTokens } from "../../nav/types";
import type { SpacingTokens } from "../../hero/types";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

interface ContactHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  align?: "center" | "left";
  styleFamily?: string;
}

export function ContactHeader({
  title,
  subtitle,
  description,
  align = "center",
  styleFamily = "clean-modern",
}: ContactHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const descClass = align === "center" ? "mx-auto max-w-[600px]" : "";
  const titleClass =
    styleFamily === "bold-commercial"
      ? "uppercase tracking-wide"
      : styleFamily === "luxury-editorial"
        ? "tracking-tight"
        : "";
  const titleFontOverride =
    styleFamily === "luxury-editorial" ? "font-[family-name:var(--font-serif)]" : "";

  return (
    <div className={`mb-12 ${alignClass}`}>
      {subtitle && (
        <div className="font-[family-name:var(--font-family)] text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-2">
          {subtitle}
        </div>
      )}
      <h2
        className={`${SECTION_MAIN_TITLE_CLASS} mb-4 ${titleClass} ${titleFontOverride}`.trim()}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`font-[family-name:var(--font-family)] text-lg text-[var(--textMuted)] leading-relaxed ${descClass}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
