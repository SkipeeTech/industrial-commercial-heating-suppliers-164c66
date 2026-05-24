/**
 * Main Team component router
 * Routes to appropriate variant based on sectionIndices.team
 */

import React from 'react';
import { TeamVariant0 } from './variants/TeamVariant0';
import { TeamVariant1 } from './variants/TeamVariant1';
import { TeamVariant2 } from './variants/TeamVariant2';
import type { TeamProps } from './types';

export function Team({ siteData }: TeamProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
    team: 0,
  };
  const index = (sectionIndices.team !== undefined ? sectionIndices.team : 0) % 3;

  switch (index) {
    case 0:
      return <TeamVariant0 siteData={siteData} />;
    case 1:
      return <TeamVariant1 siteData={siteData} />;
    case 2:
      return <TeamVariant2 siteData={siteData} />;
    default:
      console.error(`Team: Invalid index ${index}. Falling back to variant 0.`);
      return <TeamVariant0 siteData={siteData} />;
  }
}

export default Team;

