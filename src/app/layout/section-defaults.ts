/**
 * Keep in sync with lib/layout/section-defaults.ts (template build is standalone).
 */
export const SECTION_DEFAULTS = {
  hero: { paddingY: 32, gap: 0, containerX: 160 },
  about: { paddingY: 40, gap: 64, containerX: 160 },
  services: { paddingY: 40, gap: 64, containerX: 160 },
  contact: { paddingY: 40, gap: 64, containerX: 160 },
  testimonials: { paddingY: 80, gap: 80, containerX: 160 },
  guidedFlow: { paddingY: 80, gap: 64, containerX: 160 },
  footer: { paddingY: 40, gap: 0, containerX: 160 },
  generic: { paddingY: 64, gap: 64, containerX: 160 },
  location: { paddingY: 64, gap: 160, containerX: 160 },
  team: { paddingY: 64, gap: 160, containerX: 160 },
  projects: { paddingY: 64, gap: 160, containerX: 160 },
  accreditations: { paddingY: 64, gap: 160, containerX: 160 },
  sliderImages: { paddingY: 64, gap: 160, containerX: 160 },
  sliderTestimonials: { paddingY: 64, gap: 160, containerX: 160 },
  nav: { paddingY: 0, gap: 0, containerX: 160 },
} as const;

export type SectionSpacingKey = keyof typeof SECTION_DEFAULTS;

export const GLOBAL_LAYOUT_DEFAULTS = {
  sectionPaddingYDesktopPx: 80,
  sectionGapYDesktopPx: 70,
  containerPaddingXDesktopPx: 100,
} as const;
