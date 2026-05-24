/**
 * Bullet list section — dispatches by variant.
 */

import React from "react";
import { BulletListVariant0 } from "./variants/BulletListVariant0";
import { BulletListVariant1 } from "./variants/BulletListVariant1";

export type BulletListItem = {
  label: string;
  description?: string;
};

export type BulletListSectionProps = {
  heading: string;
  items: BulletListItem[];
  inlineImages?: string[];
  body?: string;
  ctaText?: string;
  ctaLink?: string;
  anchorId?: string;
  variant?: number;
};

export function BulletListSection(props: BulletListSectionProps) {
  const variant = props.variant !== undefined ? props.variant % 2 : 0;
  if (variant === 1) {
    return <BulletListVariant1 {...props} />;
  }
  return <BulletListVariant0 {...props} />;
}
