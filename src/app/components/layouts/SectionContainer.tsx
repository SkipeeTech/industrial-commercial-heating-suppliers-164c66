import React from "react";
import { cn } from "../ui/utils";
import { CONTENT_PADDING_X } from "./constants";
import type { SectionLayoutTokens } from "./getSectionLayoutTokens";
import { hasSiteLayout } from "../../layout/resolve-section-layout";

type SectionDensity = "compact" | "default" | "spacious";

interface SectionContainerProps {
  siteData: any;
  children: React.ReactNode;
  id?: string;
  className?: string;
  maxWidth?: string;
  background?: string;
  style?: React.CSSProperties;
  density?: SectionDensity;
  marginBottom?: boolean | string;
  paddingClass?: string;
  contentPaddingClass?: string;
  /** CMS layout tokens — inner horizontal inset only; outer Y/gap via layout-runtime-styles. */
  layout?: SectionLayoutTokens | null;
  innerClassName?: string;
  /** Stretch section + inner to fill a flex parent (e.g. full-viewport hero). */
  fillParent?: boolean;
}

export function SectionContainer({
  siteData,
  children,
  id,
  className,
  maxWidth,
  background = "transparent",
  style,
  density = "default",
  marginBottom = true,
  paddingClass,
  contentPaddingClass,
  layout,
  innerClassName,
  fillParent = false,
}: SectionContainerProps) {
  const densityClasses: Record<SectionDensity, string> = {
    compact: "py-8 md:py-10",
    default: "py-12 md:py-16",
    spacious: "py-16 md:py-20",
  };

  const widthClasses = maxWidth
    ? maxWidth.includes("px") || maxWidth.includes("rem")
      ? `max-w-[${maxWidth}]`
      : maxWidth
    : "max-w-6xl";

  const isCssValue =
    background &&
    background !== "transparent" &&
    (background.startsWith("var(") ||
      background.startsWith("#") ||
      background.startsWith("rgb"));
  const sectionStyle = isCssValue ? { background } : undefined;
  const sectionClassName = isCssValue
    ? "w-full"
    : `w-full ${background === "transparent" ? "" : background}`;

  const useLayoutInnerX = !!layout && hasSiteLayout(siteData);
  const tokenContainerXDesktop = layout?.containerPaddingXDesktopPx ?? 0;

  const containerXBase = Math.round(tokenContainerXDesktop * 0.2);
  const containerXSm = Math.round(tokenContainerXDesktop * 0.3);
  const containerXMd = Math.round(tokenContainerXDesktop * 0.5);
  const containerXLg = Math.round(tokenContainerXDesktop * 1);

  const marginClass = useLayoutInnerX
    ? ""
    : marginBottom === false
      ? ""
      : typeof marginBottom === "string"
        ? marginBottom
        : "mb-24 md:mb-32 lg:mb-40";

  const tokenInnerVars = useLayoutInnerX
    ? ({
        ["--sk-container-x-base" as any]: `${containerXBase}px`,
        ["--sk-container-x-sm" as any]: `${containerXSm}px`,
        ["--sk-container-x-md" as any]: `${containerXMd}px`,
        ["--sk-container-x-lg" as any]: `${containerXLg}px`,
      } as React.CSSProperties)
    : undefined;

  return (
    <>
      <section
        id={id}
        className={cn(
          sectionClassName,
          marginClass,
          fillParent && "flex min-h-0 flex-1 flex-col",
          className,
        )}
        style={{ ...style, ...sectionStyle }}
        data-skipee-section-outer={useLayoutInnerX ? "true" : undefined}
      >
        <div
          className={cn(
            "mx-auto w-full lg:max-w-none",
            widthClasses,
            useLayoutInnerX ? undefined : contentPaddingClass ?? CONTENT_PADDING_X,
            useLayoutInnerX ? undefined : paddingClass ?? densityClasses[density],
            fillParent && "flex min-h-0 flex-1 flex-col justify-center",
            innerClassName,
          )}
          style={tokenInnerVars}
          data-skipee-section-inner={useLayoutInnerX ? "true" : undefined}
        >
          {children}
        </div>
      </section>

      {useLayoutInnerX ? (
        <style>{`
          [data-skipee-section-inner="true"] {
            padding-left: var(--sk-container-x-base);
            padding-right: var(--sk-container-x-base);
          }
          @media (min-width: 640px) {
            [data-skipee-section-inner="true"] {
              padding-left: var(--sk-container-x-sm);
              padding-right: var(--sk-container-x-sm);
            }
          }
          @media (min-width: 768px) {
            [data-skipee-section-inner="true"] {
              padding-left: var(--sk-container-x-md);
              padding-right: var(--sk-container-x-md);
            }
          }
          @media (min-width: 1024px) {
            [data-skipee-section-inner="true"] {
              padding-left: var(--sk-container-x-lg);
              padding-right: var(--sk-container-x-lg);
            }
          }
        `}</style>
      ) : null}
    </>
  );
}
