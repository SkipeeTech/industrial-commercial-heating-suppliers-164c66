/**
 * SectionRenderer — maps section IDs to components.
 * Nav + hero stay synchronous for LCP; other sections are React.lazy chunks.
 */

import React, { Suspense } from "react";
import { Nav as NavVariants } from "./NavVariants";
import { Hero } from "./hero/Hero";
import { Button } from "./Button";
import { FixedHeaderSpacer } from "./layouts/FixedHeaderSpacer";
import { DeferredMount } from "./DeferredMount";
import {
  LAZY_SECTION_COMPONENTS,
  VIEWPORT_DEFERRED_MIN_HEIGHT,
  VIEWPORT_DEFERRED_SECTION_IDS,
  lazyGenericSingleSection,
} from "./sectionLazyComponents";
import { ScrollReveal } from "./ScrollReveal";
import type { ScrollRevealVariant } from "../utils/scroll-reveal";

const LAZY_SECTION_PLACEHOLDER_MIN: Record<string, string> = {
  guidedFlow: "min(520px, 78vh)",
  about: "420px",
  services: "520px",
  testimonials: "380px",
  accreditations: "200px",
  contact: "480px",
  team: "400px",
  location: "360px",
  projects: "400px",
  footer: "320px",
};

function SectionSuspenseFallback({ sectionId }: { sectionId: string }) {
  const minHeight =
    LAZY_SECTION_PLACEHOLDER_MIN[sectionId] ??
    VIEWPORT_DEFERRED_MIN_HEIGHT[sectionId] ??
    "240px";
  return (
    <div
      className="w-full"
      style={{ minHeight, background: "var(--bg)" }}
      aria-hidden
    />
  );
}

interface SectionRendererProps {
  sectionId: string;
  siteData: any;
  Button?: any;
  /** When true (multi-page, About/Contact as first content under Nav), add top padding */
  isFirstContentSection?: boolean;
  /** When false, render header spacer even if nav overlays hero (gallery/contact pages). */
  pageHasHero?: boolean;
  /** Slide-in on scroll: from-right / from-bottom (omit for nav, hero). */
  scrollRevealVariant?: ScrollRevealVariant;
}

function renderLazyGenericSingle(
  singleSectionId: string,
  siteData: any
): React.ReactElement {
  const Comp = lazyGenericSingleSection;
  return (
    <Comp siteData={siteData} sectionId={singleSectionId} />
  );
}

function renderLazySectionBody(
  sectionId: string,
  siteData: any,
  _ButtonComponent: any,
  isFirstContentSection: boolean
): React.ReactElement | null {
  const Component = LAZY_SECTION_COMPONENTS[sectionId];
  if (!Component) return null;

  if (sectionId === "about" || sectionId === "contact") {
    return (
      <Component
        siteData={siteData}
        isFirstContentSection={isFirstContentSection}
      />
    );
  }

  return <Component siteData={siteData} />;
}

/**
 * Renders a section component based on its ID
 */
function maybeScrollReveal(
  node: React.ReactElement,
  variant: ScrollRevealVariant | undefined
): React.ReactElement {
  if (!variant) return node;
  return <ScrollReveal variant={variant}>{node}</ScrollReveal>;
}

export function SectionRenderer({
  sectionId,
  siteData,
  Button: ButtonComponent,
  isFirstContentSection = false,
  pageHasHero = true,
  scrollRevealVariant,
}: SectionRendererProps) {
  if (sectionId.startsWith("generic:")) {
    const singleSectionId = sectionId.slice("generic:".length);
    const inner = renderLazyGenericSingle(singleSectionId, siteData);
    const body = (
      <DeferredMount defer={false} minHeight="240px">
        <Suspense
          fallback={<SectionSuspenseFallback sectionId={`generic:${singleSectionId}`} />}
        >
          {inner}
        </Suspense>
      </DeferredMount>
    );
    return maybeScrollReveal(body, scrollRevealVariant);
  }

  if (sectionId === "nav") {
    const skipSpacer = siteData?.navHeaderOverContent === true && pageHasHero;
    return (
      <>
        <NavVariants
          siteData={siteData}
          Button={ButtonComponent || Button}
        />
        {skipSpacer ? null : <FixedHeaderSpacer />}
      </>
    );
  }

  if (sectionId === "hero") {
    return (
      <Hero siteData={siteData} Button={ButtonComponent || Button} />
    );
  }

  const inner = renderLazySectionBody(
    sectionId,
    siteData,
    ButtonComponent,
    isFirstContentSection
  );

  if (!inner) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[SectionRenderer] Unknown section ID: ${sectionId}`);
    }
    return null;
  }

  const defer = VIEWPORT_DEFERRED_SECTION_IDS.has(sectionId);
  const minH = VIEWPORT_DEFERRED_MIN_HEIGHT[sectionId] ?? "220px";

  const body = (
    <DeferredMount defer={defer} minHeight={minH}>
      <Suspense fallback={<SectionSuspenseFallback sectionId={sectionId} />}>
        {inner}
      </Suspense>
    </DeferredMount>
  );
  return maybeScrollReveal(body, scrollRevealVariant);
}

/**
 * Get list of available section IDs
 */
export function getAvailableSectionIds(): string[] {
  return [
    "nav",
    "hero",
    ...Object.keys(LAZY_SECTION_COMPONENTS),
    "generic",
  ];
}

/**
 * Check if a section ID is valid
 */
export function isValidSectionId(sectionId: string): boolean {
  if (sectionId.startsWith("generic:")) return true;
  return (
    sectionId === "nav" ||
    sectionId === "hero" ||
    sectionId in LAZY_SECTION_COMPONENTS
  );
}
