/**
 * Utility functions for Team components
 */

import { resolveScrapedImageUrl } from '../../../utils/scraped-image-url';

export function getTeamMemberImageUrl(
  imageUrl?: string,
  _index: number = 0
): string | undefined {
  return resolveScrapedImageUrl(imageUrl, 'below');
}

