import {
  GLOBAL_LAYOUT_DEFAULTS,
  SECTION_DEFAULTS,
  type SectionSpacingKey,
} from "./section-defaults";

export type ResolvedSectionLayout = {
  sectionPaddingYDesktopPx: number;
  sectionGapYDesktopPx: number;
  containerPaddingXDesktopPx: number;
};

function toFiniteNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return undefined;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function hasSiteLayout(siteData: unknown): boolean {
  return Boolean(
    siteData &&
      typeof siteData === "object" &&
      (siteData as { layout?: unknown }).layout &&
      typeof (siteData as { layout?: unknown }).layout === "object"
  );
}

function sectionDefaults(sectionId: string) {
  const key = sectionId as SectionSpacingKey;
  return SECTION_DEFAULTS[key] ?? SECTION_DEFAULTS.generic;
}

export function resolveSectionLayout(
  sectionId: string,
  siteData: unknown
): ResolvedSectionLayout {
  const defaults = sectionDefaults(sectionId);
  const layout = hasSiteLayout(siteData)
    ? (siteData as { layout: Record<string, unknown> }).layout
    : null;

  if (!layout) {
    return {
      sectionPaddingYDesktopPx: defaults.paddingY,
      sectionGapYDesktopPx: defaults.gap,
      containerPaddingXDesktopPx: defaults.containerX,
    };
  }

  const overrides = (layout.sectionOverrides as Record<string, Record<string, unknown>> | undefined)?.[
    sectionId
  ];

  const rawPadding =
    toFiniteNumber(overrides?.sectionPaddingYDesktopPx) ??
    toFiniteNumber(layout.sectionPaddingYDesktopPx) ??
    defaults.paddingY;

  const rawGap =
    toFiniteNumber(overrides?.sectionGapYDesktopPx) ??
    toFiniteNumber(layout.sectionGapYDesktopPx) ??
    defaults.gap;

  const rawContainer =
    toFiniteNumber(overrides?.containerPaddingXDesktopPx) ??
    toFiniteNumber(layout.containerPaddingXDesktopPx) ??
    defaults.containerX;

  return {
    sectionPaddingYDesktopPx: clamp(rawPadding, 24, 220),
    sectionGapYDesktopPx: clamp(rawGap, 0, 260),
    containerPaddingXDesktopPx: clamp(rawContainer, 0, 220),
  };
}

export function resolveGlobalLayoutDefaults(): typeof GLOBAL_LAYOUT_DEFAULTS {
  return GLOBAL_LAYOUT_DEFAULTS;
}
