/**
 * Main Contact component router
 * Routes to appropriate variant based on sectionIndices.contact
 */

import React from 'react';
import { ContactVariant0 } from './variants/ContactVariant0';
import { ContactVariant1 } from './variants/ContactVariant1';
import { ContactVariant2 } from './variants/ContactVariant2';
import type { ContactProps } from './types';

export function Contact({ siteData, isFirstContentSection }: ContactProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const index = sectionIndices.contact % 3;

  switch (index) {
    case 0:
      return <ContactVariant0 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    case 1:
      return <ContactVariant1 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    case 2:
      return <ContactVariant2 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    default:
      console.error(`Contact: Invalid index ${index}. Falling back to variant 0.`);
      return <ContactVariant0 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
  }
}

export default Contact;

