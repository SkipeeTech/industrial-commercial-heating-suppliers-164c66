/**
 * Main About component router
 * Routes to appropriate variant based on sectionIndices.about
 */

import React from 'react';
import { AboutVariant0 } from './variants/AboutVariant0';
import { AboutVariant1 } from './variants/AboutVariant1';
import { AboutVariant2 } from './variants/AboutVariant2';
import type { AboutProps } from './types';

export function About({ siteData, isFirstContentSection }: AboutProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const index = sectionIndices.about % 3;

  switch (index) {
    case 0:
      return <AboutVariant0 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    case 1:
      return <AboutVariant1 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    case 2:
      return <AboutVariant2 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
    default:
      console.error(`About: Invalid index ${index}. Falling back to variant 0.`);
      return <AboutVariant0 siteData={siteData} isFirstContentSection={isFirstContentSection} />;
  }
}

export default About;

