/**
 * Hook to extract and normalize accreditations data from siteData
 */

import type { AccreditationsData } from "../types";
import { sanitizeImageUrl } from "../../../utils/image-url";

export function useAccreditationsData(siteData: any): AccreditationsData {
  const accreditations = (siteData.accreditations || []).map(
    (item: any, index: number) => ({
      id: item.id || `acc-${index}`,
      logoUrl: sanitizeImageUrl(
        item.logoUrl || item.logo_url || item.imageUrl || item.image_url || ""
      ),
      name: item.name || "",
      link: item.link || "",
    }),
  );

  const typography = {
    h1: siteData.typographyH1 || {
      size: "56px",
      weight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
    },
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
    bodyLarge: siteData.typographyBodyLarge || {
      size: "18px",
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

  const spacing = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };

  const validSpeeds = ["slow", "mid", "fast"] as const;
  const speed = siteData.accreditationsAnimationSpeed;
  const accreditationsAnimationSpeed = validSpeeds.includes(speed)
    ? speed
    : "mid";
  const accreditationsMarqueeDuration =
    accreditationsAnimationSpeed === "slow"
      ? "24s"
      : accreditationsAnimationSpeed === "fast"
        ? "5s"
        : "15s";

  // Debug: verify animation speed is read and applied (dev only)
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.log("[useAccreditationsData] accreditationsAnimationSpeed", {
      raw: speed,
      normalized: accreditationsAnimationSpeed,
      duration: accreditationsMarqueeDuration,
    });
  }

  return {
    accreditations,
    accreditationsSectionTitle:
      siteData.accreditationsSectionTitle || "Our Accreditations",
    accreditationsSectionSubtitle:
      siteData.accreditationsSectionSubtitle || "TRUSTED BY",
    accreditationsAnimationEnabled:
      siteData.accreditationsAnimationEnabled !== false,
    accreditationsAnimationSpeed,
    accreditationsMarqueeDuration,
    typography,
    spacing,
  };
}
