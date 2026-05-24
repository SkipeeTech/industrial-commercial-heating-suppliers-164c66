/**
 * Type definitions for SliderTestimonials component
 * Uses same testimonial shape as Testimonials section (siteData.testimonials)
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface TestimonialItem {
  id?: string;
  quote: string;
  author?: string;
  rating?: number;
  imageUrl?: string;
}

export interface SliderTestimonialsData {
  testimonials: TestimonialItem[];
  sliderTestimonialsSectionTitle: string;
  sliderTestimonialsSectionSubtitle: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export interface SliderTestimonialsProps {
  siteData: any;
}

export interface SliderTestimonialsVariantProps {
  siteData: any;
}
