/**
 * VARIANT 1: Full-bleed centered overlay hero (subpages + optional home layout).
 */

import React from "react";
import { ChevronDown } from "lucide-react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { HeroSlideshowBackground } from "../components/HeroSlideshowBackground";
import { HeroVideoBackground } from "../components/HeroVideoBackground";
import type { HeroVariantProps } from "../types";
import { isDudaClassicSite } from "../../../utils/duda-classic-chrome";

export function HeroVariant1({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    heroTagline,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    gridMaxWidth,
    microVariations,
    isSubpageHero,
    heroSlideshowEnabled,
    heroSlideshowImages,
    heroSlideshowIntervalMs,
    heroBodyHasGenericBelow,
    heroVideoUrl,
    heroVideoKind,
    heroVideoPosterSrc,
    heroContentAlign,
    pageCtaLink,
  } = useHeroData(siteData);

  const slideshowActive =
    !isSubpageHero &&
    !heroVideoUrl &&
    Array.isArray(heroSlideshowImages) &&
    heroSlideshowImages.length >= 2 &&
    heroSlideshowEnabled;

  const heroVideoActive =
    Boolean(heroVideoUrl && heroVideoKind);

  const showHeroText = !isSubpageHero || Boolean(headline.trim());
  const heroAlignLeft = heroContentAlign === "left";
  const isDudaClassic = isDudaClassicSite(siteData);
  const dudaSubpageHero = isDudaClassic && isSubpageHero;
  const dudaHeroTypography = isDudaClassic
    ? "font-sans [font-family:ui-sans-serif,system-ui,sans-serif]"
    : "";
  const dudaSubpageHeadlineClass = dudaSubpageHero
    ? `${dudaHeroTypography} !uppercase tracking-wide`
    : dudaHeroTypography || undefined;
  const headerOverContent = siteData.navHeaderOverContent === true;
  const imageOverlayClass = isSubpageHero
    ? headline.trim()
      ? "bg-black/45"
      : ""
    : "bg-black/35";

  const heroSectionTokens = siteData.sectionTokens?.hero || {};
  const heroStyleVars: React.CSSProperties = {
    "--bg": heroSectionTokens.backgroundColor || undefined,
    "--text": heroSectionTokens.textColor || undefined,
    "--font-family": heroSectionTokens.fontFamily || undefined,
    "--font-weight": heroSectionTokens.fontWeight
      ? String(heroSectionTokens.fontWeight)
      : undefined,
    "--accent": heroSectionTokens.primaryColor || undefined,
    "--accent2": heroSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  const dudaHeroMinHeight =
    "min-h-[max(520px,calc(var(--sk-fixed-header-height,7rem)+300px))] md:min-h-[560px] lg:min-h-[620px]";

  const shellHeightClass = isDudaClassic
    ? dudaHeroMinHeight
    : "md:min-h-[calc(100svh-var(--sk-fixed-header-height,4rem))]";

  const contentAlignClass = isSubpageHero
    ? heroAlignLeft
      ? "max-md:items-start max-md:justify-end max-md:pb-8 max-md:pt-[calc(var(--sk-fixed-header-height,4rem)+0.75rem)] md:items-center md:justify-center md:pb-0 md:pt-0"
      : "max-md:items-center max-md:justify-end max-md:pb-8 max-md:pt-[calc(var(--sk-fixed-header-height,4rem)+0.75rem)] md:items-center md:justify-center md:pb-0 md:pt-0"
    : headerOverContent
      ? heroAlignLeft
        ? "max-md:items-start md:items-center pt-[calc(var(--sk-fixed-header-height,7rem)+1rem)] pb-8 md:pt-[var(--sk-fixed-header-height,5rem)] md:pb-0"
        : "max-md:items-center md:items-center pt-[calc(var(--sk-fixed-header-height,7rem)+1rem)] pb-8 md:pt-[var(--sk-fixed-header-height,5rem)] md:pb-0"
      : heroAlignLeft
        ? "max-md:items-start md:items-center pb-8 pt-8 md:pb-0 md:pt-0"
        : "max-md:items-center md:items-center pb-8 pt-8 md:pb-0 md:pt-0";

  return (
    <section
      id="hero"
      data-skipee-hero-overlay="true"
      className="relative w-full overflow-x-hidden !pt-0 !pb-0"
      style={{
        ...heroStyleVars,
        paddingTop: "0px",
      }}
    >
      <div className={`relative w-full ${shellHeightClass}`}>
        <div className="absolute inset-0 z-0">
          {slideshowActive ? (
            <HeroSlideshowBackground
              images={heroSlideshowImages}
              intervalMs={heroSlideshowIntervalMs}
              overlayClassName={imageOverlayClass || "bg-black/35"}
            />
          ) : heroVideoActive && heroVideoUrl && heroVideoKind ? (
            <HeroVideoBackground
              url={heroVideoUrl}
              kind={heroVideoKind}
              posterUrl={heroVideoPosterSrc}
              overlayClassName={imageOverlayClass || "bg-black/35"}
            />
          ) : heroImageSrc ? (
            <>
              <ResponsiveCmsImage
                src={heroImageSrc}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center"
                sizes="100vw"
                disableFadeIn
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
              {imageOverlayClass ? (
                <div className={`absolute inset-0 ${imageOverlayClass}`} aria-hidden />
              ) : null}
            </>
          ) : (
            <div className="absolute inset-0 bg-[var(--accent)]/20" aria-hidden />
          )}
        </div>

        <div
          className={`relative z-10 flex w-full flex-col px-4 sm:px-6 max-md:min-h-[min(56vw,280px)] md:absolute md:inset-0 md:min-h-0 ${
            heroAlignLeft ? "justify-start md:justify-center" : "justify-center"
          } ${contentAlignClass}`}
        >
          {showHeroText ? (
            <SectionContainer
              siteData={siteData}
              maxWidth={gridMaxWidth}
              background="transparent"
              marginBottom={false}
            >
              <div
                className={`mx-auto flex w-full flex-col gap-4 py-0 md:gap-5 ${
                  heroAlignLeft
                    ? `max-w-2xl items-start text-left max-md:pr-14 md:ml-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))] md:py-16`
                    : "max-w-3xl items-center justify-center text-center max-md:pr-14"
                }`}
              >
                <div className="flex flex-col gap-2 md:gap-2.5">
                  <HeroHeadline
                    headline={headline}
                    spacing={spacing.sm}
                    multiplier={1}
                    sizePreset={isSubpageHero ? "overlay-subpage" : "overlay-home"}
                    truncateOnMobile={isSubpageHero}
                    hasGenericBelow={heroBodyHasGenericBelow}
                    className={
                      heroAlignLeft
                        ? `!mx-0 !max-w-2xl text-left ${dudaSubpageHeadlineClass || dudaHeroTypography}`
                        : dudaSubpageHeadlineClass
                    }
                  />
                  {heroTagline ? (
                    <HeroSubhead
                      subhead={heroTagline}
                      spacing={spacing.sm}
                      sizePreset="overlay-tagline"
                      truncateOnMobile={isSubpageHero}
                      hasGenericBelow={heroBodyHasGenericBelow}
                      className={heroAlignLeft ? "!mx-0 text-left" : undefined}
                    />
                  ) : null}
                  {subhead ? (
                    <HeroSubhead
                      subhead={subhead}
                      sizePreset="overlay-body"
                      truncateOnMobile
                      hasGenericBelow={heroBodyHasGenericBelow}
                      className={
                        heroAlignLeft
                          ? `!mx-0 text-left ${dudaHeroTypography}`
                          : dudaHeroTypography || undefined
                      }
                    />
                  ) : null}
                </div>

                {!isSubpageHero || cta1 ? (
                  <div
                    className={`flex flex-col gap-4 pt-1 ${heroAlignLeft ? "items-start" : "items-center"}`}
                  >
                    <HeroCTAs
                      cta1={cta1}
                      cta2={cta2}
                      ctaOrder={microVariations.ctaOrder}
                      Button={Button}
                      siteData={siteData}
                      heroOverlay={isDudaClassic}
                      pageCtaLink={pageCtaLink}
                    />
                  </div>
                ) : null}
              </div>
            </SectionContainer>
          ) : null}
        </div>

        {dudaSubpageHero ? (
          <div
            className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex h-10 w-[4.5rem] -translate-x-1/2 items-end justify-center rounded-t-full bg-white pb-1"
            aria-hidden
          >
            <ChevronDown className="h-4 w-4 text-neutral-900" strokeWidth={2.5} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
