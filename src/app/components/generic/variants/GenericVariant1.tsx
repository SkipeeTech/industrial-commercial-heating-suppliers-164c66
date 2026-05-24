/**
 * VARIANT 1: Split Layout (Variant 2 from sections_variants)
 * White background, 2-column grid with image left, content right
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { GenericInlineImages } from "../components/GenericInlineImages";
import { GenericVideoEmbed } from "../components/GenericVideoEmbed";
import { FacebookWatchVideoTile } from "../components/FacebookWatchVideoTile";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";

const OUTLINE_CTA_CLASS =
  "inline-block cursor-pointer rounded-sm border-2 border-[#e0855d] bg-transparent px-6 py-2.5 text-base font-semibold text-[#e0855d] no-underline transition-colors hover:bg-[#e0855d]/10 md:px-8 md:py-3";

const SOLID_CTA_CLASS =
  "inline-block cursor-pointer rounded-md border-0 px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4";

export function GenericVariant1({ section, anchorId, onCtaClick, onFallbackCtaClick }: GenericVariantProps) {
  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const watchUrl = section.mediaWatchUrl?.trim();
  const embedUrl = section.mediaEmbedUrl?.trim();
  const isIntroSplit = section.layout === "intro-video-split";
  const hasSplitMedia = isIntroSplit
    ? Boolean(watchUrl || embedUrl)
    : Boolean(bgUrl || watchUrl || embedUrl);
  const showCta = !section.hideCta;
  const useOutlineCta = section.ctaStyle === "outline" || isIntroSplit;

  const mediaColumn = watchUrl ? (
    <div className={`overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl ${isIntroSplit ? "order-2" : "order-1"}`}>
      <FacebookWatchVideoTile watchUrl={watchUrl} posterUrl={bgUrl || undefined} />
    </div>
  ) : embedUrl ? (
    <div className={isIntroSplit ? "order-2" : "order-1"}>
      <div className={`overflow-hidden shadow-lg ${isIntroSplit ? "aspect-video rounded-sm" : "aspect-[4/3] rounded-none border-2 border-[var(--accent)] shadow-xl"}`}>
        <GenericVideoEmbed embedUrl={embedUrl} fillContainer />
      </div>
    </div>
  ) : !isIntroSplit && bgUrl ? (
    <div className={isIntroSplit ? "order-2" : "order-1"}>
      <div className="aspect-[4/3] overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl">
        <img
          src={bgUrl}
          alt=""
          className="block h-full w-full min-w-0 object-cover object-center"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  ) : null;

  const ctaClass = useOutlineCta ? OUTLINE_CTA_CLASS : `${SOLID_CTA_CLASS} bg-[var(--accent)]`;

  const ctaNode = showCta ? (
    section.ctaType && typeof onCtaClick === "function" ? (
      <button type="button" onClick={() => onCtaClick(section)} className={ctaClass}>
        {section.ctaText}
      </button>
    ) : useHashFallback ? (
      <button type="button" onClick={() => onFallbackCtaClick?.(section)} className={ctaClass}>
        {section.ctaText}
      </button>
    ) : (
      <a
        href={section.ctaLink || "#"}
        {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={ctaClass}
      >
        {section.ctaText}
      </a>
    )
  ) : null;

  return (
    <section
      id={anchorId}
      className={`w-full py-8 md:py-10 ${isIntroSplit ? "mb-12 bg-white md:mb-16" : "mb-24 md:mb-32 lg:mb-40"}`}
      style={{ backgroundColor: isIntroSplit ? "#ffffff" : "var(--bg)" }}
    >
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
        <div
          className={`grid items-center gap-8 md:gap-12 ${
            hasSplitMedia ? (isIntroSplit ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : "lg:grid-cols-2") : ""
          }`}
        >
          {isIntroSplit ? mediaColumn : null}
          <div className={hasSplitMedia ? (isIntroSplit ? "order-1 text-left" : "order-2") : ""}>
            {section.eyebrow?.trim() ? (
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#2e6333] md:text-base">
                {section.eyebrow}
              </p>
            ) : null}
            <h2
              className={`${SECTION_MAIN_TITLE_CLASS} mb-6 ${
                isIntroSplit ? "text-left uppercase text-[#2e6333]" : ""
              }`}
            >
              {section.title}
            </h2>
            <GenericDescription
              description={section.description}
              className={`text-lg leading-relaxed opacity-90 ${
                isIntroSplit ? "mb-8 text-left text-[var(--text)]" : "mb-8 text-[var(--text)]"
              }`}
            />
            {Array.isArray(section.inlineImages) && section.inlineImages.length > 0 ? (
              <GenericInlineImages images={section.inlineImages} className="mb-8" />
            ) : null}
            {ctaNode}
          </div>
          {!isIntroSplit ? mediaColumn : null}
        </div>
      </div>
    </section>
  );
}
