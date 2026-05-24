/**
 * Utility functions for Contact components
 */

import type { FormField, EnquiryFormConfig } from '../types';
import { resolveScrapedImageUrl } from '../../../utils/scraped-image-url';

/** Returns contact image URL when scraped; no Unsplash fallback. */
export function getContactImageUrl(imageUrl?: string): string | undefined {
  return resolveScrapedImageUrl(imageUrl, 'below');
}

/**
 * Returns default form fields if enquiryFormConfig not provided
 */
export function getDefaultFormFields(): FormField[] {
  return [
    {
      id: 'name',
      name: 'name',
      type: 'text',
      label: 'Full Name',
      required: true,
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      name: 'email',
      type: 'email',
      label: 'Email Address',
      required: true,
      placeholder: 'your@email.com',
    },
    {
      id: 'phone',
      name: 'phone',
      type: 'tel',
      label: 'Phone Number',
      required: false,
      placeholder: '07700 123456',
    },
    {
      id: 'message',
      name: 'message',
      type: 'textarea',
      label: 'Project Details',
      required: true,
      placeholder: 'Tell us about your project or requirements...',
    },
  ];
}

/**
 * Returns default enquiry form config
 */
export function getDefaultEnquiryFormConfig(): EnquiryFormConfig {
  return {
    fields: getDefaultFormFields(),
    submitButtonLabel: 'Get Free Quote',
  };
}

/**
 * Returns tel: URL for phone numbers (call) - preserves + for international
 */
export function getTelUrl(phone?: string): string {
  if (!phone) return "#";
  const digits = phone.replace(/\D/g, "");
  const prefix = phone.includes("+") ? "+" : "";
  return `tel:${prefix}${digits}`;
}

/**
 * Formats phone number for display
 */
export function formatPhoneNumber(phone?: string): string {
  if (!phone) return '';
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  // Format UK numbers (11 digits starting with 0)
  if (digits.length === 11 && digits.startsWith('0')) {
    return `${digits.slice(0, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  // Return as-is if not UK format
  return phone;
}

/**
 * Returns style configuration based on styleFamily
 */
export function getStyleConfig(styleFamily: string) {
  switch (styleFamily) {
    case 'luxury-editorial':
      return {
        borderStyle: '1px solid var(--strokeSoft)',
        borderRadius: 'var(--radius-lg)',
        accentWeight: 300,
        spacing: 'minimal',
        formStyle: 'subtle',
      };
    case 'modern-professional':
      return {
        borderStyle: '2px solid var(--stroke)',
        borderRadius: 'var(--radius-md)',
        accentWeight: 600,
        spacing: 'balanced',
        formStyle: 'professional',
      };
    case 'bold-commercial':
      return {
        borderStyle: '2px solid var(--stroke)',
        borderRadius: 'var(--radius-md)',
        accentWeight: 700,
        spacing: 'comfortable',
        formStyle: 'bold',
      };
    case 'rugged-industrial':
      return {
        borderStyle: '3px solid var(--stroke)',
        borderRadius: 'var(--radius-sm)',
        accentWeight: 700,
        spacing: 'comfortable',
        formStyle: 'bold',
      };
    default:
      return {
        borderStyle: '1px solid var(--stroke)',
        borderRadius: 'var(--radius-md)',
        accentWeight: 600,
        spacing: 'comfortable',
        formStyle: 'soft',
      };
  }
}

