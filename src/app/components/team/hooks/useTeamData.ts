/**
 * Hook to extract and normalize team data from siteData
 */

import type { TeamData } from '../types';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';

export function useTeamData(siteData: any): TeamData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Extract content
  const teamPageTitle = siteData.teamPageTitle || 'Our Team';
  const teamPageSubtitle = siteData.teamPageSubtitle || 'TEAM';
  const teamMembers = (siteData.teamMembers || []).map((m: any) => ({
    ...m,
    imageUrl: m.imageUrl
      ? resolveImageUrl(String(m.imageUrl), 'below')
      : m.imageUrl,
  }));

  // Extract typography tokens
  const typography = {
    h1: siteData.typographyH1 || {
      size: '56px',
      weight: 700,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: siteData.typographyH2 || {
      size: '48px',
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: siteData.typographyH3 || {
      size: '32px',
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: '0em',
    },
    h4: siteData.typographyH4 || {
      size: '24px',
      weight: 600,
      lineHeight: 1.4,
      letterSpacing: '0em',
    },
    body: siteData.typographyBody || {
      size: '16px',
      weight: 400,
      lineHeight: 1.6,
    },
    bodyLarge: siteData.typographyBodyLarge || {
      size: '18px',
      weight: 400,
      lineHeight: 1.6,
    },
    label: siteData.typographyLabel || {
      size: '13px',
      weight: 600,
      letterSpacing: '0.05em',
      transform: 'uppercase',
    },
  };

  // Extract spacing tokens
  const spacing = {
    xs: siteData.spacingXs || '6px',
    sm: siteData.spacingSm || '12px',
    md: siteData.spacingMd || '18px',
    lg: siteData.spacingLg || '24px',
    xl: siteData.spacingXl || '36px',
    xxl: siteData.spacingXxl || '60px',
  };

  // Extract grid tokens
  const gridMaxWidth = siteData.gridMaxWidth || '1280px';

  return {
    teamMembers,
    teamPageTitle,
    teamPageSubtitle,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
  };
}

