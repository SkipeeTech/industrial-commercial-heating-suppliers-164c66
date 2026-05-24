/**
 * DynamicPage Component
 * Renders a page based on PageConfig, dynamically rendering sections in order
 */

import React from "react";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { SectionRenderer } from "@/app/components/SectionRenderer";
import { Button } from "@/app/components/Button";
import { prepareAppData } from "@/app/utils/app-data";
import { ensureImportSectionsInPage } from "@/app/utils/page-utils";
import {
  isScrollRevealEnabled,
  scrollRevealVariantForIndex,
  shouldScrollRevealSection,
} from "@/app/utils/scroll-reveal";
import type { PageConfig } from "@/app/types/variant-config";

interface DynamicPageProps {
  pageConfig: PageConfig;
}

export function DynamicPage({ pageConfig }: DynamicPageProps) {
  const { siteData, styleVars } = prepareAppData();
  const page = ensureImportSectionsInPage(pageConfig, siteData);

  const sectionsToRender = page.sections.filter(
    (sectionId) =>
      sectionId !== "sliderTestimonials" ||
      siteData?.sliderTestimonialsEnabled !== false
  );

  const navSectionIndex = sectionsToRender.indexOf("nav");
  const revealOn = isScrollRevealEnabled(siteData);
  let revealIndex = 0;

  const pageHasHero = sectionsToRender.includes("hero");

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      {sectionsToRender.map((sectionId, index) => {
        const isFirstContentSection =
          navSectionIndex >= 0 &&
          index === navSectionIndex + 1 &&
          (sectionId === "about" || sectionId === "contact");
        const useReveal = revealOn && shouldScrollRevealSection(sectionId);
        const revealVariant = useReveal
          ? scrollRevealVariantForIndex(revealIndex++)
          : undefined;
        return (
          <SectionRenderer
            key={`${sectionId}-${index}`}
            sectionId={sectionId}
            siteData={siteData}
            Button={Button}
            isFirstContentSection={isFirstContentSection}
            pageHasHero={pageHasHero}
            scrollRevealVariant={revealVariant}
          />
        );
      })}
    </PageLayout>
  );
}
