/**
 * Main SliderImages component - single variant
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { findPageByPath, normalizePagePath } from "@/app/utils/page-utils";
import { SliderImagesVariant0 } from "./variants/SliderImagesVariant0";
import { SliderImagesVariant1 } from "./variants/SliderImagesVariant1";
import type { SliderImagesProps } from "./types";

function isGalleryPath(siteData: SliderImagesProps["siteData"], pathname: string): boolean {
  const path = normalizePagePath(pathname);
  const page = findPageByPath(siteData?.pages, path);
  if (page?.id === "gallery" || page?.path === "/gallery") return true;
  return /gallery/i.test(path);
}

export function SliderImages({ siteData }: SliderImagesProps) {
  const location = useLocation();
  const useGrid =
    siteData.sliderImagesDisplayMode === "grid" || isGalleryPath(siteData, location.pathname);

  if (useGrid) {
    return <SliderImagesVariant1 siteData={siteData} />;
  }
  return <SliderImagesVariant0 siteData={siteData} />;
}

export default SliderImages;
