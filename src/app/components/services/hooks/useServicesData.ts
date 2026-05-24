/**
 * Hook to extract and normalize services data from siteData
 */

import { getIndustryIcons } from '@/app/utils/industry-icons';
import { sanitizeImageUrl } from '../../../utils/image-url';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';
import type { ServicesData } from '../types';

export function useServicesData(siteData: any): ServicesData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Extract services array
  const services = (siteData.services || []).map((service: any) => ({
    name: service.name || service.title || '',
    description: service.description || service.desc || '',
    benefits: service.benefits || [],
    icon: sanitizeImageUrl(service.icon || ''),
    ctaText: service.ctaText || 'Learn More',
    ctaType: service.ctaType || '',
    ctaTarget: service.ctaTarget || '',
    imageUrl: (() => {
      const s = sanitizeImageUrl(service.imageUrl || '');
      return s ? resolveImageUrl(s, 'below') : '';
    })(),
  }));

  // Extract section content
  const servicesSectionTitle = siteData.servicesSectionTitle || 'Our Services';
  const servicesSectionSubtitle = siteData.servicesSectionSubtitle;
  const servicesSectionDescription =
    siteData.servicesSectionDescription || 'Professional solutions tailored to your needs';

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
    services,
    servicesSectionTitle,
    servicesSectionSubtitle,
    servicesSectionDescription,
    iconNames,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
  };
}

