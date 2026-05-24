const UNSPLASH_HOST = "images.unsplash.com";

export type UnsplashOptimizeTier = "atf" | "below" | "sliderAtf";

/**
 * Normalizes Unsplash CDN query params for size/quality/format.
 * Skips tiny assets (favicons, micro-thumbs) so dimensions stay intentional.
 */
export function optimizeUnsplashUrl(
  url: string,
  tier: UnsplashOptimizeTier
): string {
  if (typeof url !== "string" || !url.trim()) return url;
  const trimmed = url.trim();
  if (!trimmed.includes(UNSPLASH_HOST)) return url;

  try {
    const u = new URL(
      trimmed.startsWith("http") ? trimmed : `https://${trimmed}`
    );
    if (u.hostname !== UNSPLASH_HOST) return url;

    const w = parseInt(u.searchParams.get("w") || "", 10);
    const h = parseInt(u.searchParams.get("h") || "", 10);
    if (
      (Number.isFinite(w) && w > 0 && w <= 64) ||
      (Number.isFinite(h) && h > 0 && h <= 64)
    ) {
      return trimmed;
    }

    const next = new URL(u.origin + u.pathname);
    if (tier === "sliderAtf") {
      next.searchParams.set("w", "1400");
      next.searchParams.set("q", "65");
      next.searchParams.set("fm", "webp");
      next.searchParams.set("fit", "crop");
      next.searchParams.set("auto", "compress");
    } else if (tier === "atf") {
      next.searchParams.set("w", "1200");
      next.searchParams.set("q", "75");
      next.searchParams.set("fm", "webp");
      next.searchParams.set("fit", "crop");
      next.searchParams.set("auto", "compress");
    } else {
      next.searchParams.set("w", "800");
      next.searchParams.set("q", "70");
      next.searchParams.set("fm", "webp");
      next.searchParams.set("fit", "crop");
      next.searchParams.set("auto", "compress");
    }

    return next.toString();
  } catch {
    return url;
  }
}
