/**
 * Shared page layout component
 * Provides consistent structure for all pages (single and multi-page modes).
 * When inside ThemeProvider, uses theme-aware CSS variables and transition.
 */

import React, { useMemo } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { generateCSSVariablesFromSiteData } from "../../utils/css-variables";
import { generateLayoutRuntimeStyles } from "../../utils/layout-runtime-styles";

interface PageLayoutProps {
  children: React.ReactNode;
  siteData: any;
  styleVars: React.CSSProperties;
}

export function PageLayout({ children, siteData, styleVars }: PageLayoutProps) {
  const { theme } = useTheme();
  const themeAwareVars = useMemo(
    () => generateCSSVariablesFromSiteData(siteData, theme),
    [siteData, theme]
  );
  const layoutRuntimeStyles = useMemo(
    () => generateLayoutRuntimeStyles(siteData),
    [siteData]
  );

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        ...themeAwareVars,
        background: "var(--bg)",
        transition: "background-color 0.25s ease, color 0.25s ease",
      }}
    >
      <div
        id="PAGE"
        className="w-full overflow-x-hidden"
        style={themeAwareVars}
      >
        {layoutRuntimeStyles ? <style>{layoutRuntimeStyles}</style> : null}
        {children}
      </div>
    </div>
  );
}
