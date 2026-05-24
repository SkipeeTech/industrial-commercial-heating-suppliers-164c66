/** @deprecated Below-hero sections render immediately; kept for API compatibility. */
export function useIdlePhase2Render(): {
  ready: boolean;
  phase2Sentinel: null;
} {
  return { ready: true, phase2Sentinel: null };
}

export { requestBelowHeroSections } from "./request-below-hero-sections";
