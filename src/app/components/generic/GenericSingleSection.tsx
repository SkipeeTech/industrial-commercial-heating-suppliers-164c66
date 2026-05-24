/**
 * Renders a single generic section by id (used when sectionId is "generic:sectionId").
 * Used in single-page mode for sections with insertAfterSectionId set.
 */

import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useGenericData } from "./hooks/useGenericData";
import { GenericVariant0 } from "./variants/GenericVariant0";
import { GenericVariant1 } from "./variants/GenericVariant1";
import { GenericVariant2 } from "./variants/GenericVariant2";
import { getSectionStyleVars } from "../../utils/section-tokens";
import { useBookingData } from "../booking/hooks/useBookingData";
import { handleCtaAction } from "../../utils/cta-handler";
import { scrollToSectionById } from "../../utils/scroll-to-section";
import { resolveGenericAnchorIds } from "../../utils/generic-anchor-id";
import type { GenericSectionItem } from "./types";

interface GenericSingleSectionProps {
  siteData: any;
  sectionId: string; // The id part after "generic:" (e.g. "generic-123" or section.id)
}

export function GenericSingleSection({ siteData, sectionId }: GenericSingleSectionProps) {
  const { genericSections } = useGenericData(siteData);
  const genericAnchorIds = resolveGenericAnchorIds(genericSections);
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const sectionIndex = genericSections.findIndex((s, i) => (s.id || `generic-${i}`) === sectionId);
  const section = sectionIndex >= 0 ? genericSections[sectionIndex] : null;

  const onCtaClick = useCallback(
    (s: GenericSectionItem) => {
      handleCtaAction({
        siteData,
        cta: { label: s.ctaText, type: s.ctaType, target: s.ctaTarget },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
    },
    [siteData, navigate, bookingData.isEnabled]
  );

  const onFallbackCtaClick = useCallback((s: GenericSectionItem) => {
    scrollToSectionById(s.ctaLink || "#");
  }, []);

  if (!section) {
    return null;
  }

  const mergedGenericTokens: Record<string, unknown> = {
    ...((siteData.sectionTokens?.generic as Record<string, unknown> | undefined) ??
      {}),
    ...((section.sectionTokens as Record<string, unknown> | undefined) ?? {}),
  };
  const styleVars = getSectionStyleVars(
    Object.keys(mergedGenericTokens).length ? mergedGenericTokens : undefined
  );
  const variant = section.variant !== undefined ? section.variant % 3 : 0;
  const anchorId =
    sectionIndex >= 0 ? genericAnchorIds[sectionIndex] : section.id || "generic-section";

  if (variant === 1) {
    return (
      <div style={styleVars}>
        <GenericVariant1
          section={section}
          anchorId={anchorId}
          onCtaClick={onCtaClick}
          onFallbackCtaClick={onFallbackCtaClick}
        />
      </div>
    );
  }
  if (variant === 2) {
    return (
      <div style={styleVars}>
        <GenericVariant2
          section={section}
          anchorId={anchorId}
          onCtaClick={onCtaClick}
          onFallbackCtaClick={onFallbackCtaClick}
        />
      </div>
    );
  }
  return (
    <div style={styleVars}>
      <GenericVariant0
        section={section}
        anchorId={anchorId}
        onCtaClick={onCtaClick}
        onFallbackCtaClick={onFallbackCtaClick}
      />
    </div>
  );
}
