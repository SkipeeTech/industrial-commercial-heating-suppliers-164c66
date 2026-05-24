/**
 * Type definitions for Location component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface LocationInfo {
  address: string;
  city: string;
  phone: string;
  hours: string;
}

export interface LocationData {
  // Content
  locationSectionTitle: string;
  locationSectionDescription?: string;

  // Location Information
  locationInfo: LocationInfo;

  // Map Configuration
  mapEmbedUrl?: string;
  latitude?: number;
  longitude?: number;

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

export interface LocationProps {
  siteData: any;
}

export interface LocationVariantProps {
  siteData: any;
}
