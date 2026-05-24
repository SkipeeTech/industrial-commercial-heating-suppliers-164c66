/**
 * Main Hero component router
 * Routes to appropriate variant based on sectionIndices.hero
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { findPageByPath, isHomePath, normalizePagePath } from "@/app/utils/page-utils";
import { HeroVariant0 } from "./variants/HeroVariant0";
import { HeroVariant1 } from "./variants/HeroVariant1";
import { HeroVariant2 } from "./variants/HeroVariant2";
import type { HeroProps } from "./types";

export function Hero({ siteData, Button }: HeroProps) {
  const location = useLocation();
  const path = normalizePagePath(location.pathname);
  const currentPage = findPageByPath(siteData?.pages, location.pathname);
  const usePageHeroLayout = Boolean(
    currentPage &&
      !isHomePath(path) &&
      (currentPage.heroImageUrl ||
        currentPage.heroSubtitle ||
        currentPage.heroDescription ||
        (currentPage as { heroVideoUrl?: string }).heroVideoUrl)
  );
  const heroSlideshowImages = Array.isArray(siteData?.heroSlideshowImages)
    ? siteData.heroSlideshowImages.filter(
        (u: unknown) => typeof u === "string" && u.trim().length > 0
      )
    : [];
  const heroSlideshowOnHome =
    isHomePath(path) &&
    heroSlideshowImages.length >= 2 &&
    siteData?.heroSlideshowEnabled !== false;
  const heroVideoOnHome =
    isHomePath(path) &&
    typeof siteData?.heroVideoUrl === "string" &&
    siteData.heroVideoUrl.trim().length > 0;

  if (usePageHeroLayout || heroSlideshowOnHome || heroVideoOnHome) {
    return <HeroVariant1 siteData={siteData} Button={Button} />;
  }

  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const index = sectionIndices.hero % 3;

  const variantProps = { siteData, Button };

  switch (index) {
    case 0:
      return <HeroVariant0 {...variantProps} />;
    case 1:
      return <HeroVariant1 {...variantProps} />;
    case 2:
      return <HeroVariant2 {...variantProps} />;
    default:
      console.error(`Hero: Invalid index ${index}. Falling back to variant 0.`);
      return <HeroVariant0 {...variantProps} />;
  }
}

export default Hero;

