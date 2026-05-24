/**
 * Hook to extract and normalize contact data from siteData
 */

import { getIndustryIcons } from '@/app/utils/industry-icons';
import {
  formatBusinessAddressForDisplay,
  resolveRawBusinessAddress,
} from '@/app/utils/business-address';
import { getDefaultEnquiryFormConfig } from '../utils/contact-utils';
import type { ContactData, EnquiryFormConfig } from '../types';

export function useContactData(siteData: any): ContactData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Extract micro variations
  const microVariations = siteData.microVariations || {
    textAlign: 'left',
    ctaOrder: 'primary-secondary',
    accentPosition: 'top',
    mediaPosition: 'left',
    emphasis: 'balanced',
    imageLayout: 'single',
  };

  // Extract style family
  const styleFamily = siteData.styleFamily || 'clean-modern';

  // Extract content
  const contactSectionTitle = siteData.contactSectionTitle || 'Get In Touch';
  const contactSectionSubtitle = siteData.contactSectionSubtitle;
  const contactSectionDescription =
    typeof siteData.contactSectionDescription === 'string'
      ? siteData.contactSectionDescription.trim()
      : '';
  const contactSectionCtaText = siteData.contactSectionCtaText || 'Send Message';
  const contactSectionCtaType = siteData.contactSectionCtaType || '';
  const contactSectionCtaTarget = siteData.contactSectionCtaTarget || '';

  // Extract contact information
  const phoneNumber = siteData.phoneNumber || siteData.phoneNumbers?.[0] || '';
  const email = siteData.email || '';
  const whatsappNumber = siteData.whatsappNumber || phoneNumber;
  const businessAddress = formatBusinessAddressForDisplay(
    resolveRawBusinessAddress(siteData)
  );

  // Extract enquiry form config
  let enquiryFormConfig: EnquiryFormConfig;
  if (siteData.enquiryFormConfig && siteData.enquiryFormConfig.fields) {
    enquiryFormConfig = siteData.enquiryFormConfig;
  } else {
    enquiryFormConfig = getDefaultEnquiryFormConfig();
  }

  // Extract trust items
  const trustItems = Array.isArray(siteData.trustItems) ? siteData.trustItems : [];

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

  // Extract API configuration
  const websiteId = siteData.websiteId;
  const apiBaseUrl = siteData.apiBaseUrl || 'https://sites.skipee.co.uk';

  return {
    contactSectionTitle,
    contactSectionSubtitle,
    contactSectionDescription,
    contactSectionCtaText,
    contactSectionCtaType,
    contactSectionCtaTarget,
    phoneNumber,
    email,
    whatsappNumber,
    businessAddress,
    enquiryFormConfig,
    trustItems,
    iconNames,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
    microVariations,
    styleFamily,
    websiteId,
    apiBaseUrl,
  };
}

