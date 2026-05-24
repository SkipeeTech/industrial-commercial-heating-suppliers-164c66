import type { SpacingTokens, TypographyTokens } from "../hero/types";

/** Subtle elevation (small cards, controls) — uses theme text, not slate hex. */
export const guidedFlowShadowSmClass =
  "shadow-[0_1px_2px_color-mix(in_srgb,var(--text)_12%,transparent)]";

/** Medium lift (asides, panels). */
export const guidedFlowShadowMdClass =
  "shadow-[0_12px_32px_color-mix(in_srgb,var(--text)_8%,transparent)]";

/** Sticky footer upward shadow — accent-tinted. */
export const guidedFlowShadowFooterUpClass =
  "shadow-[0_-12px_32px_color-mix(in_srgb,var(--accent)_10%,transparent)]";

/** Main guided-flow inner card — text depth + soft accent bloom. */
export const guidedFlowShadowMainShellClass =
  "shadow-[0_4px_14px_color-mix(in_srgb,var(--text)_7%,transparent),0_22px_56px_-12px_color-mix(in_srgb,var(--accent)_14%,transparent)]";

/** Scroll panel used inside several stages (border + sm elevation). */
export const guidedFlowStageScrollPanelClass = [
  "min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable] rounded-xl border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] px-4 py-4 sm:px-6 sm:py-6 md:px-7 md:py-7 [-webkit-overflow-scrolling:touch]",
  guidedFlowShadowSmClass,
].join(" ");

/** Inline error / submit failure callout (theme destructive). */
export const guidedFlowDestructiveCalloutClass =
  "rounded-lg border border-[color-mix(in_srgb,var(--destructive)_35%,var(--stroke))] bg-[color-mix(in_srgb,var(--destructive)_10%,var(--surface))] p-4 text-sm font-[family-name:var(--font-family)] text-[var(--destructive)]";

/** Outer shell for scroll + footer guided-flow stages (taller than legacy 28rem cap). */
export const guidedFlowStageShellClass =
  "flex max-h-[min(88vh,40rem)] flex-col gap-3 min-h-0 p-1 sm:gap-4 sm:max-h-[min(88vh,48rem)] sm:p-1.5";

/** Glass sticky footer row shared across guided-flow stages. */
export const guidedFlowStageFooterClass = [
  "sticky bottom-0 z-[2] mt-auto flex flex-col-reverse gap-2 rounded-t-xl border-t border-[color-mix(in_srgb,var(--stroke)_55%,transparent)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] px-5 py-4 backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--surface)_78%,transparent)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4 md:px-7 md:py-5",
  guidedFlowShadowFooterUpClass,
].join(" ");

/** Scroll-only region when the stage has no split footer (e.g. review). */
export const guidedFlowStageScrollOnlyClass =
  "max-h-[min(88vh,40rem)] min-h-0 overflow-y-auto [-webkit-overflow-scrolling:touch] sm:max-h-[min(88vh,48rem)]";

/**
 * Content below the progress row. Keep this container unscaled so stage transitions
 * do not visually "shrink" while transform/opacity animation runs.
 */
export const guidedFlowStageBelowProgressScaleClass =
  "w-full";

/** In-panel step title — same scale as intent option cards ([`IntentChooser`](./IntentChooser.tsx)). */
export const guidedFlowStepTitleClass =
  "text-[0.9375rem] font-bold font-[family-name:var(--font-family)] leading-snug text-[var(--text)] sm:text-base sm:leading-tight md:text-[1.05rem]";

/** Helper / subtitle under step titles — matches intent card description line. */
export const guidedFlowStepSubtitleClass =
  "text-[0.6875rem] font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_75%,var(--bg))] sm:text-xs sm:leading-snug md:text-sm";

/** Back (ghost) seek — use with `Button` variant="ghost" or native `<button>`. */
export const guidedFlowSeekBackClass =
  "inline-flex w-full cursor-pointer items-center justify-center !border-0 !bg-transparent py-2 !text-sm !font-medium font-[family-name:var(--font-family)] !text-[color-mix(in_srgb,var(--accent)_88%,var(--text))] shadow-none transition-colors hover:!text-[var(--accent)] sm:w-auto sm:!justify-start";

/** Primary forward seek — use with `Button` variant="primary" or native `<button>` + accent background. */
export const guidedFlowSeekPrimaryClass =
  "inline-flex w-full max-w-full cursor-pointer items-center justify-center gap-2 whitespace-normal text-center !rounded-lg !px-4 !py-2 !text-sm !font-semibold font-[family-name:var(--font-family)] !text-[var(--surface)] shadow-[0_6px_16px_-10px_color-mix(in_srgb,var(--accent)_42%,transparent)] transition-[transform,box-shadow,filter] hover:brightness-[1.01] sm:w-auto sm:shrink-0 sm:min-w-[10.5rem]";

/** Outline secondary CTA in seek rows (e.g. review secondary actions). */
export const guidedFlowSeekSecondaryOutlineClass = [
  "inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-[color-mix(in_srgb,var(--stroke)_80%,transparent)] bg-[var(--surface)] px-4 py-2.5 text-base font-semibold font-[family-name:var(--font-family)] text-[var(--text)] sm:w-auto",
  guidedFlowShadowSmClass,
].join(" ");

export function getTypography(siteData: any): TypographyTokens {
  return {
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
}

export function getSpacing(siteData: any): SpacingTokens {
  return {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };
}
