/**
 * Hook to extract and normalize nav data from siteData
 */

import { getIndustryIcons } from "@/app/utils/industry-icons";
import { getHomePathFromSiteData } from "../../../utils/page-utils";
import { sanitizeImageUrl } from "../../../utils/image-url";
import type { NavData, TypographyTokens, SpacingTokens } from "../types";

export function useNavData(siteData: any): NavData {
  // Get page mode (default to 'single' for backward compatibility)
  const pageMode = siteData.pageMode || "single";

  // Get icon component (fallback if logoUrl not available)
  const iconNames = getIndustryIcons(siteData.businessName || "");
  const BadgeIcon = iconNames.badge;

  // Extract business information
  const businessName = siteData.businessName || "Your Business";
  const logoUrl = sanitizeImageUrl(siteData.logoUrl || "");
  const subtitle = siteData.location || siteData.subtitle || "";
  const navCta = siteData.navCta && typeof siteData.navCta === "object"
    ? {
        label: siteData.navCta.label ?? siteData.cta1 ?? siteData.ctaText ?? "Get Free Quote",
        type: siteData.navCta.type,
        target: siteData.navCta.target,
      }
    : null;
  const cta1 = navCta?.label ?? siteData.cta1 ?? siteData.ctaText ?? "Get Free Quote";
  const parsePhones = (): string[] => {
    if (Array.isArray(siteData.phoneNumbers)) {
      const fromArr = siteData.phoneNumbers.filter(
        (p: unknown) => typeof p === "string" && p.trim()
      ) as string[];
      if (fromArr.length > 0) return fromArr;
    }
    const bd = siteData.businessDetails as { phoneNumbers?: string[] } | undefined;
    if (Array.isArray(bd?.phoneNumbers) && bd.phoneNumbers.length > 0) {
      return bd.phoneNumbers.filter((p) => p?.trim());
    }
    const single = String(siteData.phoneNumber || "").trim();
    if (!single) return [];
    if (/\s+or\s+/i.test(single)) {
      return single.split(/\s+or\s+/i).map((p) => p.trim()).filter(Boolean);
    }
    const m0800 = single.match(/^(.*?)(0800\s?\d{3}\s?\d{4})\s*$/);
    if (m0800) {
      return [m0800[1].trim(), m0800[2].trim()].filter(Boolean);
    }
    return [single];
  };
  const phoneNumbers = parsePhones();
  const phoneNumber = phoneNumbers[0] || "";

  // Extract typography tokens
  const typography: TypographyTokens = {
    h2: siteData.typographyH2 || {
      size: "48px",
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    h3: siteData.typographyH3 || {
      size: "32px",
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: "0em",
    },
    h4: siteData.typographyH4 || {
      size: "24px",
      weight: 600,
      lineHeight: 1.4,
      letterSpacing: "0em",
    },
    body: siteData.typographyBody || {
      size: "16px",
      weight: 400,
      lineHeight: 1.6,
    },
    label: siteData.typographyLabel || {
      size: "13px",
      weight: 600,
      letterSpacing: "0.05em",
      transform: "uppercase",
    },
  };

  // Extract spacing tokens
  const spacing: SpacingTokens = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
  };

  return {
    businessName,
    logoUrl,
    subtitle,
    phoneNumber,
    phoneNumbers,
    cta1,
    navCta,
    pageMode,
    homePath: getHomePathFromSiteData(siteData),
    iconNames: {
      badge: BadgeIcon,
    },
    typography,
    spacing,
  };
}

