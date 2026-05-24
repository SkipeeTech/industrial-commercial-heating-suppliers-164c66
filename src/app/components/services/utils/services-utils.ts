/**
 * Utility functions for Services components
 */

import type { Service } from '../types';
import { resolveScrapedImageUrl } from '../../../utils/scraped-image-url';

/** Returns service image URL when scraped; no Unsplash fallback. */
export function getServiceImageUrl(service: Service, _index: number): string | undefined {
  return resolveScrapedImageUrl(service.imageUrl, 'below');
}

/**
 * Truncates text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
}

/**
 * Returns icon component for service
 */
export function getServiceIcon(
  service: Service,
  iconNames: { primary: any[] },
  index: number
): any {
  // If service has icon string, try to resolve it (future enhancement)
  // For now, use iconNames.primary array
  return iconNames.primary[index % iconNames.primary.length];
}

