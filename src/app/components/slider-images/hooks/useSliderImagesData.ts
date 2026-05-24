/**
 * Hook to extract and normalize slider images data from siteData
 */

import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { resolveScrapedImageUrl } from "../../../utils/scraped-image-url";
import type { SliderImagesData } from "../types";

/** Coerce a value to string; handles object with .url (e.g. upload response). */
function toSliderString(value: unknown): string {
  if (typeof value === "string") return value;
  if (value != null && typeof value === "object" && "url" in value && typeof (value as { url: unknown }).url === "string") {
    return (value as { url: string }).url;
  }
  return "";
}

export function useSliderImagesData(siteData: any): SliderImagesData {
  const sliderImages = (siteData.sliderImages || [])
    .map((item: any, index: number) => {
      const mediaEmbedUrl = toSliderString(item.mediaEmbedUrl).trim();
      const mediaWatchUrl = toSliderString(item.mediaWatchUrl).trim();
      const rawUrl = toSliderString(item.imageUrl ?? item.image_url);
      const imageUrl =
        resolveScrapedImageUrl(rawUrl, "sliderAtf") ||
        resolveImageUrl(rawUrl, "sliderAtf") ||
        rawUrl.trim() ||
        undefined;
      if (!mediaEmbedUrl && !mediaWatchUrl && !imageUrl) return null;
      return {
        id: item.id || `slide-${index}`,
        imageUrl: imageUrl || undefined,
        mediaEmbedUrl: mediaEmbedUrl || undefined,
        mediaWatchUrl: mediaWatchUrl || undefined,
        caption: toSliderString(item.caption),
        link: toSliderString(item.link),
      };
    })
    .filter(Boolean);

  const typography = {
    h1: siteData.typographyH1 || { size: "56px", weight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" },
    h2: siteData.typographyH2 || { size: "48px", weight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" },
    h3: siteData.typographyH3 || { size: "32px", weight: 600, lineHeight: 1.3, letterSpacing: "0em" },
    h4: siteData.typographyH4 || { size: "24px", weight: 600, lineHeight: 1.4, letterSpacing: "0em" },
    body: siteData.typographyBody || { size: "16px", weight: 400, lineHeight: 1.6 },
    bodyLarge: siteData.typographyBodyLarge || { size: "18px", weight: 400, lineHeight: 1.6 },
    label: siteData.typographyLabel || { size: "13px", weight: 600, letterSpacing: "0.05em", transform: "uppercase" },
  };

  const spacing = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };

  return {
    sliderImages,
    sliderImagesSectionTitle: siteData.sliderImagesSectionTitle || "Gallery",
    sliderImagesSectionSubtitle: siteData.sliderImagesSectionSubtitle || "IMAGES",
    sliderImagesSectionDescription: siteData.sliderImagesSectionDescription || "",
    typography,
    spacing,
  };
}
