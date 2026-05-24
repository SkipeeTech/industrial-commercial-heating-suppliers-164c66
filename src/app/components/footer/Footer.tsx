/**
 * Main Footer Router Component
 * Routes to the correct footer variant based on sectionIndices.footer
 */

import React from 'react';
import { FooterVariant0 } from './variants/FooterVariant0';
import { FooterVariant1 } from './variants/FooterVariant1';
import { FooterVariant2 } from './variants/FooterVariant2';
import { FooterVariant3 } from './variants/FooterVariant3';
import type { FooterProps } from './types';

const FOOTER_VARIANT_COUNT = 4;

export function Footer({ siteData }: FooterProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  const hasImportedFooterContact = Boolean(
    siteData.phoneNumber ||
      siteData.email ||
      siteData.businessAddress ||
      (siteData.socialLinks && Object.keys(siteData.socialLinks).length > 0)
  );
  const rawFooterIndex = sectionIndices.footer ?? 0;
  const useDudaFooter =
    rawFooterIndex === 3 || siteData.navStyle === "duda-classic";
  const index = useDudaFooter
    ? 3
    : rawFooterIndex === 1 || hasImportedFooterContact
      ? 1
      : rawFooterIndex % FOOTER_VARIANT_COUNT;

  switch (index) {
    case 0:
      return <FooterVariant0 siteData={siteData} />;
    case 1:
      return <FooterVariant1 siteData={siteData} />;
    case 2:
      return <FooterVariant2 siteData={siteData} />;
    case 3:
      return <FooterVariant3 siteData={siteData} />;
    default:
      console.error(`[FOOTER ERROR] Invalid variant index: ${index}. Expected 0-3.`);
      return <FooterVariant0 siteData={siteData} />;
  }
}
