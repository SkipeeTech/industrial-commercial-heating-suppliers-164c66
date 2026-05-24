/**
 * Type definitions for Accreditations component
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface AccreditationItem {
  id?: string;
  logoUrl: string;
  name?: string;
  link?: string;
}

export interface AccreditationsData {
  accreditations: AccreditationItem[];
  accreditationsSectionTitle: string;
  accreditationsSectionSubtitle: string;
  accreditationsAnimationEnabled: boolean;
  accreditationsAnimationSpeed?: "slow" | "mid" | "fast";
  accreditationsMarqueeDuration: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export interface AccreditationsProps {
  siteData: any;
}

export interface AccreditationsVariantProps {
  siteData: any;
}
