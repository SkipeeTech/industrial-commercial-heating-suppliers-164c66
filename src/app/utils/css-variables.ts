import React from "react";
import { deriveTypographyRoleSizes } from "@/app/utils/typography-role-sizes";
import { textColorOnSolidFill } from "@/app/utils/css-color-luminance";

const DEFAULT_LIGHT_BG = "#ffffff";
const DEFAULT_LIGHT_TEXT = "#0f172a";
const DEFAULT_DARK_BG = "#0f172a";
const DEFAULT_DARK_TEXT = "#f8fafc";

const FONT_FAMILY_ALIAS_MAP: Record<string, string> = {
  Roboto: "Roboto Variable",
  "DM Sans": "DM Sans Variable",
  Montserrat: "Montserrat Variable",
  "Playfair Display": "Playfair Display Variable",
};

function resolveFontFamily(fontFamily?: string): string {
  const requested = typeof fontFamily === "string" ? fontFamily.trim() : "";
  if (!requested) return "Roboto Variable";
  return FONT_FAMILY_ALIAS_MAP[requested] ?? requested;
}

/**
 * Converts siteData design tokens to CSS custom properties.
 * When theme is "dark", uses darkBackgroundColor/darkTextColor from siteData or derives defaults.
 */
export function generateCSSVariablesFromSiteData(
  siteData: any,
  theme?: "light" | "dark"
): React.CSSProperties {
  try {
    const brandColors = siteData?.colors as
      | { primary?: string; accent?: string; bg?: string; text?: string }
      | undefined;
    const brandFonts = siteData?.fonts as
      | { heading?: string; body?: string; googleFontHref?: string }
      | undefined;
    const requestedFontFamily =
      brandFonts?.heading || brandFonts?.body || siteData?.fontFamily || "Roboto";
    const fontFamily = resolveFontFamily(requestedFontFamily);
    const fontWeight = siteData.fontWeight ?? 400;
    const typographyRoleSizes = deriveTypographyRoleSizes(siteData?.typography);
    const lightBg =
      brandColors?.bg ?? siteData.backgroundColor ?? siteData.bg ?? DEFAULT_LIGHT_BG;
    const lightText =
      brandColors?.text ?? siteData.textColor ?? siteData.text ?? DEFAULT_LIGHT_TEXT;

    const isDark = theme === "dark";
    const bg = isDark
      ? (siteData.darkBackgroundColor || DEFAULT_DARK_BG)
      : lightBg;
    const text = isDark
      ? (siteData.darkTextColor || DEFAULT_DARK_TEXT)
      : lightText;

    if (process.env.NODE_ENV === "development") {
      console.log("[FONT_DEBUG][css-vars] input/resolved", {
        siteDataFontFamily: requestedFontFamily,
        resolvedFontFamily: fontFamily,
        siteDataFontWeight: siteData?.fontWeight,
        resolvedFontWeight: fontWeight,
        theme,
      });
    }

    const fontStack =
      fontFamily === "Roboto Variable"
        ? `"${fontFamily}", "Roboto VF Metrics Fallback", "Skipee Latin Fallback", system-ui, sans-serif`
        : `"${fontFamily}", "Skipee Latin Fallback", system-ui, sans-serif`;

    const accent =
      brandColors?.primary ?? siteData.primaryColor ?? siteData.accent ?? "#3b82f6";

    const cssVars = {
      "--bg": bg,
      "--text": text,
      "--font-family": fontFamily,
      "--font-weight": String(fontWeight),
      "--typo-h1-mobile": `${typographyRoleSizes.h1.mobile}px`,
      "--typo-h1-tablet": `${typographyRoleSizes.h1.tablet}px`,
      "--typo-h1-desktop": `${typographyRoleSizes.h1.desktop}px`,
      "--typo-subheader-mobile": `${typographyRoleSizes.subheader.mobile}px`,
      "--typo-subheader-tablet": `${typographyRoleSizes.subheader.tablet}px`,
      "--typo-subheader-desktop": `${typographyRoleSizes.subheader.desktop}px`,
      "--typo-nav-link-mobile": `${typographyRoleSizes.navLink.mobile}px`,
      "--typo-nav-link-tablet": `${typographyRoleSizes.navLink.tablet}px`,
      "--typo-nav-link-desktop": `${typographyRoleSizes.navLink.desktop}px`,
      "--typo-footer-link-mobile": `${typographyRoleSizes.footerLink.mobile}px`,
      "--typo-footer-link-tablet": `${typographyRoleSizes.footerLink.tablet}px`,
      "--typo-footer-link-desktop": `${typographyRoleSizes.footerLink.desktop}px`,
      "--accent": accent,
      "--button-primary-text": textColorOnSolidFill(accent),
      "--accent2": brandColors?.accent ?? siteData.secondaryColor ?? siteData.accent2 ?? "#60a5fa",
      "--color-primary": brandColors?.primary ?? siteData.primaryColor ?? "#3b82f6",
      "--color-accent": brandColors?.accent ?? siteData.secondaryColor ?? "#60a5fa",
      "--color-bg": bg,
      "--color-text": text,
      "--font-heading": brandFonts?.heading
        ? `"${brandFonts.heading}", ${fontFamily}, system-ui, sans-serif`
        : fontStack,
      "--font-body": brandFonts?.body
        ? `"${brandFonts.body}", ${fontFamily}, system-ui, sans-serif`
        : fontStack,
      "--surface": bg,
      "--surfaceAlt": bg,
      "--bgAlt": bg,
      "--textMuted": text,
      "--text-secondary": text,
      "--stroke": isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)",
      "--strokeSoft": isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
      "--radius-sm": "4px",
      "--radius-md": "8px",
      "--radius-lg": "12px",
      fontFamily: fontStack,
      fontWeight,
      color: text,
    } as React.CSSProperties;

    if (process.env.NODE_ENV === "development") {
      console.log("[FONT_DEBUG][css-vars] output", {
        cssVarFontFamily: (cssVars as any)["--font-family"],
        cssVarFontWeight: (cssVars as any)["--font-weight"],
        inlineFontFamily: (cssVars as any).fontFamily,
        inlineFontWeight: (cssVars as any).fontWeight,
      });
    }

    return cssVars;
  } catch (error) {
    console.error("[CSS_VARS] Error generating CSS variables:", error);
    return {
      "--bg": DEFAULT_LIGHT_BG,
      "--text": DEFAULT_LIGHT_TEXT,
      "--font-family": "Roboto Variable",
      "--font-weight": "400",
      "--accent": "#3b82f6",
      "--button-primary-text": "#ffffff",
      "--accent2": "#60a5fa",
    } as React.CSSProperties;
  }
}
