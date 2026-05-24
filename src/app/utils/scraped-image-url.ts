import { resolveImageUrl } from "./resolveImageUrl";
import type { UnsplashOptimizeTier } from "./optimizeUnsplashUrl";

const DECORATIVE_RE =
  /\.svg(\?|$)|arrow[_-]?button|\/icons\/|galleryloader|placeholder|favicon|site-icon|\/runtime-img\//i;

function decodeHtmlEntitiesInUrl(url: string): string {
  return url
    .replace(/&amp;/gi, "&")
    .replace(/&#0*38;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

/** Resolve a scraped CMS image URL, or undefined when missing / decorative / Unsplash. */
export function resolveScrapedImageUrl(
  url: string | undefined,
  tier: UnsplashOptimizeTier = "below"
): string | undefined {
  if (!url?.trim()) return undefined;
  const u = decodeHtmlEntitiesInUrl(url.trim()).replace(/\\\//g, "/");
  if (/images\.unsplash\.com/i.test(u)) return undefined;
  if (DECORATIVE_RE.test(u)) return undefined;
  return resolveImageUrl(u, tier);
}
