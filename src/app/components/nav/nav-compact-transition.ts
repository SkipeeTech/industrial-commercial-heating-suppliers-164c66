import { useEffect, useState, type CSSProperties } from "react";
import {
  NAV_ELEMENT_SCALE,
  NAV_LOGO_BASE_HEIGHT_PX,
  NAV_LOGO_BASE_WIDTH_PX,
  NAV_LOGO_COMPACT_SCALE,
  navScaledPx,
} from "./constants";
import { useNavScrolled } from "./hooks/useNavScrolled";
import {
  NAV_COMPACT_DURATION_MS,
  NAV_COMPACT_EASING,
} from "./nav-compact-constants";

export { NAV_COMPACT_DURATION_MS, NAV_COMPACT_EASING } from "./nav-compact-constants";

const dur = `${NAV_COMPACT_DURATION_MS}ms`;
const ease = NAV_COMPACT_EASING;

function navScaleForScroll(scrolled: boolean): number {
  return scrolled
    ? NAV_ELEMENT_SCALE * NAV_LOGO_COMPACT_SCALE
    : NAV_ELEMENT_SCALE;
}

const layoutTransition = (transitionsReady: boolean) =>
  transitionsReady ? `--nav-scale ${dur} ${ease}` : "none";

/**
 * Single driver for compact scroll: --nav-scale (+ derived logo vars).
 * Vertical padding lives only on the inner row via calc(*var(--nav-scale)) — no duplicate header padding.
 */
export function getNavHeaderCompactStyle(
  scrolled: boolean,
  transitionsReady: boolean
): CSSProperties {
  return {
    ["--nav-scale" as string]: navScaleForScroll(scrolled),
    ["--nav-logo-w" as string]: `calc(${NAV_LOGO_BASE_WIDTH_PX}px * var(--nav-scale))`,
    ["--nav-logo-h" as string]: `calc(${NAV_LOGO_BASE_HEIGHT_PX}px * var(--nav-scale))`,
    transition: layoutTransition(transitionsReady),
    overflowX: "clip",
  };
}

/** Logo size follows `--nav-scale` on the header — no separate width/height transition (that desyncs). */
export function getNavLogoWrapperStyle(
  _transitionsReady: boolean,
  transformOrigin = "center"
): CSSProperties {
  return { transformOrigin };
}

/** Delay transitions until after first paint to avoid mount flash. */
export function useNavCompactTransition() {
  const isScrolled = useNavScrolled();
  const [transitionsReady, setTransitionsReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setTransitionsReady(true), 350);
    return () => window.clearTimeout(id);
  }, []);

  const compactMul = isScrolled ? NAV_LOGO_COMPACT_SCALE : 1;
  const navRuntimeScaledPx = (basePx: number) =>
    navScaledPx(basePx * compactMul);

  return {
    isScrolled,
    transitionsReady,
    navRuntimeScaledPx,
    headerCompactStyle: getNavHeaderCompactStyle(isScrolled, transitionsReady),
    logoWrapperStyle: (transformOrigin?: string) =>
      getNavLogoWrapperStyle(transitionsReady, transformOrigin),
  };
}
