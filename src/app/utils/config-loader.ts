/**
 * Config loader utility for variant-based-landing-page-template
 * Handles loading of variantConfig and siteData with proper ES6 imports
 *
 * Note: For local development, siteData is now loaded via direct import in app-data.ts
 * This utility is kept for async loading scenarios and variantConfig loading
 */

import type { VariantConfig } from "@/app/types/variant-config";

/**
 * Load variant config from generated config file
 * Falls back to null if config file doesn't exist (development mode)
 */
export async function loadVariantConfig(): Promise<VariantConfig | null> {
  try {
    // Use dynamic import for generated configs
    // Config files are generated in src/config/ during deployment
    const variantConfigModule = await import("@/config/variantConfig");
    if (variantConfigModule && variantConfigModule.variantConfig) {
      return variantConfigModule.variantConfig as VariantConfig;
    }
  } catch (e) {
    // Config file doesn't exist yet - will be generated during deployment
    if (process.env.NODE_ENV === "development") {
      console.warn("[CONFIG_LOADER] variantConfig not found, will use defaults");
    }
  }
  return null;
}

/**
 * Load site data from generated config file
 * Falls back to null if config file doesn't exist (development mode)
 */
export async function loadSiteData(): Promise<any | null> {
  try {
    // Use dynamic import for generated site data
    // Config files are generated in src/config/ during deployment
    const siteDataModule = await import("@/config/siteData");
    if (siteDataModule && siteDataModule.siteData) {
      return siteDataModule.siteData;
    }
  } catch (e) {
    // Site data file doesn't exist yet - will be generated during deployment
    if (process.env.NODE_ENV === "development") {
      console.warn("[CONFIG_LOADER] siteData not found, will use defaults");
    }
  }
  return null;
}

/**
 * Synchronous version for use in non-async contexts
 * DEPRECATED: Use direct import instead for Vite/browser compatibility
 * Kept for backward compatibility but not recommended
 */
export function loadVariantConfigSync(): VariantConfig | null {
  try {
    // @ts-ignore - Dynamic require for generated configs (may not work in browser)
    // Config files are generated in src/config/ during deployment
    const variantConfigModule = require("@/config/variantConfig");
    if (variantConfigModule && variantConfigModule.variantConfig) {
      return variantConfigModule.variantConfig as VariantConfig;
    }
  } catch (e) {
    // Config file doesn't exist yet - will be generated during deployment
    if (process.env.NODE_ENV === "development") {
      console.warn("[CONFIG_LOADER] variantConfig not found, will use defaults");
    }
  }
  return null;
}

/**
 * Synchronous version for use in non-async contexts
 * DEPRECATED: siteData is now loaded via direct import in app-data.ts
 * This function is kept for backward compatibility but should not be used
 * Use direct import: import { siteData } from "@/config/siteData"
 */
export function loadSiteDataSync(): any | null {
  if (process.env.NODE_ENV === "development") {
    console.warn(
      "[CONFIG_LOADER] ⚠️ loadSiteDataSync() is deprecated. Use direct import instead."
    );
    console.warn(
      "[CONFIG_LOADER] Example: import { siteData } from '@/config/siteData'"
    );
  }
  return null;
}
