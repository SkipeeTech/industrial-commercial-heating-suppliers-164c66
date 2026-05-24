/**
 * Hook to extract booking configuration from siteData
 */

export interface BookingData {
  isEnabled: boolean;
  websiteId?: string;
  apiBaseUrl: string;
  bookingMode: 'instant' | 'request';
  serviceCategories?: string[];
  /** Show "Other" option in service dropdown so customer can describe; default true. Business can turn off. */
  showOtherService?: boolean;
}

export function useBookingData(siteData: any): BookingData {
  const isEnabled = siteData.features?.booking?.enabled === true;
  const websiteId = siteData.websiteId;
  const apiBaseUrl = siteData.apiBaseUrl || 'https://sites.skipee.co.uk';
  const bookingMode = siteData.features?.booking?.booking_mode || 'request';
  const showOtherService = siteData.features?.booking?.show_other_service !== false;

  // Extract service categories from services array if available
  const serviceCategories = siteData.services?.map((service: any) =>
    typeof service === 'string' ? service : service.name
  ) || [];

  return {
    isEnabled,
    websiteId,
    apiBaseUrl,
    bookingMode,
    serviceCategories,
    showOtherService,
  };
}
