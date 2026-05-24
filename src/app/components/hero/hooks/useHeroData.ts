/**
 * Hook to extract and normalize hero data from siteData
 */

import { useLocation } from "react-router-dom";
import { getIndustryIcons } from "@/app/utils/industry-icons";
import { findPageByPath, isHomePath, normalizePagePath } from "@/app/utils/page-utils";
import { getHeroImageSrc } from "../utils/hero-utils";
import type { HeroData } from "../types";

function pageHasHeroContentBelow(
  page: { id?: string; sections?: string[] },
  siteData: {
    genericSections?: Array<{ pageId?: string; description?: string }>;
    contactSectionDescription?: string;
  }
): boolean {
  const pageSections = page.sections ?? [];
  const pageGenerics = (siteData.genericSections ?? []).filter(
    (s) =>
      s.pageId === page.id && (s.description?.trim().length ?? 0) >= 40
  );
  if (pageGenerics.length > 0) return true;
  if (pageSections.includes("generic")) return true;
  if (pageSections.includes("enquiryBlock")) return true;
  if (pageSections.includes("contact")) return true;
  return false;
}

export function useHeroData(siteData: any): HeroData {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  const microVariations = siteData.microVariations || {
    textAlign: "left",
    ctaOrder: "primary-secondary",
    accentPosition: "top",
    mediaPosition: "left",
    emphasis: "balanced",
    imageLayout: "single",
  };

  const spacing = {
    xs: "6px",
    sm: "12px",
    md: "18px",
    lg: "24px",
    xl: "36px",
    xxl: "60px",
  };

  const gridMaxWidth = "1440px";
  const iconNames = getIndustryIcons(siteData.businessName || "");
  const location = useLocation();
  const currentPage = findPageByPath(siteData?.pages, location.pathname);
  const path = normalizePagePath(location.pathname);
  const isSubpageHero = Boolean(
    currentPage &&
      !isHomePath(path) &&
      (currentPage.heroImageUrl ||
        currentPage.heroSubtitle ||
        currentPage.heroDescription ||
        (currentPage as { heroVideoUrl?: string }).heroVideoUrl)
  );

  const cta1 =
    siteData.heroCtas?.[0]?.label ?? siteData.cta1 ?? siteData.ctaText ?? "";
  const cta2 = siteData.heroCtas?.[1]?.label ?? siteData.cta2 ?? "";
  const heroBullets = Array.isArray(siteData.heroBullets)
    ? siteData.heroBullets.map((s: unknown) => String(s).trim()).filter(Boolean)
    : [];
  const trustItems =
    heroBullets.length > 0
      ? []
      : Array.isArray(siteData.trustItems)
        ? siteData.trustItems.map((s: unknown) => String(s).trim()).filter(Boolean)
        : [];
  const services = siteData.services || [];

  if (isSubpageHero && currentPage) {
    const hasContentBelow = pageHasHeroContentBelow(currentPage, siteData);
    const heroHeadline =
      (typeof currentPage.heroSubtitle === "string" &&
        currentPage.heroSubtitle.trim()) ||
      "";
    const heroBody =
      (typeof currentPage.heroDescription === "string" &&
        currentPage.heroDescription.trim()) ||
      "";
    const pageCta =
      (typeof (currentPage as { heroCtaText?: string }).heroCtaText === "string" &&
        (currentPage as { heroCtaText?: string }).heroCtaText?.trim()) ||
      cta1;
    const pageAlign =
      (currentPage as { heroContentAlign?: "left" | "center" }).heroContentAlign ??
      (siteData.navHeaderOverContent ? "left" : "center");

    const pageCtaLink =
      (typeof (currentPage as { heroCtaLink?: string }).heroCtaLink === "string" &&
        (currentPage as { heroCtaLink?: string }).heroCtaLink?.trim()) ||
      undefined;
    const pageVideoUrl =
      typeof (currentPage as { heroVideoUrl?: string }).heroVideoUrl === "string"
        ? (currentPage as { heroVideoUrl?: string }).heroVideoUrl?.trim()
        : "";
    const pageVideoKind =
      (currentPage as { heroVideoKind?: "embed" | "file" }).heroVideoKind === "file"
        ? "file"
        : pageVideoUrl
          ? "embed"
          : undefined;
    const pageVideoPoster = getHeroImageSrc(
      (currentPage as { heroVideoPosterUrl?: string }).heroVideoPosterUrl ||
        currentPage.heroImageUrl
    );

    return {
      headline: heroHeadline,
      subhead: heroBody,
      heroTagline: "",
      heroBodyHasGenericBelow: hasContentBelow,
      subtitle: siteData.location || siteData.subtitle || "",
      cta1: pageCta,
      cta2,
      pageCtaLink,
      trustItems: [],
      heroBullets: [],
      services,
      heroImageSrc: currentPage.heroImageUrl
        ? getHeroImageSrc(currentPage.heroImageUrl)
        : undefined,
      heroVideoUrl: pageVideoUrl || undefined,
      heroVideoKind: pageVideoKind,
      heroVideoPosterSrc: pageVideoPoster,
      iconNames,
      spacing,
      gridMaxWidth,
      sectionIndices,
      microVariations,
      isSubpageHero: true,
      heroContentAlign: pageAlign === "center" ? "center" : "left",
    };
  }

  const headline =
    siteData.headline ||
    siteData.tagline ||
    `${siteData.businessName || "Your Business"}\nProfessional Services`;

  const heroDescriptionText =
    typeof siteData.heroDescription === "string"
      ? siteData.heroDescription.trim()
      : "";
  const homeGenerics = (siteData.genericSections ?? []).filter(
    (s: { description?: string }) => (s.description?.trim().length ?? 0) >= 40
  );
  const subheadRaw =
    heroDescriptionText || siteData.tagline || "Quality service you can trust";
  const subhead =
    /slide title/i.test(subheadRaw) && /caption here/i.test(subheadRaw)
      ? heroDescriptionText && !/slide title/i.test(heroDescriptionText)
        ? heroDescriptionText
        : siteData.tagline || ""
      : subheadRaw;

  const subtitle = siteData.location || siteData.subtitle || "";
  const heroImageSrc = getHeroImageSrc(siteData.heroImageUrl);
  const heroSlideshowEnabled =
    siteData.heroSlideshowEnabled === true ||
    (Array.isArray(siteData.heroSlideshowImages) &&
      siteData.heroSlideshowImages.length >= 2);
  const heroSlideshowImages = Array.isArray(siteData.heroSlideshowImages)
    ? siteData.heroSlideshowImages
        .map((u: unknown) => getHeroImageSrc(String(u).trim()))
        .filter((u): u is string => Boolean(u))
    : [];
  const heroSlideshowIntervalMs =
    typeof siteData.heroSlideshowIntervalMs === "number" &&
    siteData.heroSlideshowIntervalMs >= 1000
      ? siteData.heroSlideshowIntervalMs
      : 2000;
  const heroVideoUrl =
    typeof siteData.heroVideoUrl === "string" ? siteData.heroVideoUrl.trim() : "";
  const heroVideoKind =
    siteData.heroVideoKind === "file" ? "file" : heroVideoUrl ? "embed" : undefined;
  const heroVideoPosterSrc = getHeroImageSrc(
    siteData.heroVideoPosterUrl || siteData.heroImageUrl
  );

  return {
    headline,
    subhead,
    heroTagline: "",
    heroBodyHasGenericBelow: homeGenerics.length > 0,
    subtitle,
    cta1,
    cta2,
    trustItems,
    heroBullets,
    services,
    heroImageSrc,
    heroSlideshowEnabled,
    heroSlideshowImages,
    heroSlideshowIntervalMs,
    heroVideoUrl: heroVideoUrl || undefined,
    heroVideoKind,
    heroVideoPosterSrc,
    iconNames,
    spacing,
    gridMaxWidth,
    sectionIndices,
    microVariations,
    isSubpageHero: false,
    heroContentAlign: siteData.heroContentAlign === "center" ? "center" : "left",
  };
}
