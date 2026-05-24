/**
 * Width descriptors for synthetic `…-w{width}.webp` srcSet entries.
 * Must match `RESPONSIVE_VARIANT_WIDTHS` in `app/api/upload/image/route.ts`
 * so every candidate URL exists after the upload worker completes.
 */
export const RESPONSIVE_WEBP_VARIANT_WIDTHS = [
  320, 480, 640, 960, 1280,
] as const;
