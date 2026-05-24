import { hasSiteLayout, resolveSectionLayout } from "../../layout/resolve-section-layout";

export type SectionLayoutTokens = {
  sectionPaddingYDesktopPx: number;
  sectionGapYDesktopPx: number;
  containerPaddingXDesktopPx: number;
};

/**
 * When siteData.layout exists, returns resolved tokens for SectionContainer inner-X only.
 * Returns null without layout so variants keep legacy Tailwind spacing.
 */
export function getSectionLayoutTokens(
  sectionId: string,
  siteData: any
): SectionLayoutTokens | null {
  if (!hasSiteLayout(siteData)) return null;
  return resolveSectionLayout(sectionId, siteData);
}
