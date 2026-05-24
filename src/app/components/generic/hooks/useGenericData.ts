/**
 * Hook to extract and normalize generic sections data from siteData
 */

import type { GenericData } from '../types';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';

export function useGenericData(siteData: any): GenericData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Extract generic sections array (pass through pageId and insertAfterSectionId for filtering/positioning)
  const genericSections = (siteData.genericSections || []).map((section: any, index: number) => ({
    id: section.id || `generic-${index}`,
    title: section.title || '',
    description: section.description || '',
    ctaText: section.ctaText || 'Learn More',
    ctaLink: section.ctaLink || '#',
    ctaType: section.ctaType,
    ctaTarget: section.ctaTarget,
    backgroundImageUrl: section.backgroundImageUrl?.trim()
      ? resolveImageUrl(section.backgroundImageUrl, 'below')
      : '',
    variant: section.variant !== undefined ? section.variant % 3 : 0,
    eyebrow: section.eyebrow,
    ctaStyle: section.ctaStyle,
    features: (() => {
      if (Array.isArray(section.features)) {
        return section.features.map((f: any) =>
          typeof f === "string"
            ? { title: f }
            : {
                title: f?.title ?? "",
                ...(f?.description ? { description: f.description } : {}),
                ...(f?.iconKey ? { iconKey: f.iconKey } : {}),
                ...(f?.align ? { align: f.align } : {}),
              }
        );
      }
      if (typeof section.features === 'string' && section.features.trim()) {
        return section.features
          .split('\n')
          .filter((line: string) => line.trim().length > 0)
          .map((line: string) => ({ title: line.trim() }));
      }
      return [];
    })(),
    pageId: section.pageId,
    pageIds: Array.isArray(section.pageIds)
      ? section.pageIds.map((id: string) => String(id).trim()).filter(Boolean)
      : undefined,
    insertAfterSectionId: section.insertAfterSectionId,
    inlineImages: section.inlineImages,
    inlineImageLabels: section.inlineImageLabels,
    hideCta: section.hideCta,
    tileLayout: section.tileLayout,
    layout: section.layout,
    mediaEmbedUrl:
      typeof section.mediaEmbedUrl === "string" && section.mediaEmbedUrl.trim()
        ? section.mediaEmbedUrl.trim()
        : undefined,
    mediaWatchUrl:
      typeof section.mediaWatchUrl === "string" && section.mediaWatchUrl.trim()
        ? section.mediaWatchUrl.trim()
        : undefined,
  }));

  const spacing = {
    xs: '6px',
    sm: '12px',
    md: '18px',
    lg: '24px',
    xl: '36px',
    xxl: '60px',
  };

  return {
    genericSections,
    spacing,
    sectionIndices,
  };
}
