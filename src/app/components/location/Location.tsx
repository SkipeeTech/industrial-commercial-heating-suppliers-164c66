/**
 * Main Location component router
 * Single variant, always renders LocationVariant0
 */

import React from 'react';
import { LocationVariant0 } from './variants/LocationVariant0';
import type { LocationProps } from './types';

export function Location({ siteData }: LocationProps) {
  // Single variant, always render Variant0
  return <LocationVariant0 siteData={siteData} />;
}

export default Location;
