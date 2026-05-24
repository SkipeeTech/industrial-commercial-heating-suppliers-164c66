export type ScrollRevealVariant = "from-left" | "from-right" | "from-bottom";

const SKIP_SECTIONS = new Set(["nav", "hero", "sliderImages", "sliderTestimonials"]);

export function shouldScrollRevealSection(sectionId: string): boolean {
  return !SKIP_SECTIONS.has(sectionId);
}

export function scrollRevealVariantForIndex(index: number): ScrollRevealVariant {
  return index % 2 === 0 ? "from-right" : "from-bottom";
}

/** Match zigzag generic variants to Duda left/right entrance direction. */
export function scrollRevealVariantForGenericSection(
  variant: number,
  index: number
): ScrollRevealVariant {
  if (variant === 1) return "from-left";
  if (variant === 2) return "from-right";
  return index % 2 === 0 ? "from-bottom" : "from-right";
}

/** Skip scroll-reveal wrappers/observers on touch and narrow viewports. */
export function prefersStaticScrollReveal(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Only on when import detected WOW/AOS/Duda slide-in animations on the source site. */
export function isScrollRevealEnabled(siteData: unknown): boolean {
  if (!siteData || typeof siteData !== "object") return false;
  return (siteData as { scrollRevealEnabled?: boolean }).scrollRevealEnabled === true;
}
