/**
 * Type definitions for Contact component system
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface FormField {
  id: string;
  name: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio";
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[]; // For select, radio, checkbox
}

export interface EnquiryFormConfig {
  fields: FormField[];
  submitButtonLabel: string;
}

export interface ContactInfo {
  phoneNumber?: string;
  email?: string;
  whatsappNumber?: string;
}

export interface ContactData {
  // Content
  contactSectionTitle: string;
  contactSectionSubtitle?: string;
  contactSectionDescription?: string;
  contactSectionCtaText?: string;
  contactSectionCtaType?: string;
  contactSectionCtaTarget?: string;

  // Contact Information
  phoneNumber?: string;
  email?: string;
  whatsappNumber?: string;
  businessAddress?: string;

  // Form Configuration
  enquiryFormConfig: EnquiryFormConfig;

  // Trust Signals
  trustItems: string[];

  // Icons
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };

  // Design Tokens
  typography: TypographyTokens;
  spacing: SpacingTokens;
  gridMaxWidth: string;

  // Variant Controls
  sectionIndices: {
    nav: number;
    hero: number;
    about: number;
    services: number;
    contact: number;
    footer: number;
  };

  // Style Adaptations
  microVariations: {
    textAlign: string;
    ctaOrder: string;
    accentPosition: string;
    mediaPosition: string;
    emphasis: string;
    imageLayout: string;
  };

  styleFamily: string;

  // API Configuration
  websiteId?: string;
  apiBaseUrl?: string;
}

export interface ContactProps {
  siteData: any;
  isFirstContentSection?: boolean;
}

export interface ContactVariantProps {
  siteData: any;
  isFirstContentSection?: boolean;
}
