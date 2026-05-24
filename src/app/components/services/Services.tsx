/**
 * Main Services component router
 * Routes to appropriate variant based on sectionIndices.services
 */

import React from 'react';
import { ServicesVariant0 } from './variants/ServicesVariant0';
import { ServicesVariant1 } from './variants/ServicesVariant1';
import { ServicesVariant2 } from './variants/ServicesVariant2';
import type { ServicesProps } from './types';

export function Services({ siteData }: ServicesProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const index = sectionIndices.services % 3;

  switch (index) {
    case 0:
      return <ServicesVariant0 siteData={siteData} />;
    case 1:
      return <ServicesVariant1 siteData={siteData} />;
    case 2:
      return <ServicesVariant2 siteData={siteData} />;
    default:
      console.error(`Services: Invalid index ${index}. Falling back to variant 0.`);
      return <ServicesVariant0 siteData={siteData} />;
  }
}

export default Services;

