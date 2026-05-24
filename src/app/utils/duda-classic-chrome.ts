/** Locked chrome for Duda PIPE-nav sites — keep aligned with lib/scrapers/import-pipeline/duda-classic-chrome.ts */
export const DUDA_CLASSIC_NAV_CHROME = {
  topBarBackground: "#2e6333",
  mainBarBackground: "#00401a",
  textColor: "#ffffff",
} as const;

export type DudaNavChrome = {
  topBarBackground: string;
  mainBarBackground: string;
  textColor: string;
};

function isLightHex(hex?: string): boolean {
  if (!hex?.trim()) return false;
  const raw = hex.trim();
  if (/^#(?:fff(?:fff)?|ffffff|fefefe|f5f5f5|eeeeee|e0e0e0|dddddd|cccccc)/i.test(raw)) {
    return true;
  }
  const h = raw.replace(/^#/, "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h.slice(0, 6);
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return false;
  return r + g + b > 620;
}

function isDarkHex(hex?: string): boolean {
  if (!hex?.trim()) return false;
  const h = hex.trim().replace(/^#/, "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h.slice(0, 6);
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return false;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

export function resolveDudaNavChrome(
  extracted?: Partial<DudaNavChrome> | null,
  brandDark?: string
): DudaNavChrome {
  const top = extracted?.topBarBackground?.trim();
  const main = extracted?.mainBarBackground?.trim();
  const brand = brandDark?.trim();
  const brandFallback =
    brand && !isLightHex(brand) && isDarkHex(brand) ? brand : undefined;
  return {
    topBarBackground:
      top && !isLightHex(top)
        ? top
        : brandFallback || DUDA_CLASSIC_NAV_CHROME.topBarBackground,
    mainBarBackground:
      main && !isLightHex(main)
        ? main
        : brandFallback || DUDA_CLASSIC_NAV_CHROME.mainBarBackground,
    textColor: extracted?.textColor?.trim() || DUDA_CLASSIC_NAV_CHROME.textColor,
  };
}

export function isDudaClassicSite(siteData: {
  navStyle?: string;
  navHeaderOverContent?: boolean;
}): boolean {
  return siteData.navStyle === "duda-classic" || siteData.navHeaderOverContent === true;
}
