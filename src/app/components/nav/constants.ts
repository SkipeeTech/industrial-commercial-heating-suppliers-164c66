/**
 * Global scale for nav bar chrome (links, logo box, icons, touch targets).
 * Keeps all three nav variants visually consistent.
 */
export const NAV_ELEMENT_SCALE = 1.3;

export function navScaledPx(basePx: number): number {
  return Math.round(basePx * NAV_ELEMENT_SCALE);
}

/** Props for `NavLogo` in the site header */
export const NAV_LOGO_DIMS = {
  size: navScaledPx(47),
  containerHeight: navScaledPx(68),
  imageWidth: navScaledPx(260),
} as const;

/**
 * When the nav is compact (scrolled), logo box scales to match the slimmer bar.
 * Same ratio as NavVariant1 header height: md:h 100px → 84px.
 */
export const NAV_LOGO_COMPACT_SCALE = 0.84;

/** Design-time logo box (before NAV_ELEMENT_SCALE); pairs with `--nav-scale` on the header. */
export const NAV_LOGO_BASE_WIDTH_PX = 220;
export const NAV_LOGO_BASE_HEIGHT_PX = 60;

/** Scales with --nav-scale so all nav chrome shrinks at the same rate on scroll. */
export const NAV_LINK_TEXT_CLASS =
  "text-[calc(0.875rem*var(--nav-scale)/1.3)]";

export const NAV_CTA_TEXT_CLASS =
  "text-[calc(0.8125rem*var(--nav-scale)/1.3)] sm:text-[calc(0.875rem*var(--nav-scale)/1.3)]";
