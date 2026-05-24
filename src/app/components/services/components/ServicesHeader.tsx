import React from "react";
import type { TypographyTokens } from "../../nav/types";
import type { SpacingTokens } from "../../hero/types";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

interface ServicesHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  align?: "center" | "left";
}

export function ServicesHeader({
  title,
  subtitle,
  description,
  align = "center",
}: ServicesHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const descClass = align === "center" ? "mx-auto max-w-[600px]" : "";

  return (
    <div className={`mb-12 ${alignClass}`}>
      {subtitle && (
        <div className="font-[family-name:var(--font-family)] text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
          {subtitle}
        </div>
      )}
      <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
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
