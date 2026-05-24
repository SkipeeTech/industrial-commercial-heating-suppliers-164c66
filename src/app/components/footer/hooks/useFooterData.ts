/**
 * Hook to extract and normalize footer data from siteData
 */

import { getIndustryIcons } from '@/app/utils/industry-icons';
import {
  formatBusinessAddressForDisplay,
  resolveRawBusinessAddress,
} from '@/app/utils/business-address';
import { sanitizeImageUrl } from '../../../utils/image-url';
import { getDefaultFooterLinks, getDefaultSocialLinks, getDefaultCopyrightText } from '../utils/footer-utils';
import type { FooterData } from '../types';

export function useFooterData(siteData: any): FooterData {
  // Extract variant controls
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  // Legacy: styleFamily removed; use fontFamily from design tokens. Default for backward compat.
  const styleFamily = siteData.styleFamily || siteData.designTokens?.fontFamily || siteData.fontFamily || 'Inter';

  // Extract page mode
  const pageMode = siteData.pageMode || 'single';

  // Extract business identity
  const businessName = siteData.businessName || 'Your Business';
  const logoUrl = sanitizeImageUrl(siteData.logoUrl || '');
  const tagline = siteData.tagline || '';

  // Extract contact information
  const phoneNumber = siteData.phoneNumber || siteData.phoneNumbers?.[0] || '';
  const email = siteData.email || '';
  const businessAddress = formatBusinessAddressForDisplay(
    resolveRawBusinessAddress(siteData)
  );
  const whatsappNumber = siteData.whatsappNumber || phoneNumber;

  // Extract services
  const services = (siteData.services || siteData.serviceChips || []).map((service: any) => ({
    name: service.name || service.title || service || '',
    description: service.description || service.desc || '',
  }));

  // Extract footer links — prefer imported `pages` group; avoid demo defaults when navigation exists
  const hasImportedFooter =
    siteData.footerLinks &&
    typeof siteData.footerLinks === "object" &&
    Array.isArray(siteData.footerLinks.pages) &&
    siteData.footerLinks.pages.length > 0;

  const footerLinks = hasImportedFooter
    ? { ...siteData.footerLinks }
    : siteData.navigation?.items?.length
      ? {
          pages: siteData.navigation.items.map((item: { label?: string; href?: string }) => ({
            label: item.label || "",
            href: item.href || "#",
          })),
        }
      : siteData.footerLinks || getDefaultFooterLinks();

  // Extract social links
  const socialLinks = siteData.socialLinks || getDefaultSocialLinks();

  // Extract trust items (from siteData only; no hardcoded fallback)
  const trustItems = Array.isArray(siteData.trustItems) ? siteData.trustItems : [];

  // Extract copyright text
  const copyrightText = siteData.copyrightText || getDefaultCopyrightText(businessName);

  // Extract legal links
  const legalLinks = siteData.legalLinks || footerLinks.legal || [];

  // Extract CTA text
  const ctaText = siteData.ctaText || siteData.cta1 || 'Get Free Quote';

  // Extract footer CTA (optional bar with type/target and variant-0 headline/subtext)
  const footerCta = siteData.footerCta && typeof siteData.footerCta === 'object'
    ? {
        // Prefer CMS label; empty string should fall back to global CTA copy (same as ?? but treats "" as missing).
        label: (siteData.footerCta as { label?: string }).label || ctaText,
        type: (siteData.footerCta as { type?: string }).type,
        target: (siteData.footerCta as { target?: string }).target,
        headline: (siteData.footerCta as { headline?: string }).headline,
        subtext: (siteData.footerCta as { subtext?: string }).subtext,
      }
    : undefined;

  const footerCtaHeadline = footerCta?.headline ?? '';
  const footerCtaSubtext = footerCta?.subtext ?? '';

  // Extract manifesto (used by About etc.; footer CTA bar uses footerCtaHeadline/footerCtaSubtext)
  const manifesto = siteData.manifesto || tagline || '';

  // Get icon components
  const iconNames = getIndustryIcons(businessName);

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
    businessName,
    logoUrl,
    tagline,
    phoneNumber,
    email,
    businessAddress,
    whatsappNumber,
    footerLinks,
    services,
    socialLinks,
    trustItems,
    copyrightText,
    legalLinks,
    ctaText,
    footerCta,
    footerCtaHeadline,
    footerCtaSubtext,
    manifesto,
    iconNames,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
    styleFamily,
    pageMode,
  };
}

