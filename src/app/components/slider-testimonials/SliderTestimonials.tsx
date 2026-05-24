/**
 * Main SliderTestimonials component - single variant (uses siteData.testimonials)
 */

import React from "react";
import { SliderTestimonialsVariant0 } from "./variants/SliderTestimonialsVariant0";
import type { SliderTestimonialsProps } from "./types";

export function SliderTestimonials({ siteData }: SliderTestimonialsProps) {
  return <SliderTestimonialsVariant0 siteData={siteData} />;
}

export default SliderTestimonials;
