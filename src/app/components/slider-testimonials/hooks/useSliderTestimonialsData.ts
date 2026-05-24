/**
 * Hook to extract slider testimonials data from siteData
 * Uses the same testimonials array as the Testimonials section; only title/subtitle are section-specific
 */

import type { SliderTestimonialsData } from "../types";
import { isJunkTestimonialQuote } from "../../../utils/junk-testimonial-quote";

export function useSliderTestimonialsData(siteData: any): SliderTestimonialsData {
  const testimonials = (siteData.testimonials || [])
    .filter((t: { quote?: string; content?: string }) =>
      !isJunkTestimonialQuote(t.quote || t.content)
    )
    .map((t: any, index: number) => ({
    id: t.id || `st-${index}`,
    quote: t.quote || t.content || "",
    author: t.author || t.name || "",
    rating: t.rating ?? 5,
    imageUrl: t.imageUrl || t.image_url || "",
  }));

  const typography = {
    h1: siteData.typographyH1 || { size: "56px", weight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" },
    h2: siteData.typographyH2 || { size: "48px", weight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" },
    h3: siteData.typographyH3 || { size: "32px", weight: 600, lineHeight: 1.3, letterSpacing: "0em" },
    h4: siteData.typographyH4 || { size: "24px", weight: 600, lineHeight: 1.4, letterSpacing: "0em" },
    body: siteData.typographyBody || { size: "16px", weight: 400, lineHeight: 1.6 },
    bodyLarge: siteData.typographyBodyLarge || { size: "18px", weight: 400, lineHeight: 1.6 },
    label: siteData.typographyLabel || { size: "13px", weight: 600, letterSpacing: "0.05em", transform: "uppercase" },
  };

  const spacing = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };

  return {
    testimonials,
    sliderTestimonialsSectionTitle: siteData.sliderTestimonialsSectionTitle || "What Our Clients Say",
    sliderTestimonialsSectionSubtitle: siteData.sliderTestimonialsSectionSubtitle || "TESTIMONIALS",
    typography,
    spacing,
  };
}
