/**
 * Lightweight sRGB luminance helpers for choosing readable foreground on solid fills.
 */

function parseRgbTriplet(input: string): [number, number, number] | null {
  const s = input.trim();
  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6 || hex.length === 8) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    return null;
  }
  const m = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) {
    return [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  return null;
}

/** Relative luminance in [0, 1] (sRGB). */
function relativeLuminance(rgb: [number, number, number]): number {
  const linear = rgb.map((c) => {
    const x = Math.min(255, Math.max(0, c)) / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

/**
 * True when the CSS color reads as "light" — use dark foreground on top for contrast.
 * Unknown / unparseable colors return false (prefer light-on-dark convention like white text).
 */
export function isRelativelyLightColor(cssColor: string): boolean {
  const rgb = parseRgbTriplet(cssColor);
  if (!rgb || rgb.some((n) => Number.isNaN(n))) return false;
  return relativeLuminance(rgb) > 0.62;
}

/** Readable label color on a solid accent / primary button fill. */
export function textColorOnSolidFill(backgroundCssColor: string): string {
  return isRelativelyLightColor(backgroundCssColor) ? "#0f172a" : "#ffffff";
}
