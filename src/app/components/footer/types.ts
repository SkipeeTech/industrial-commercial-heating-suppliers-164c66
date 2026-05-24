/**
 * Type definitions for Footer component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface FooterLink {
  label: string;
  href?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: string;
  url?: string;
  icon?: any;
}

export interface ContactInfo {
  phoneNumber?: string;
  email?: string;
  businessAddress?: string;
  whatsappNumber?: string;
}

export interface FooterData {
  // Business Identity
  businessName: string;
  logoUrl?: string;
  tagline?: string;

  // Contact Information
  phoneNumber?: string;
  email?: string;
  businessAddress?: string;
  whatsappNumber?: string;

  // Links & Navigation
  footerLinks?: {
    services?: FooterLink[];
    company?: FooterLink[];
    areas?: FooterLink[];
    contact?: FooterLink[];
    legal?: FooterLink[];
  };
  services: Array<{
    name: string;
    description?: string;
  }>;

  // Social Media
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };

  // Trust & Certifications
  trustItems: string[];

  // Copyright
  copyrightText?: string;
  legalLinks?: FooterLink[];

  // CTA
  ctaText?: string;
  manifesto?: string;
  footerCta?: { label?: string; type?: string; target?: string; headline?: string; subtext?: string };
  /** Footer CTA bar headline (variant 0); from footerCta.headline */
  footerCtaHeadline?: string;
  /** Footer CTA bar subtext (variant 0); from footerCta.subtext */
  footerCtaSubtext?: string;

  // Icons
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };

  // Design Tokens
  typography: TypographyTokens;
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

  // Style Adaptations
  styleFamily: string;

  // Page Mode
  pageMode: 'single' | 'multi';
}

export interface FooterProps {
  siteData: any;
}

export interface FooterVariantProps {
  siteData: any;
}
