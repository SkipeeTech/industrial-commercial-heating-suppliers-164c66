/**
 * Vite/static-site responsive `<img>` (not `next/image`). Optional `…-w{width}.webp`
 * variants when `src` matches our pipeline; widths must match upload API
 * (`RESPONSIVE_VARIANT_WIDTHS` in `app/api/upload/image/route.ts`).
 * Default: no opacity hide — eager images must paint for LCP; lazy + hide hurts scroll UX.
 */
import React, { useEffect, useMemo, useState } from "react";

import { legacySupabaseRasterFallbackUrls } from "../../utils/resolveImageUrl";
import { RESPONSIVE_WEBP_VARIANT_WIDTHS } from "./responsiveWebpWidths";

type LoadingValue = "eager" | "lazy";

const DEFAULT_WIDTHS = [...RESPONSIVE_WEBP_VARIANT_WIDTHS];

/** Master `.webp` only: synthetic `…-w{width}.webp` srcSet; skip if already `*-wNNN.webp`. */
function shouldBuildWebpResponsiveSrcSet(src: string): boolean {
  const pathOnly = src.split(/[?#]/, 1)[0] ?? "";
  if (!/\.webp$/i.test(pathOnly)) return false;
  if (/-w\d+\.webp$/i.test(pathOnly)) return false;
  return true;
}

function insertWidthSuffix(src: string, width: number): string | null {
  if (!src) return null;
  const match = src.match(/^(.*)\.webp(\?.*)?$/i);
  if (!match) return null;
  const base = match[1];
  const query = match[2] || "";
  return `${base}-w${width}.webp${query}`;
}

interface ResponsiveCmsImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes"> {
  src: string;
  alt: string;
  variantWidths?: number[];
  sizes?: string;
  disableFadeIn?: boolean;
  /** LCP hint — valid on `<img>`; omitted from some React DOM type versions. */
  fetchPriority?: "high" | "low" | "auto";
}

export function ResponsiveCmsImage({
  src,
  alt,
  variantWidths = DEFAULT_WIDTHS,
  sizes,
  disableFadeIn = false,
  loading = "lazy",
  decoding = "async",
  style: consumerStyle,
  onLoad: consumerOnLoad,
  onError: consumerOnError,
  ...imgProps
}: ResponsiveCmsImageProps) {
  const sortedWidths = useMemo(
    () =>
      [...new Set(variantWidths)]
        .filter((width) => Number.isFinite(width) && width > 0)
        .sort((a, b) => a - b),
    [variantWidths]
  );

  const variantSrcSet = useMemo(() => {
    if (!shouldBuildWebpResponsiveSrcSet(src)) return undefined;
    const entries = sortedWidths
      .map((width) => {
        const variantSrc = insertWidthSuffix(src, width);
        if (!variantSrc) return null;
        return `${variantSrc} ${width}w`;
      })
      .filter((entry): entry is string => Boolean(entry));

    return entries.length > 0 ? entries.join(", ") : undefined;
  }, [sortedWidths, src]);

  const defaultVariantSrc = useMemo(() => {
    if (!sortedWidths.length) return src;
    if (!shouldBuildWebpResponsiveSrcSet(src)) return src;
    const smallest = sortedWidths[0];
    return insertWidthSuffix(src, smallest) || src;
  }, [sortedWidths, src]);

  const rasterFallbacks = useMemo(() => legacySupabaseRasterFallbackUrls(src), [src]);

  const [resolvedSrc, setResolvedSrc] = useState(defaultVariantSrc);
  const [disableVariants, setDisableVariants] = useState(false);
  const [rasterFallbackIndex, setRasterFallbackIndex] = useState(-1);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reset loading state when source changes so we can fade in the next image smoothly.
    setResolvedSrc(defaultVariantSrc);
    setDisableVariants(false);
    setRasterFallbackIndex(-1);
    setIsLoaded(false);
  }, [defaultVariantSrc]);

  /** Opacity fade-in disabled: starting at opacity 0 delays LCP after the image resource is ready. */
  const opacityFadeWhileLoading = false;

  return (
    <img
      {...imgProps}
      src={resolvedSrc}
      alt={alt}
      srcSet={!disableVariants ? variantSrcSet : undefined}
      sizes={!disableVariants ? sizes : undefined}
      loading={loading as LoadingValue}
      decoding={decoding}
      style={{
        ...consumerStyle,
        opacity: opacityFadeWhileLoading ? (isLoaded ? 1 : 0) : 1,
        transition:
          process.env.NODE_ENV === "production" && opacityFadeWhileLoading
            ? "opacity 280ms ease-out"
            : consumerStyle?.transition,
      }}
      onLoad={(event) => {
        setIsLoaded(true);
        consumerOnLoad?.(event);
      }}
      onError={(event) => {
        if (!disableVariants && resolvedSrc !== src) {
          setDisableVariants(true);
          setResolvedSrc(src);
          return;
        }

        const nextFallbackIndex = rasterFallbackIndex + 1;
        if (nextFallbackIndex < rasterFallbacks.length) {
          setDisableVariants(true);
          setRasterFallbackIndex(nextFallbackIndex);
          setResolvedSrc(rasterFallbacks[nextFallbackIndex]!);
          return;
        }

        setIsLoaded(true);
        consumerOnError?.(event);
      }}
    />
  );
}
