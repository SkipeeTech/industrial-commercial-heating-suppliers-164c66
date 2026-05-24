/**
 * Type definitions for SliderImages component
 */

import type { TypographyTokens, SpacingTokens } from "../hero/types";

export interface SliderImageItem {
  id?: string;
  imageUrl?: string;
  mediaEmbedUrl?: string;
  mediaWatchUrl?: string;
  caption?: string;
  link?: string;
}

export interface SliderImagesData {
  sliderImages: SliderImageItem[];
  sliderImagesSectionTitle: string;
  sliderImagesSectionSubtitle: string;
  sliderImagesSectionDescription?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
}

export interface SliderImagesProps {
  siteData: any;
}

export interface SliderImagesVariantProps {
  siteData: any;
}
