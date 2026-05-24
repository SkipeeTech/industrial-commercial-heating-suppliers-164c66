/**
 * Loads the active `siteData.fontFamily` as a single Latin variable-font file via the
 * FontFace API with `display: "optional"` so the browser never swaps after first paint
 * (eliminates webfont CLS vs @fontsource CSS `font-display: swap`).
 */

import robotoLatin from "@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2?url";
import dmSansLatin from "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url";
import montserratLatin from "@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url";
import playfairLatin from "@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2?url";

type LatinFontDef = {
  family: string;
  url: string;
  weight: string;
};

const FONT_LATIN_OPTIONAL: Record<string, LatinFontDef> = {
  Roboto: {
    family: "Roboto Variable",
    url: robotoLatin,
    weight: "100 900",
  },
  "DM Sans": {
    family: "DM Sans Variable",
    url: dmSansLatin,
    weight: "100 1000",
  },
  Montserrat: {
    family: "Montserrat Variable",
    url: montserratLatin,
    weight: "100 900",
  },
  "Playfair Display": {
    family: "Playfair Display Variable",
    url: playfairLatin,
    weight: "400 900",
  },
};

function normalizeFontKey(raw: unknown): string {
  if (typeof raw !== "string") return "Roboto";
  const t = raw.trim();
  if (!t) return "Roboto";
  const lower = t.toLowerCase();
  if (lower === "roboto") return "Roboto";
  if (lower === "dm sans") return "DM Sans";
  if (lower === "montserrat") return "Montserrat";
  if (lower === "playfair display") return "Playfair Display";
  return t;
}

async function loadOptionalVariableFont(key: string): Promise<void> {
  const def = FONT_LATIN_OPTIONAL[key] ?? FONT_LATIN_OPTIONAL.Roboto;
  const src = `url(${def.url}) format('woff2-variations')`;
  const face = new FontFace(def.family, src, {
    style: "normal",
    weight: def.weight,
    display: "optional",
  });
  await face.load();
  document.fonts.add(face);
}

/** Fire-and-forget: registers optional-display variable font for Latin subset. */
export function prefetchSiteFontStyles(fontFamily?: string): void {
  const key = normalizeFontKey(fontFamily);
  void (async () => {
    try {
      await loadOptionalVariableFont(key);
    } catch (err) {
      console.warn(
        "[site-font-loader] Primary optional font failed, retrying Roboto",
        err
      );
      try {
        if (key !== "Roboto") {
          await loadOptionalVariableFont("Roboto");
        }
      } catch (fallbackErr) {
        console.error(
          "[site-font-loader] Roboto optional fallback also failed",
          fallbackErr
        );
      }
    }
  })();
}
