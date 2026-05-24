/**
 * Type definitions for Projects component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface Project {
  id?: string;
  title: string;
  description?: string;
  imageUrl?: string;
  category?: string;
  location?: string;
  completedDate?: string;
  link?: string;
}

export interface ProjectsData {
  projects: Project[];
  projectsSectionTitle?: string;
  projectsSectionSubtitle?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export interface ProjectsProps {
  siteData: any;
}

export interface ProjectsVariantProps {
  siteData: any;
}
