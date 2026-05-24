/**
 * Main Generic component
 * Renders multiple generic section instances from array
 */

import React, { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGenericData } from './hooks/useGenericData';
import { GenericVariant0 } from './variants/GenericVariant0';
import { GenericVariant1 } from './variants/GenericVariant1';
import { GenericVariant2 } from './variants/GenericVariant2';
import { useBookingData } from '../booking/hooks/useBookingData';
import { handleCtaAction } from '../../utils/cta-handler';
import { scrollToSectionById } from '../../utils/scroll-to-section';
import { resolveGenericAnchorIds } from '../../utils/generic-anchor-id';
import type { GenericProps, GenericSectionItem } from './types';
import {
  genericSectionHasPageAssignment,
  genericSectionMatchesPage,
  pageIdFromPathname,
} from './utils/generic-section-page';
import { ScrollReveal } from '../ScrollReveal';
import {
  isScrollRevealEnabled,
  scrollRevealVariantForGenericSection,
  scrollRevealVariantForIndex,
} from '../../utils/scroll-reveal';

export function Generic({ siteData }: GenericProps) {
  const { genericSections } = useGenericData(siteData);
  const genericAnchorIds = resolveGenericAnchorIds(genericSections);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const pageMode = siteData?.pageMode || 'single';

  const onCtaClick = useCallback(
    (section: GenericSectionItem) => {
      handleCtaAction({
        siteData,
        cta: {
          label: section.ctaText,
          type: section.ctaType,
          target: section.ctaTarget,
        },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
    },
    [siteData, navigate, bookingData.isEnabled]
  );

  const onFallbackCtaClick = useCallback((section: GenericSectionItem) => {
    scrollToSectionById(section.ctaLink || "#");
  }, []);

  const currentPageId = pageIdFromPathname(location.pathname, siteData?.pages);

  // Return null if no sections
  if (!genericSections || genericSections.length === 0) {
    return null;
  }

  // Multi-page: require page assignment so gallery/home blocks do not leak onto every route
  let filteredSections = genericSections.filter((section) => {
    if (pageMode === "multi") {
      if (!genericSectionHasPageAssignment(section)) return false;
      return genericSectionMatchesPage(section, currentPageId);
    }
    return genericSectionMatchesPage(section, currentPageId);
  });

  // Single-page mode: only show sections that belong in the default "generic" block
  // (sections with insertAfterSectionId set are rendered by GenericSingleSection at their position)
  if (pageMode === 'single') {
    filteredSections = filteredSections.filter(
      section => !section.insertAfterSectionId || section.insertAfterSectionId === 'generic'
    );
  }

  if (filteredSections.length === 0) {
    return null;
  }

  const revealOn = isScrollRevealEnabled(siteData);

  return (
    <>
      {filteredSections.map((section, index) => {
        const variant = section.variant !== undefined ? section.variant % 3 : 0;
        const key = section.id || `generic-section-${index}`;
        const originalIndex = genericSections.indexOf(section);
        const anchorId =
          originalIndex >= 0
            ? genericAnchorIds[originalIndex]
            : section.id || `generic-${index + 1}`;

        const block =
          variant === 1 ? (
            <GenericVariant1
              section={section}
              anchorId={anchorId}
              onCtaClick={onCtaClick}
              onFallbackCtaClick={onFallbackCtaClick}
            />
          ) : variant === 2 ? (
            <GenericVariant2
              section={section}
              anchorId={anchorId}
              onCtaClick={onCtaClick}
              onFallbackCtaClick={onFallbackCtaClick}
            />
          ) : (
            <GenericVariant0
              section={section}
              anchorId={anchorId}
              onCtaClick={onCtaClick}
              onFallbackCtaClick={onFallbackCtaClick}
            />
          );

        if (!revealOn) {
          return <React.Fragment key={key}>{block}</React.Fragment>;
        }

        return (
          <ScrollReveal
            key={key}
            variant={scrollRevealVariantForGenericSection(variant, index)}
          >
            {block}
          </ScrollReveal>
        );
      })}
    </>
  );
}

export default Generic;
