import React from "react";
import { textColorOnSolidFill } from "./css-color-luminance";

function parseHexColor(color: string): { r: number; g: number; b: number } | null {
  const hex = color.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(hex)) return null;
  const full =
    hex.length === 3
      ? hex
          .split("")
          .map((c) => c + c)
          .join("")
      : hex;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function relativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

/** Pick readable text on a solid section background when CMS/import omitted textColor. */
export function textColorOnBackground(backgroundColor?: string): string | undefined {
  if (!backgroundColor?.trim()) return undefined;
  const rgb = parseHexColor(backgroundColor);
  if (!rgb) return undefined;
  return relativeLuminance(rgb) < 0.45 ? "#ffffff" : "#0f172a";
}

function normalizeColorKey(color: string): string {
  return color.trim().toLowerCase();
}

/**
 * Builds CSS custom properties from per-section design tokens.
 * Use on section/footer root so --bg, --text, --accent etc. override globals for that section only.
 * Omit properties that are missing so global tokens apply.
 */
export function getSectionStyleVars(
  tokens: Record<string, unknown> | undefined,
  options?: { globalAccent?: string }
): React.CSSProperties {
  const t = tokens || {};
  const bg = (t.backgroundColor as string) || undefined;
  const explicitText = (t.textColor as string) || undefined;
  const autoText = bg ? textColorOnBackground(bg) : undefined;
  let text = explicitText || autoText || undefined;
  if (bg && explicitText && autoText) {
    const bgRgb = parseHexColor(bg);
    const textRgb = parseHexColor(explicitText);
    if (bgRgb && textRgb) {
      const diff = Math.abs(relativeLuminance(bgRgb) - relativeLuminance(textRgb));
      if (diff < 0.35) text = autoText;
    }
  }

  let accent = (t.primaryColor as string) || undefined;
  if (bg && accent && normalizeColorKey(accent) === normalizeColorKey(bg)) {
    accent =
      (t.secondaryColor as string) ||
      options?.globalAccent ||
      (text === "#ffffff" ? "#ffffff" : undefined);
  }

  return {
    "--bg": bg,
    "--text": text,
    "--font-family": (t.fontFamily as string) || undefined,
    "--font-weight":
      t.fontWeight != null ? String(t.fontWeight) : undefined,
    "--accent": accent,
    ...(accent ? { "--button-primary-text": textColorOnSolidFill(accent) } : {}),
    "--accent2": (t.secondaryColor as string) || undefined,
  } as React.CSSProperties;
}
