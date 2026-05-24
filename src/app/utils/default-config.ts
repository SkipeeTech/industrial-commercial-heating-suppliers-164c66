/**
 * Default config utility
 * Provides fallback default configuration when config files are not available
 */

import type {
  VariantConfig,
  MicroVariations,
  SectionIndices,
  StyleControls,
  DesignTokens,
  StyleFamily,
  TypographyCharacter,
} from "@/app/types/variant-config";

/**
 * Get default micro variations
 */
export function getDefaultMicroVariations(): MicroVariations {
  return {
    textAlign: "left",
    ctaOrder: "primary-secondary",
    accentPosition: "top",
    mediaPosition: "left",
    emphasis: "balanced",
    imageLayout: "single",
  };
}

/**
 * Generate design tokens from style controls
 * Full implementation matching landing-page-generator/src/app/App.tsx (lines 134-257)
 * and lib/services/variant-config-generator.ts
 */
function generateDesignTokens(controls: StyleControls): DesignTokens {
  const {
    styleFamily,
    complexity,
    luxury,
    futurism,
    typography: typographyCharacter,
  } = controls;

  // GRID SYSTEM
  const grid = (() => {
    if (complexity === "low") {
      return {
        maxWidth: "1200px",
        columns: 12,
        gutterX: "24px",
        gutterY: "24px",
      };
    } else if (complexity === "medium") {
      return {
        maxWidth: "1280px",
        columns: 12,
        gutterX: "32px",
        gutterY: "32px",
      };
    } else if (complexity === "high") {
      return {
        maxWidth: "1440px",
        columns: 12,
        gutterX: "40px",
        gutterY: "48px",
      };
    } else {
      return {
        maxWidth: "1600px",
        columns: 12,
        gutterX: "48px",
        gutterY: "64px",
      };
    }
  })();

  // SPACING SCALE
  const spacing = (() => {
    const baseUnit =
      complexity === "low"
        ? 4
        : complexity === "medium"
          ? 6
          : complexity === "high"
            ? 8
            : 10;

    if (luxury === "high" || complexity === "editorial") {
      return {
        xs: `${baseUnit * 1}px`,
        sm: `${baseUnit * 2}px`,
        md: `${baseUnit * 4}px`,
        lg: `${baseUnit * 6}px`,
        xl: `${baseUnit * 10}px`,
        xxl: `${baseUnit * 16}px`,
      };
    } else if (complexity === "high") {
      return {
        xs: `${baseUnit * 1}px`,
        sm: `${baseUnit * 2}px`,
        md: `${baseUnit * 3}px`,
        lg: `${baseUnit * 5}px`,
        xl: `${baseUnit * 8}px`,
        xxl: `${baseUnit * 12}px`,
      };
    } else {
      return {
        xs: `${baseUnit * 1}px`,
        sm: `${baseUnit * 2}px`,
        md: `${baseUnit * 3}px`,
        lg: `${baseUnit * 4}px`,
        xl: `${baseUnit * 6}px`,
        xxl: `${baseUnit * 10}px`,
      };
    }
  })();

  // TYPOGRAPHY SCALE
  const typography = (() => {
    if (complexity === "editorial" || luxury === "high") {
      return {
        h1: {
          size: "96px",
          weight: typographyCharacter === "elegant" ? 400 : 900,
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
        },
        h2: {
          size: "64px",
          weight: typographyCharacter === "elegant" ? 400 : 800,
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
        },
        h3: {
          size: "48px",
          weight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        },
        h4: {
          size: "32px",
          weight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
        },
        body: { size: "16px", weight: 400, lineHeight: 1.7 },
        bodyLarge: { size: "20px", weight: 400, lineHeight: 1.7 },
        label: {
          size: "11px",
          weight: 600,
          letterSpacing: "0.15em",
          transform: "uppercase",
        },
      };
    } else if (complexity === "high") {
      return {
        h1: {
          size: "72px",
          weight: 800,
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
        },
        h2: {
          size: "56px",
          weight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        },
        h3: {
          size: "40px",
          weight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
        },
        h4: {
          size: "28px",
          weight: 600,
          lineHeight: 1.3,
          letterSpacing: "0em",
        },
        body: { size: "16px", weight: 400, lineHeight: 1.6 },
        bodyLarge: { size: "18px", weight: 400, lineHeight: 1.6 },
        label: {
          size: "12px",
          weight: 600,
          letterSpacing: "0.1em",
          transform: "uppercase",
        },
      };
    } else if (complexity === "medium") {
      return {
        h1: {
          size: "56px",
          weight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        },
        h2: {
          size: "48px",
          weight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
        },
        h3: {
          size: "32px",
          weight: 600,
          lineHeight: 1.3,
          letterSpacing: "0em",
        },
        h4: {
          size: "24px",
          weight: 600,
          lineHeight: 1.4,
          letterSpacing: "0em",
        },
        body: { size: "16px", weight: 400, lineHeight: 1.6 },
        bodyLarge: { size: "18px", weight: 400, lineHeight: 1.6 },
        label: {
          size: "13px",
          weight: 600,
          letterSpacing: "0.05em",
          transform: "uppercase",
        },
      };
    } else {
      return {
        h1: {
          size: "48px",
          weight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
        },
        h2: {
          size: "40px",
          weight: 700,
          lineHeight: 1.2,
          letterSpacing: "0em",
        },
        h3: {
          size: "28px",
          weight: 600,
          lineHeight: 1.3,
          letterSpacing: "0em",
        },
        h4: {
          size: "20px",
          weight: 600,
          lineHeight: 1.4,
          letterSpacing: "0em",
        },
        body: { size: "16px", weight: 400, lineHeight: 1.6 },
        bodyLarge: { size: "18px", weight: 400, lineHeight: 1.6 },
        label: {
          size: "14px",
          weight: 600,
          letterSpacing: "0.02em",
          transform: "none",
        },
      };
    }
  })();

  // COLORS
  const colors = getColorTokens(styleFamily);

  // RADIUS
  const radius = (() => {
    if (
      styleFamily === "luxury-editorial" ||
      styleFamily === "premium-minimal"
    ) {
      return { sm: "0px", md: "2px", lg: "4px" };
    } else if (
      styleFamily === "futuristic-tech" ||
      styleFamily === "rugged-industrial"
    ) {
      return { sm: "0px", md: "4px", lg: "8px" };
    } else if (
      styleFamily === "organic-natural" ||
      styleFamily === "bold-commercial"
    ) {
      return { sm: "8px", md: "16px", lg: "24px" };
    } else {
      return { sm: "4px", md: "8px", lg: "12px" };
    }
  })();

  // SHADOW
  const shadow = {
    soft:
      complexity === "low"
        ? "0 2px 8px rgba(0,0,0,0.06)"
        : complexity === "medium"
          ? "0 4px 16px rgba(0,0,0,0.08)"
          : "0 8px 32px rgba(0,0,0,0.12)",
    glow: `0 0 48px ${colors.accent}33`,
  };

  // FONTS
  const fonts = getFontFamily(typographyCharacter);

  return { grid, spacing, typography, colors, radius, shadow, fonts };
}

/**
 * Get color tokens for a style family
 * Extracted from variant-config-generator.ts
 */
function getColorTokens(styleFamily: StyleFamily) {
  const palettes: Record<StyleFamily, any> = {
    "clean-modern": {
      bg: "#ffffff",
      bgAlt: "#f8fafc",
      surface: "#ffffff",
      surfaceAlt: "#f1f5f9",
      text: "#0f172a",
      textMuted: "#64748b",
      accent: "#3b82f6",
      accent2: "#60a5fa",
      stroke: "#e2e8f0",
      strokeSoft: "#f1f5f9",
    },
    "modern-professional": {
      bg: "#f8f9fa",
      bgAlt: "#e9ecef",
      surface: "#ffffff",
      surfaceAlt: "#f8f9fa",
      text: "#212529",
      textMuted: "#6c757d",
      accent: "#0066cc",
      accent2: "#3385d6",
      stroke: "#dee2e6",
      strokeSoft: "#e9ecef",
    },
    "luxury-editorial": {
      bg: "#0a0a0a",
      bgAlt: "#1a1a1a",
      surface: "#141414",
      surfaceAlt: "#1f1f1f",
      text: "#ffffff",
      textMuted: "#999999",
      accent: "#d4af37",
      accent2: "#f4e4c1",
      stroke: "#2a2a2a",
      strokeSoft: "#1a1a1a",
    },
    "futuristic-tech": {
      bg: "#0a0e1a",
      bgAlt: "#0f1420",
      surface: "#141b2e",
      surfaceAlt: "#1a2337",
      text: "#e8edf5",
      textMuted: "#8b9aaa",
      accent: "#00d9ff",
      accent2: "#33e0ff",
      stroke: "#1e2a42",
      strokeSoft: "#151d2e",
    },
    "rugged-industrial": {
      bg: "#1a1d1f",
      bgAlt: "#0f1113",
      surface: "#242729",
      surfaceAlt: "#2d3135",
      text: "#e8e8e8",
      textMuted: "#9ca3af",
      accent: "#ff6b35",
      accent2: "#ff8c5a",
      stroke: "#3d4246",
      strokeSoft: "#2d3135",
    },
    "organic-natural": {
      bg: "#faf8f5",
      bgAlt: "#f2ede6",
      surface: "#ffffff",
      surfaceAlt: "#f7f3ee",
      text: "#3a3328",
      textMuted: "#79726a",
      accent: "#6b8e23",
      accent2: "#8ba655",
      stroke: "#e0d9cf",
      strokeSoft: "#ebe4da",
    },
    "premium-minimal": {
      bg: "#ffffff",
      bgAlt: "#fafafa",
      surface: "#ffffff",
      surfaceAlt: "#f5f5f5",
      text: "#000000",
      textMuted: "#666666",
      accent: "#000000",
      accent2: "#333333",
      stroke: "#e0e0e0",
      strokeSoft: "#f0f0f0",
    },
    "bold-commercial": {
      bg: "#ffffff",
      bgAlt: "#fef2f2",
      surface: "#ffffff",
      surfaceAlt: "#fef2f2",
      text: "#1a1a1a",
      textMuted: "#6b7280",
      accent: "#ef4444",
      accent2: "#f87171",
      stroke: "#f3f4f6",
      strokeSoft: "#f9fafb",
    },
  };

  return palettes[styleFamily];
}

/**
 * Get font family for typography character
 * Extracted from variant-config-generator.ts
 */
function getFontFamily(typography: TypographyCharacter) {
  const fonts: Record<TypographyCharacter, any> = {
    neutral: { display: "Inter", body: "Inter" },
    elegant: { display: "Syne", body: "Inter", serif: "Playfair Display" },
    technical: { display: "Space Grotesk", body: "DM Sans" },
    expressive: {
      display: "Outfit",
      body: "Plus Jakarta Sans",
      serif: "EB Garamond",
    },
  };

  return fonts[typography];
}

/**
 * Create default variant config
 * Used as fallback when config files are not available (development mode)
 */
export function createDefaultVariantConfig(
  industry: string = "general",
  siteData?: any
): VariantConfig {
  const defaultSectionIndices: SectionIndices = {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  const defaultStyleControls: StyleControls = {
    styleFamily: "clean-modern",
    complexity: "medium",
    luxury: "none",
    futurism: "none",
    ruggedness: "none",
    colorIntensity: "balanced",
    typography: "neutral",
  };

  // Determine industry bias from industry keyword
  const k = industry.toLowerCase();
  let industryBias:
    | "trades"
    | "luxury-service"
    | "industrial"
    | "creative-premium" = "creative-premium";

  if (
    k.includes("plumb") ||
    k.includes("electric") ||
    k.includes("hvac") ||
    k.includes("roof")
  ) {
    industryBias = "trades";
  } else if (
    k.includes("detail") ||
    k.includes("spa") ||
    k.includes("concierge")
  ) {
    industryBias = "luxury-service";
  } else if (
    k.includes("construct") ||
    k.includes("manufactur") ||
    k.includes("industrial")
  ) {
    industryBias = "industrial";
  }

  return {
    industry,
    industryBias,
    controls: defaultStyleControls,
    tokens: generateDesignTokens(defaultStyleControls),
    sectionIndices: defaultSectionIndices,
    microVariations: getDefaultMicroVariations(),
    seed: Date.now(),
  };
}
