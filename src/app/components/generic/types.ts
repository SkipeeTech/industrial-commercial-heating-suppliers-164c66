/**
 * Type definitions for Generic component system
 */

import type { SpacingTokens } from "../hero/types";

export interface GenericSectionItem {
  id?: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink?: string;
  /** When set, CTA uses type/target (scroll, booking, tel, external, email) instead of ctaLink. */
  ctaType?: string;
  ctaTarget?: string;
  backgroundImageUrl: string;
  variant?: number; // 0, 1, or 2 for 3 variants
  features?: Array<{ title: string; description?: string; iconKey?: string; align?: "left" | "right" }>;
  inlineImages?: string[];
  /** Labeled tiles (image + caption/link) for service grid sections. */
  inlineImageLabels?: Array<{
    imageUrl: string;
    label: string;
    description?: string;
    href?: string;
    ctaText?: string;
    highlighted?: boolean;
    iconKey?: string;
  }>;
  /** When true, do not render the section CTA (matches source pages without a button). */
  hideCta?: boolean;
  /** Accent icon grid (e.g. Duda home service tiles): no title, no per-tile buttons. */
  tileLayout?: "service-icon-grid" | "promo-cards" | "green-caption-tiles" | "training-link-grid" | "team-profile-grid";
  layout?: "centered-gallery-links" | "centered-feature-tiles" | "experience-radial" | "green-caption-tiles" | "intro-video-split" | "centered-text" | "duda-photo-grid" | "duda-stock-masonry";
  eyebrow?: string;
  ctaStyle?: "outline" | "solid";
  /** YouTube (or other) iframe embed URL for this section. */
  mediaEmbedUrl?: string;
  /** Facebook reel/watch page — poster tile + link (embed often blocked). */
  mediaWatchUrl?: string;
  pageId?: string; // Legacy single-page filter; prefer pageIds when assigning multiple pages
  pageIds?: string[]; // Optional: show on these page IDs only (e.g. ["home", "services"])
  insertAfterSectionId?: string; // Single-page: section ID after which to render (e.g. "hero"); empty = in default Generic block
}

export interface GenericData {
  // Generic sections array
  genericSections: GenericSectionItem[];

  spacing: SpacingTokens;

  // Variant Controls
  sectionIndices: {
    nav: number;
    hero: number;
    about: number;
    services: number;
    contact: number;
    footer: number;
  };
}

export interface GenericProps {
  siteData: any;
}

export interface GenericVariantProps {
  section: GenericSectionItem;
  anchorId?: string;
  Button?: any;
  /** When ctaType is set, called instead of using ctaLink. */
  onCtaClick?: (section: GenericSectionItem) => void;
  /** When ctaType is unset and ctaLink is a hash, smooth-scroll via shared offset (single-page). */
  onFallbackCtaClick?: (section: GenericSectionItem) => void;
}
