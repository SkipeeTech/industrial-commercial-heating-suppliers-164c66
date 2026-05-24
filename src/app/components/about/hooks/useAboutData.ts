/**
 * Hook to extract and normalize about data from siteData
 */

import { getIndustryIcons } from '@/app/utils/industry-icons';
import { sanitizeImageUrl } from '../../../utils/image-url';
import { getDefaultCoreValues, getDefaultProcessSteps } from '../utils/about-utils';
import type { AboutData } from '../types';

export function useAboutData(siteData: any): AboutData {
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
  const manifesto =
    siteData.manifesto ||
    siteData.tagline ||
    'Excellence is not a feature—it is the foundation.';

  const aboutSectionTitle = siteData.aboutSectionTitle || 'About Us';
  const aboutSectionSubtitle = siteData.aboutSectionSubtitle;
  const aboutSectionDescription = siteData.aboutSectionDescription || '';
  const aboutSectionCtaTextTrimmed = String(
    siteData.aboutSectionCtaText ?? ''
  ).trim();
  const showAboutSectionCta = aboutSectionCtaTextTrimmed.length > 0;
  const aboutSectionCtaText = showAboutSectionCta
    ? aboutSectionCtaTextTrimmed
    : '';
  const aboutSectionCtaType = siteData.aboutSectionCtaType || '';
  const aboutSectionCtaTarget = siteData.aboutSectionCtaTarget || '';

  // Extract stats (if available)
  const aboutStats = (siteData.aboutStats || []).map((stat: any) => ({
    ...stat,
    icon: sanitizeImageUrl(stat?.icon || ""),
  }));

  // Extract core values (use defaults if not provided)
  const coreValues = siteData.coreValues || getDefaultCoreValues();

  // Extract process steps (use defaults if not provided)
  const processSteps = siteData.processSteps || getDefaultProcessSteps();

  // Get icon components
  const iconNames = getIndustryIcons(siteData.businessName || '');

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
    manifesto,
    aboutSectionTitle,
    aboutSectionSubtitle,
    aboutSectionDescription,
    aboutSectionCtaText,
    aboutSectionCtaType,
    aboutSectionCtaTarget,
    showAboutSectionCta,
    aboutStats,
    coreValues,
    processSteps,
    iconNames,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
  };
}

