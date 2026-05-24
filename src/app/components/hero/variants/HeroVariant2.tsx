/**
 * VARIANT 2: FULL-HEIGHT LEFT PANEL HERO
 *
 * Design spec requirements:
 * - Background image fills the entire hero section
 * - Content box: positioned left, small gap from all edges, stretches FULL HEIGHT of hero (top to bottom with small gaps)
 * - Box width: ~40-45% of hero width, leaving a large visible gap on the right
 * - Text layout inside box: 3-line stack — small label → big heading → small subhead (justify-between top)
 * - CTAs: 2 buttons, full-width inside box, stacked
 * - Trust/stat items: 3 stat boxes at bottom (avg response / jobs this month / customer rating)
 *   each with big number + small label beneath, ideally 2 inputs but 1 per box if needed
 * - Nav: logo left, nav links centered-right
 * - Box has small gap from the left/top/bottom edge of hero
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroVariant2PanelBody } from "../components/HeroVariant2PanelBody";
import { heroViewportMinHeight } from "../../layouts/FixedHeaderSpacer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { trustItemsToStatRows } from "../utils/parse-trust-stat-items";
import type { HeroVariantProps } from "../types";

const BOX_GAP = 12; // px — small gap between box and hero edges (top/bottom)
/** Desktop: extra inset so the frosted panel sits ~1in right of the edge gap. */
const BOX_LEFT_DESKTOP = `calc(var(--box-gap) + 1in)`;
/** Stable from first paint — avoids hero height changing after measure (scroll jumps). */
const HERO_MIN_HEIGHT = heroViewportMinHeight();

export function HeroVariant2({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    microVariations,
    heroBodyHasGenericBelow,
  } = useHeroData(siteData);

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
    "--hero-min-height": HERO_MIN_HEIGHT,
    "--box-gap": `${BOX_GAP}px`,
  } as React.CSSProperties;

  const statItems = trustItemsToStatRows(siteData.trustItems, 3);

  const eyebrow: string =
    siteData.eyebrow ||
    heroSectionTokens.eyebrow ||
    "";

  const panelCommonProps = {
    eyebrow,
    headline,
    subhead,
    cta1,
    cta2,
    ctaOrder: microVariations.ctaOrder,
    Button,
    siteData,
    spacing,
    statItems,
    heroBodyHasGenericBelow,
  };

  return (
    <section
      id="hero"
      className="relative isolate z-0 w-full overflow-hidden !mt-0 !mb-0 !pt-0 !pb-0"
      style={heroStyleVars}
    >
      {/* ── Background image — always absolute, covers full section ─────── */}
      {/*
        On mobile the section height = content height, so the image fills whatever
        height the in-flow box produces.  On desktop the section is min 100vh and the
        image fills that.
      */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full" style={{ minHeight: "inherit" }}>
          {heroImageSrc ? (
            <>
              <ResponsiveCmsImage
                src={heroImageSrc}
                alt=""
                className="h-full w-full object-cover object-center"
                sizes="100vw"
                disableFadeIn
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/30" aria-hidden />
            </>
          ) : (
            <div className="absolute inset-0 bg-[var(--accent)]/25" aria-hidden />
          )}
        </div>
      </div>

      {/* Mobile (<md): in-flow so content can grow; desktop block is display:none */}
      <div
        className="relative z-10 flex flex-col md:hidden"
        style={{ minHeight: HERO_MIN_HEIGHT }}
      >
        <HeroVariant2PanelBody layout="mobile" {...panelCommonProps} />
      </div>

      {/* Desktop (md+): min-height shell + absolutely positioned left panel */}
      <div
        className="hidden md:block"
        style={{ minHeight: "var(--hero-min-height)" }}
      >
        <div
          className="absolute z-10 flex"
          style={{
            top: "var(--box-gap)",
            bottom: "var(--box-gap)",
            left: BOX_LEFT_DESKTOP,
            width: "clamp(300px, 44%, 520px)",
          }}
        >
          <HeroVariant2PanelBody layout="desktop" {...panelCommonProps} />
        </div>
      </div>
    </section>
  );
}
