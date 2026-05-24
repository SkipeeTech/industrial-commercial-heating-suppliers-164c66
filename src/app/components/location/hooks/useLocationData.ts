/**
 * Hook to extract and normalize location data from siteData
 */

import type { LocationData } from '../types';

export function useLocationData(siteData: any): LocationData {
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
  const locationSectionTitle = siteData.locationSectionTitle || 'Visit Us';
  const locationSectionDescription = siteData.locationSectionDescription || '';

  // Format business hours: array → string, or legacy string as-is
  const rawHours = siteData.businessHours;
  let hours: string;
  if (Array.isArray(rawHours) && rawHours.length > 0) {
    hours = rawHours
      .map((e: { dayLabel?: string; hours?: string }) =>
        e?.dayLabel && e?.hours ? `${e.dayLabel}: ${e.hours}` : ""
      )
      .filter(Boolean)
      .join(", ") || "Mon-Fri: 9am - 6pm, Sat-Sun: Closed";
  } else if (typeof rawHours === "string" && rawHours.trim() !== "") {
    hours = rawHours;
  } else {
    hours = "Mon-Fri: 9am - 6pm, Sat-Sun: Closed";
  }

  // Extract location information
  const locationInfo = {
    address: siteData.businessAddress || "123 Business Street, Suite 100",
    city: siteData.location || "San Francisco, CA 94122",
    phone: siteData.phoneNumber || "+1 (555) 123-4567",
    hours,
  };

  // Extract map configuration
  const mapEmbedUrl = siteData.mapEmbedUrl;
  const latitude = siteData.latitude;
  const longitude = siteData.longitude;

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
    locationSectionTitle,
    locationSectionDescription,
    locationInfo,
    mapEmbedUrl,
    latitude,
    longitude,
    typography,
    spacing,
    gridMaxWidth,
    sectionIndices,
  };
}
