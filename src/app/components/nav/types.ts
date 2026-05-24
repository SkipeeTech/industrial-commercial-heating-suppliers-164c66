/**
 * Type definitions for Nav component system
 */

export interface NavProps {
  siteData: any;
  Button: any;
}

export interface NavVariantProps {
  siteData: any;
  Button: any;
}

export interface TypographyTokens {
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
  body: {
    size: string;
    weight: number;
    lineHeight: number;
  };
  label: {
    size: string;
    weight: number;
    letterSpacing: string;
    transform: string;
  };
}

export interface SpacingTokens {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

/** Nav CTA config (same shape as hero CTA: type + target + label). */
export interface NavCtaConfig {
  label: string;
  type?: string;
  target?: string;
}

export interface NavData {
  // Business info
  businessName: string;
  logoUrl: string;
  subtitle: string;
  phoneNumber: string;
  phoneNumbers: string[];
  cta1: string;
  /** When set, CTA uses type/target (scroll, booking, tel, external, email); else fallback to cta1 label only. */
  navCta?: NavCtaConfig | null;

  // Page mode
  pageMode: "single" | "multi";
  /** Router path for the home page (multipage: from `pages`; single-page: "/"). */
  homePath: string;

  // Icons
  iconNames: {
    badge: any;
  };

  // Typography
  typography: TypographyTokens;

  // Spacing
  spacing: SpacingTokens;
}

export interface NavLinkItem {
  label: string;
  to: string;
}
