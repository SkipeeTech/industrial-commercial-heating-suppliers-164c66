/**
 * Shared typography for content-section headings (h2) and subordinate card titles (h3).
 * Presentation-only — no CMS/schema/API changes.
 *
 * Intentionally not applied to: primary hero headlines (HeroHeadline / HeroVariant2),
 * nav logo text, footer business-name branding, or about “stat” accent numbers.
 */

/** Primary section title — use for h2 (and detail page h1 when it mirrors a section title). */
export const SECTION_MAIN_TITLE_CLASS =
  "typo-role-h1 font-[family-name:var(--font-family)] font-bold leading-[1.1] tracking-tight text-[var(--text)] lg:max-w-4xl";

/** Card / list item titles (service names, team names, etc.) — same breakpoint curve, smaller than section title. */
export const SECTION_CARD_TITLE_CLASS =
  "font-[family-name:var(--font-family)] text-[1.125rem] font-semibold leading-[1.15] tracking-tight text-[var(--text)] md:text-[1.5rem] lg:text-[2rem]";
