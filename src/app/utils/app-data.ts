/**
 * App data utility
 * Loads siteData (single source of truth) and prepares CSS variables
 */

import { siteData as importedSiteData } from "@/config/siteData";
import { generateCSSVariablesFromSiteData } from "@/app/utils/css-variables";

export interface AppData {
  siteData: any;
  styleVars: React.CSSProperties;
}

/**
 * Load and prepare all app data
 * siteData is now the single source of truth for all rendering
 */
export function prepareAppData(): AppData {
  const isDev = process.env.NODE_ENV === "development";
  try {
    if (isDev) {
      console.log("[APP_DATA] 🚀 prepareAppData() called");
    }

    // Use direct import (works in Vite/browser)
    // ES6 imports are hoisted, so if this fails, it fails at module load time
    let siteData;
    try {
      siteData = importedSiteData;
      if (isDev) {
        console.log("[APP_DATA] ✅ siteData imported successfully");
      }
    } catch (importError) {
      console.error("[APP_DATA] ❌ Failed to import siteData:", importError);
      throw importError;
    }

    if (isDev) {
      console.log("[APP_DATA] ✅ siteData loaded via direct import");
      console.log("[APP_DATA] 📦 siteData loaded:", {
        exists: !!siteData,
        businessName: siteData?.businessName,
        hasSectionIndices: !!siteData?.sectionIndices,
        hasDesignTokens: {
          backgroundColor: !!siteData?.backgroundColor,
          textColor: !!siteData?.textColor,
          fontFamily: !!siteData?.fontFamily,
          primaryColor: !!siteData?.primaryColor,
        },
      });
    }

    if (!siteData) {
      if (isDev) {
        console.warn("[APP_DATA] ⚠️ siteData not found, using minimal defaults");
      }
      // Return minimal defaults if siteData not available
      return {
        siteData: {
          businessName: "Your Business",
          primaryColor: "#3b82f6",
          secondaryColor: "#60a5fa",
          sectionIndices: {
            nav: 0,
            hero: 0,
            about: 0,
            services: 0,
            contact: 0,
            footer: 0,
          },
          microVariations: {
            textAlign: "left",
            ctaOrder: "primary-secondary",
            accentPosition: "top",
            mediaPosition: "left",
            emphasis: "balanced",
            imageLayout: "single",
          },
          designTokens: {
            backgroundColor: "#ffffff",
            textColor: "#0f172a",
            fontWeight: 400,
            fontFamily: "Inter",
            primaryColor: "#3b82f6",
            secondaryColor: "#60a5fa",
          },
        },
        styleVars: {},
      };
    }

    // Generate CSS variables from siteData design tokens
    if (isDev) {
      console.log("[APP_DATA] 🎨 Generating CSS variables...");
    }
    let styleVars;
    try {
      styleVars = generateCSSVariablesFromSiteData(siteData);
      if (isDev) {
        console.log("[APP_DATA] ✅ CSS variables generated successfully");
        console.log(
          "[APP_DATA] 📊 CSS variables count:",
          Object.keys(styleVars).length
        );
      }
    } catch (cssError) {
      console.error(
        "[APP_DATA] ❌ Failed to generate CSS variables:",
        cssError
      );
      console.error("[APP_DATA] ❌ CSS Error details:", {
        message:
          cssError instanceof Error ? cssError.message : String(cssError),
        stack: cssError instanceof Error ? cssError.stack : undefined,
      });
      // Return empty styleVars on error
      styleVars = {};
    }

    if (isDev) {
      console.log("[APP_DATA] ✅ prepareAppData() completed successfully");
    }
    return {
      siteData,
      styleVars,
    };
  } catch (error) {
    console.error("[APP_DATA] ❌ CRITICAL ERROR in prepareAppData():", error);
    console.error("[APP_DATA] ❌ Error details:", {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : undefined,
    });
    // Return minimal safe defaults on error
    return {
      siteData: {
        businessName: "Your Business",
        primaryColor: "#3b82f6",
        secondaryColor: "#60a5fa",
        sectionIndices: {
          nav: 0,
          hero: 0,
          about: 0,
          services: 0,
          contact: 0,
          footer: 0,
        },
        microVariations: {
          textAlign: "left",
          ctaOrder: "primary-secondary",
          accentPosition: "top",
          mediaPosition: "left",
          emphasis: "balanced",
          imageLayout: "single",
        },
        designTokens: {
          backgroundColor: "#ffffff",
          textColor: "#0f172a",
          fontWeight: 400,
          fontFamily: "Inter",
          primaryColor: "#3b82f6",
          secondaryColor: "#60a5fa",
        },
      },
      styleVars: {},
    };
  }
}
