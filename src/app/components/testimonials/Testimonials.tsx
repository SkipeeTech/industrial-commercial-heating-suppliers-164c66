/**
 * Main Testimonials component - single variant for now
 */

import React from "react";
import { TestimonialsVariant0 } from "./variants/TestimonialsVariant0";
import type { TestimonialsProps } from "./types";

export function Testimonials({ siteData }: TestimonialsProps) {
  return <TestimonialsVariant0 siteData={siteData} />;
}

export default Testimonials;
