/**
 * Local type definitions for variant-based-landing-page-template
 * These types are self-contained and don't depend on site-builder project files
 */

export type StyleFamily =
  | "clean-modern"
  | "modern-professional"
  | "luxury-editorial"
  | "futuristic-tech"
  | "rugged-industrial"
  | "organic-natural"
  | "premium-minimal"
  | "bold-commercial";

export type ComplexityLevel = "low" | "medium" | "high" | "editorial";
export type IntensityLevel = "none" | "subtle" | "high";
export type ColorIntensity = "muted" | "balanced" | "bold";
export type TypographyCharacter =
  | "neutral"
  | "elegant"
  | "technical"
  | "expressive";
export type IndustryBias =
  | "trades"
  | "luxury-service"
  | "industrial"
  | "creative-premium";

export interface StyleControls {
  styleFamily: StyleFamily;
  complexity: ComplexityLevel;
  luxury: IntensityLevel;
  futurism: IntensityLevel;
  ruggedness: IntensityLevel;
  colorIntensity: ColorIntensity;
  typography: TypographyCharacter;
}

export interface DesignTokens {
  grid: {
    maxWidth: string;
    columns: number;
    gutterX: string;
    gutterY: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
  };
  typography: {
    h1: {
      size: string;
      weight: number;
      lineHeight: number;
      letterSpacing: string;
    };
    h2: {
      size: string;
      weight: number;
      lineHeight: number;
      letterSpacing: string;
    };
    h3: {
      size: string;
      weight: number;
      lineHeight: number;
      letterSpacing: string;
    };
    h4: {
      size: string;
      weight: number;
      lineHeight: number;
      letterSpacing: string;
    };
    body: { size: string; weight: number; lineHeight: number };
    bodyLarge: { size: string; weight: number; lineHeight: number };
    label: {
      size: string;
      weight: number;
      letterSpacing: string;
      transform: string;
    };
  };
  colors: {
    bg: string;
    bgAlt: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    textMuted: string;
    accent: string;
    accent2: string;
    stroke: string;
    strokeSoft: string;
  };
  radius: {
    sm: string;
    md: string;
    lg: string;
  };
  shadow: {
    soft: string;
    glow: string;
  };
  fonts: {
    display: string;
    body: string;
    serif?: string;
  };
}

// Page configuration for multi-page mode
export interface PageConfig {
  id: string;      // e.g. "home", "about"
  path: string;    // e.g. "/", "/about"
  title: string;   // e.g. "Home", "About Us"
  sections: string[]; // ordered section IDs, e.g. ["nav","hero","footer"]
  heroImageUrl?: string;
  heroSubtitle?: string;
  heroDescription?: string;
}

export interface SectionIndices {
  nav: number; // 0-2
  hero: number; // 0-2
  about: number; // 0-2
  services: number; // 0-2
  contact: number; // 0-2
  guidedFlow?: number; // 0-?
  footer: number; // 0-2
  team?: number; // 0-2
  location?: number; // 0
}

export interface MicroVariations {
  textAlign: "left" | "center" | "right";
  ctaOrder: "primary-secondary" | "secondary-primary";
  accentPosition: "top" | "bottom" | "middle";
  mediaPosition: "left" | "right";
  emphasis: "text" | "visual" | "balanced";
  imageLayout: "single" | "split" | "collage" | "framed";
}

export interface IndustryData {
  businessName: string;
  subtitle: string;
  icon: any; // React component
  services: Array<{
    icon: any; // React component
    name: string;
    desc: string;
  }>;
  headline: string;
  subhead: string;
  manifesto: string;
  cta1: string;
  cta2: string;
  trustItems: string[];
  icons: {
    badge: any;
    primary: any[];
    service: any;
    trust: any;
  };
}

export interface VariantConfig {
  industry: string;
  industryBias: IndustryBias;
  controls: StyleControls;
  tokens: DesignTokens;
  sectionIndices: SectionIndices;
  microVariations: MicroVariations;
  seed: number;
}
