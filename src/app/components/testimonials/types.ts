/**
 * Type definitions for Testimonials component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface Testimonial {
  id?: string;
  quote: string;
  author?: string;
  rating?: number;
  imageUrl?: string;
}

export interface TestimonialsData {
  testimonials: Testimonial[];
  testimonialsSectionTitle?: string;
  testimonialsSectionSubtitle?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export interface TestimonialsProps {
  siteData: any;
}

export interface TestimonialsVariantProps {
  siteData: any;
}
