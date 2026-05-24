/**
 * Type definitions for About component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface ValueItem {
  title: string;
  desc: string;
  number?: string;
  icon?: any;
}

export interface ProcessStep {
  title: string;
  desc: string;
  number?: string;
}

export interface TimelineItem {
  year: string;
  title?: string;
  description?: string;
  event?: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon?: any;
}

export interface AboutData {
  // Content
  manifesto: string;
  aboutSectionTitle: string;
  aboutSectionSubtitle?: string;
  aboutSectionDescription?: string;
  aboutSectionCtaText?: string;
  aboutSectionCtaType?: string;
  aboutSectionCtaTarget?: string;
  /** True when trimmed `aboutSectionCtaText` is non-empty (inline CTA should render). */
  showAboutSectionCta: boolean;

  // Data arrays
  aboutStats: StatItem[];
  coreValues: ValueItem[];
  processSteps: ProcessStep[];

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
}

export interface AboutProps {
  siteData: any;
  isFirstContentSection?: boolean;
}

export interface AboutVariantProps {
  siteData: any;
  isFirstContentSection?: boolean;
}
