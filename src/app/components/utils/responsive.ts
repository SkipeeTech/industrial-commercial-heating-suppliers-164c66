import { useIsMobile } from "../ui/use-mobile";

const TABLET_BREAKPOINT = 1024;

/**
 * Get responsive spacing value based on screen size
 * @param base - Desktop spacing value
 * @param mobile - Mobile spacing (defaults to 60% of base)
 * @param tablet - Tablet spacing (defaults to 80% of base)
 */
export function useResponsiveSpacing(
  base: string,
  mobile?: string,
  tablet?: string
): string {
  const isMobile = useIsMobile();

  if (typeof window === "undefined") return base;

  if (isMobile) {
    return mobile || `calc(${base} * 0.6)`;
  }

  const isTablet = window.innerWidth < TABLET_BREAKPOINT;
  if (isTablet) {
    return tablet || `calc(${base} * 0.8)`;
  }

  return base;
}

/**
 * Get responsive font size based on screen size
 * @param base - Desktop font size
 * @param mobile - Mobile font size (defaults to 75% of base)
 * @param tablet - Tablet font size (defaults to 87.5% of base)
 */
export function useResponsiveFontSize(
  base: string,
  mobile?: string,
  tablet?: string
): string {
  const isMobile = useIsMobile();

  if (typeof window === "undefined") return base;

  if (isMobile) {
    return mobile || `calc(${base} * 0.75)`;
  }

  const isTablet = window.innerWidth < TABLET_BREAKPOINT;
  if (isTablet) {
    return tablet || `calc(${base} * 0.875)`;
  }

  return base;
}

/**
 * Get responsive grid columns based on screen size
 * @param mobile - Grid columns for mobile (typically '1fr')
 * @param tablet - Grid columns for tablet
 * @param desktop - Grid columns for desktop
 */
export function useResponsiveGridColumns(
  mobile: string,
  tablet: string,
  desktop: string
): string {
  const isMobile = useIsMobile();

  if (typeof window === "undefined") return desktop;

  if (isMobile) {
    return mobile;
  }

  const isTablet = window.innerWidth < TABLET_BREAKPOINT;
  if (isTablet) {
    return tablet;
  }

  return desktop;
}

/**
 * Check if current screen is tablet size
 */
export function useIsTablet(): boolean {
  if (typeof window === "undefined") return false;
  const isMobile = useIsMobile();
  return !isMobile && window.innerWidth < TABLET_BREAKPOINT;
}

/**
 * Get responsive value based on screen size
 * @param mobile - Value for mobile
 * @param tablet - Value for tablet
 * @param desktop - Value for desktop
 */
export function useResponsiveValue<T>(mobile: T, tablet: T, desktop: T): T {
  const isMobile = useIsMobile();

  if (typeof window === "undefined") return desktop;

  if (isMobile) {
    return mobile;
  }

  const isTablet = window.innerWidth < TABLET_BREAKPOINT;
  if (isTablet) {
    return tablet;
  }

  return desktop;
}
