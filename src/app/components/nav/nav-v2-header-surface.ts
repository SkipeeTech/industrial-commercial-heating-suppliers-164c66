import type { CSSProperties } from "react";
import {
  NAV_COMPACT_DURATION_MS,
  NAV_COMPACT_EASING,
} from "./nav-compact-constants";

const dur = `${NAV_COMPACT_DURATION_MS}ms`;
const ease = NAV_COMPACT_EASING;

const opacityTransition = (transitionsReady: boolean): string | undefined =>
  transitionsReady ? `opacity ${dur} ${ease}` : undefined;

/** Shell: surfaces are layers; shell stays transparent. */
export function getNavV2HeaderShellClassName(
  isScrolled: boolean,
  transitionsReady: boolean,
): string {
  return [
    "fixed top-0 left-0 right-0 z-50 w-full isolate overflow-hidden border-b-2",
    "[overflow-anchor:none]",
    "motion-reduce:transition-none",
    isScrolled
      ? "border-[var(--accent)] shadow-md"
      : "border-[var(--accent)]/40 shadow-none",
    transitionsReady
      ? "transition-[box-shadow,border-color] duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
      : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function getNavV2OpaqueLayerStyle(
  isScrolled: boolean,
  transitionsReady: boolean,
): CSSProperties {
  return {
    opacity: isScrolled ? 1 : 0,
    transition: opacityTransition(transitionsReady),
    pointerEvents: "none",
  };
}

/** More translucent glass at top; opacity crossfade only (no backdrop-filter transition). */
export function getNavV2FrostedLayerStyle(
  isScrolled: boolean,
  transitionsReady: boolean,
): CSSProperties {
  return {
    backgroundColor: "color-mix(in srgb, var(--bg) 34%, transparent)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    opacity: isScrolled ? 0 : 1,
    transition: opacityTransition(transitionsReady),
    pointerEvents: "none",
    willChange: transitionsReady ? "opacity" : undefined,
  };
}
