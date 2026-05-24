import { optimizeUnsplashUrl, type UnsplashOptimizeTier } from "./optimizeUnsplashUrl";

const RASTER_FALLBACK_EXTS = [".jpg", ".jpeg", ".png"] as const;

/**
 * When a CMS URL points at `.webp` but storage still has the original raster
 * (pre-migration uploads), try these alternates after a load error.
 */
export function legacySupabaseRasterFallbackUrls(url: string): string[] {
  if (typeof url !== "string" || !url.trim()) return [];
  const trimmed = url.trim();
  const pathOnly = trimmed.split("#", 1)[0] ?? "";
  if (!/\/storage\/v1\/object\/public\//i.test(trimmed)) return [];
  if (!/\.webp$/i.test(pathOnly)) return [];
  const suffix = trimmed.slice(pathOnly.length);
  const base = pathOnly.replace(/\.webp$/i, "");
  return RASTER_FALLBACK_EXTS.map((ext) => `${base}${ext}${suffix}`);
}

/**
 * Normalizes image URLs for the static template:
 * - Unsplash → sized WebP via CDN params (`fm=webp`)
 *
 * Supabase CMS URLs are returned as stored. Do not rewrite extensions here —
 * legacy uploads are still `.jpg`/`.png` in storage; rewriting to `.webp` 404s.
 */
export function resolveImageUrl(
  url: string,
  tier: UnsplashOptimizeTier = "below"
): string {
  if (typeof url !== "string" || !url.trim()) return url;
  const trimmed = url.trim();

  if (trimmed.includes("images.unsplash.com")) {
    return optimizeUnsplashUrl(trimmed, tier);
  }

  return trimmed;
}
