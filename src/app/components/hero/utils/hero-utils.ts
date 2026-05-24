/**
 * Utility functions for Hero components
 */

import { resolveScrapedImageUrl } from "../../../utils/scraped-image-url";

const DECORATIVE_HERO_RE =
  /\.svg(\?|$)|arrow[_-]?button|\/icons\/|galleryloader|placeholder|favicon|site-icon|\/runtime-img\//i;

/**
 * Returns hero image URL when scraped data has a real photo; no Unsplash fallback.
 */
export function getHeroImageSrc(heroImageUrl?: string): string | undefined {
  const resolved = resolveScrapedImageUrl(heroImageUrl, "atf");
  if (!resolved) return undefined;
  if (DECORATIVE_HERO_RE.test(resolved)) return undefined;
  return resolved;
}

/** Short intro for hero overlay — full body lives in generic sections when present. */
export function truncateHeroBody(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized || normalized.length <= maxChars) return normalized;

  const slice = normalized.slice(0, maxChars);
  const lastSpace = slice.lastIndexOf(" ");
  const cut =
    lastSpace > maxChars * 0.55 ? slice.slice(0, lastSpace) : slice;
  return `${cut.trim()}…`;
}

export function heroIntroForDisplay(
  full: string,
  options: { hasGenericBelow?: boolean; mode?: "headline" | "body" } = {}
): string {
  const trimmed = full.replace(/\s+/g, " ").trim();
  if (!trimmed) return trimmed;

  const mode = options.mode ?? "body";
  const maxChars =
    mode === "headline"
      ? options.hasGenericBelow
        ? 96
        : 140
      : options.hasGenericBelow
        ? 160
        : 280;

  if (options.hasGenericBelow && mode === "body") {
    const firstSentence = trimmed.match(/^[^.!?\n]+[.!?]/)?.[0]?.trim();
    if (firstSentence && firstSentence.length >= 24 && firstSentence.length <= maxChars) {
      return firstSentence;
    }
  }

  return truncateHeroBody(trimmed, maxChars);
}

/**
 * Calculates typography size with multiplier
 */
export function calculateTypographySize(baseSize: string, multiplier: number): string {
  const match = baseSize.match(/(\d+(?:\.\d+)?)/);
  if (!match) return baseSize;

  const unit = baseSize.replace(match[1], "");
  const calculated = parseFloat(match[1]) * multiplier;

  return `calc(${baseSize} * ${multiplier})`;
}
