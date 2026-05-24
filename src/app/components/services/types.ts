/**
 * Type definitions for Services component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface Service {
  name: string;
  description: string;
  benefits?: string[];
  icon?: string;
  ctaText?: string;
  ctaType?: string;
  ctaTarget?: string;
  imageUrl?: string;
  fullDescription?: string;
  detailImages?: string[];
}

export interface ServicesData {
  // Services array
  services: Service[];

  // Section content
  servicesSectionTitle: string;
  servicesSectionSubtitle?: string;
  servicesSectionDescription?: string;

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

export interface ServicesProps {
  siteData: any;
}

export interface ServicesVariantProps {
  siteData: any;
}
