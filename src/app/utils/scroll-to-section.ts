/**
 * Single source of truth for in-page scroll with fixed-nav offset (matches nav CTA / handleCtaAction).
 */

import { requestBelowHeroSections } from "../hooks/request-below-hero-sections";

export const SECTION_SCROLL_OFFSET_PX = 100;

function scrollToElement(el: HTMLElement, id: string): void {
  const top =
    el.getBoundingClientRect().top + window.scrollY - SECTION_SCROLL_OFFSET_PX;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  if (window.history?.pushState) {
    window.history.pushState(null, "", `#${id}`);
  }
}

/**
 * Scroll to an element by id (with or without leading `#`). Updates location hash when successful.
 * If the section is not mounted yet (deferred below-hero), requests mount and retries briefly.
 */
export function scrollToSectionById(sectionId: string): void {
  const id =
    typeof sectionId === "string" && sectionId.startsWith("#")
      ? sectionId.slice(1)
      : sectionId;
  if (!id) return;

  const el = document.getElementById(id);
  if (el) {
    scrollToElement(el, id);
    return;
  }

  requestBelowHeroSections();

  const tryAgain = (attempt: number) => {
    const target = document.getElementById(id);
    if (target) {
      scrollToElement(target, id);
      return;
    }
    if (attempt < 24) {
      window.setTimeout(() => tryAgain(attempt + 1), 100);
    }
  };
  window.setTimeout(() => tryAgain(0), 0);
}
