import React from "react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface ContactCTAProps {
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  typography: TypographyTokens;
  spacing: SpacingTokens;
  styleFamily?: string;
}

export function ContactCTA({
  text,
  href,
  onClick,
  variant = "primary",
  typography,
  spacing,
  styleFamily = "clean-modern",
}: ContactCTAProps) {
  const styleConfig = {
    borderStyle: "1px solid var(--stroke)",
    borderRadius: "var(--radius-md)",
    accentWeight: 600,
  };

  const buttonStyle: React.CSSProperties = {
    background: variant === "primary" ? "var(--accent)" : "var(--surface)",
    color: variant === "primary" ? "var(--surface)" : "var(--text)",
    border: variant === "secondary" ? "1px solid var(--stroke)" : "none",
    borderRadius: styleConfig.borderRadius,
    padding:
      styleFamily === "bold-commercial"
        ? `${spacing.lg} ${spacing.xxl}`
        : `${spacing.md} ${spacing.xl}`,
    fontFamily: "var(--font-family)",
    fontSize:
      styleFamily === "bold-commercial"
        ? typography.h4.size
        : typography.body.size,
    fontWeight: styleConfig.accentWeight,
    cursor: "pointer",
    textTransform:
      styleFamily === "bold-commercial" ? ("uppercase" as any) : "none",
    letterSpacing: styleFamily === "bold-commercial" ? "0.05em" : "normal",
    textDecoration: "none",
    display: "inline-block",
  };

  if (href) {
    return (
      <a href={href} style={buttonStyle}>
        {text}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} style={buttonStyle}>
      {text}
    </button>
  );
}
