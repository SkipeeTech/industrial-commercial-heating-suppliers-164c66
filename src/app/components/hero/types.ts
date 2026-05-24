/**
 * Type definitions for Hero component system
 */

export interface SpacingTokens {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  xxl: string;
}

export interface GridTokens {
  maxWidth: string;
}

export interface TypographyToken {
  size: string;
  weight: number;
  lineHeight?: number;
  letterSpacing?: string;
  transform?: string;
}

export interface TypographyTokens {
  h1: TypographyToken;
  h2: TypographyToken;
  h3: TypographyToken;
  h4: TypographyToken;
  body: TypographyToken;
  bodyLarge?: TypographyToken;
  label?: TypographyToken;
}

export interface HeroData {
  // Content
  headline: string;
  subhead: string;
  /** H1 tagline on subpages (shown between headline and body). */
  heroTagline?: string;
  /** When true, mobile hero body can stay short (full text lives in generic sections). */
  heroBodyHasGenericBelow?: boolean;
  subtitle: string;
  isSubpageHero?: boolean;
  heroContentAlign?: "left" | "center";
  cta1: string;
  cta2: string;
  pageCtaLink?: string;
  trustItems: string[];
  heroBullets: string[];
  services: Array<{
    name: string;
    description?: string;
    benefits?: string[];
    icon?: string;
    ctaText?: string;
  }>;

  // Images
  heroImageSrc?: string;
  heroSlideshowEnabled?: boolean;
  heroSlideshowImages?: string[];
  heroSlideshowIntervalMs?: number;
  heroVideoUrl?: string;
  heroVideoKind?: "embed" | "file";
  heroVideoPosterSrc?: string;

  // Icons
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };

  spacing: SpacingTokens;
  gridMaxWidth: string;

  // Variant Controls
  sectionIndices: {
    nav: number;
    hero: number;
    about: number;
    services: number;
    contact: number;
    footer: number;
  };
  microVariations: {
    textAlign: string;
    ctaOrder: string;
    accentPosition: string;
    mediaPosition: string;
    emphasis: string;
    imageLayout: string;
  };
}

export interface HeroProps {
  siteData: any;
  Button: any;
}

export interface HeroVariantProps {
  siteData: any;
  Button: any;
}
