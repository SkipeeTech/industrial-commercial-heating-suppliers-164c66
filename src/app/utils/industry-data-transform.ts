import type { VariantConfig as Config } from "@/app/types/variant-config";
import { getIndustryIcons } from "@/app/utils/industry-icons";

/**
 * Transforms siteData format to industryData format expected by components
 * This is template-specific data transformation logic
 */
export function transformSiteDataToIndustryData(
  siteData: any,
  config: Config
): any {
  if (siteData && siteData.businessName) {
    const iconNames = getIndustryIcons(siteData.businessName);
    return {
      businessName: siteData.businessName,
      subtitle: siteData.location || "Services",
      icon: iconNames.badge,
      services: (siteData.serviceChips || []).map(
        (chip: string, i: number) => ({
          icon: iconNames.primary[i % iconNames.primary.length],
          name: chip,
          desc: `Professional ${chip.toLowerCase()} services`,
        })
      ),
      headline:
        siteData.tagline || `${siteData.businessName}\nProfessional Services`,
      subhead: siteData.tagline || `Quality service you can trust`,
      manifesto:
        siteData.tagline || `Excellence is not a feature—it is the foundation.`,
      cta1: siteData.ctaText || "Get Free Quote",
      cta2: "Learn More",
      trustItems: [
        "Licensed & Insured",
        "Fast Response",
        "Transparent Pricing",
      ],
      icons: iconNames,
    };
  }
  return null;
}
