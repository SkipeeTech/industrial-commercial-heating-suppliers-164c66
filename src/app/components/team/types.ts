/**
 * Type definitions for Team component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}

export interface TeamData {
  // Team members array
  teamMembers: TeamMember[];

  // Section content
  teamPageTitle: string;
  teamPageSubtitle?: string;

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

export interface TeamProps {
  siteData: any;
}

export interface TeamVariantProps {
  siteData: any;
}

