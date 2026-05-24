/**
 * Shared logo component for navigation
 * Handles logo URL vs icon fallback with responsive sizing
 */

import React from "react";
import { cn } from "../../ui/utils";
import {
  NAV_ELEMENT_SCALE,
  NAV_LOGO_BASE_HEIGHT_PX,
  NAV_LOGO_BASE_WIDTH_PX,
} from "../constants";

interface NavLogoProps {
  logoUrl: string;
  businessName: string;
  BadgeIcon: any;
  size: number;
  containerSize?: number;
  /** Height of the logo container (keeps navbar row height compact). */
  containerHeight?: number;
  /** Width of the logo image area (image can be wider without growing navbar). */
  imageWidth?: number;
  /** Merged onto the logo wrapper (e.g. size transitions when nav compacts). */
  wrapperClassName?: string;
  wrapperStyle?: React.CSSProperties;
  showBackground?: boolean;
  backgroundSize?: number;
  iconSize?: number;
  borderRadius?: string;
}

export function NavLogo({
  logoUrl,
  businessName,
  BadgeIcon,
  size,
  containerSize,
  containerHeight,
  imageWidth,
  wrapperClassName,
  wrapperStyle,
  showBackground = false,
  backgroundSize,
  iconSize,
  borderRadius = "var(--radius-sm)",
}: NavLogoProps) {
  const finalContainerSize = containerSize ?? size;
  const finalIconSize = iconSize ?? size * 0.56;
  const logoHeight = containerHeight ?? finalContainerSize;
  const logoWidth = imageWidth ?? finalContainerSize;

  if (logoUrl) {
    return (
      <div
        className={cn("overflow-hidden", wrapperClassName)}
        style={{
          width: `var(--nav-logo-w, calc(${NAV_LOGO_BASE_WIDTH_PX}px * ${NAV_ELEMENT_SCALE}))`,
          height: `var(--nav-logo-h, calc(${NAV_LOGO_BASE_HEIGHT_PX}px * ${NAV_ELEMENT_SCALE}))`,
          ...wrapperStyle,
        }}
      >
        <img
          src={logoUrl}
          alt={businessName}
          className="h-full w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
    );
  }

  if (showBackground) {
    const bgSize = backgroundSize ?? finalContainerSize;
    return (
      <div
        className="flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)]"
        style={{ width: bgSize, height: bgSize }}
      >
        <BadgeIcon size={finalIconSize} className="text-white" />
      </div>
    );
  }

  return <BadgeIcon size={size} className="text-[var(--accent)]" />;
}
