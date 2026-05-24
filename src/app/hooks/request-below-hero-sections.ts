export const REQUEST_BELOW_HERO_SECTIONS_EVENT =
  "skipee-request-below-hero-sections";

/** Ask deferred below-hero sections to mount (e.g. before scrolling to #services). */
export function requestBelowHeroSections(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(REQUEST_BELOW_HERO_SECTIONS_EVENT));
  }
}
