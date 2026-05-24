/**
 * VARIANT 0: Hero-style with Background Image OR text + labeled tile row
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { GenericInlineImages } from "../components/GenericInlineImages";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";
import { GenericVideoEmbed } from "../components/GenericVideoEmbed";
import { GenericExperienceRadial } from "../components/GenericExperienceRadial";

export function GenericVariant0({
  section,
  anchorId,
  onCtaClick,
  onFallbackCtaClick,
}: GenericVariantProps) {
  const labeledTiles =
    Array.isArray(section.inlineImageLabels) && section.inlineImageLabels.length > 0
      ? section.inlineImageLabels
      : undefined;
  const hasTileRow = Boolean(labeledTiles?.length) || (section.inlineImages?.length ?? 0) > 0;
  const isServiceIconGrid = section.tileLayout === "service-icon-grid";
  const isCenteredGalleryLinks =
    section.layout === "centered-gallery-links" ||
    anchorId === "generic-home-gallery-links";
  const isCenteredFeatureTiles =
    section.layout === "centered-feature-tiles" ||
    anchorId === "generic-home-services";
  const isCenteredTextOnly = section.layout === "centered-text";
  const isExperienceRadial =
    section.layout === "experience-radial" || anchorId === "generic-home-experience";
  const isGreenCaptionTiles =
    section.layout === "green-caption-tiles" ||
    section.tileLayout === "green-caption-tiles" ||
    anchorId === "generic-home-caption-gallery";
  const isPromoCards = section.tileLayout === "promo-cards";
  const isVehicleCatalog =
    section.layout === "vehicle-catalog" || section.tileLayout === "vehicle-catalog";
  const isPhotoGrid = section.layout === "duda-photo-grid";
  const isStockMasonry =
    section.layout === "duda-stock-masonry" &&
    (section.inlineImageLabels?.length ?? 0) >= 4;
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const useTextTileLayout = hasTileRow && !bgUrl;
  const useCompactTextLayout = !bgUrl && !hasTileRow;
  const showTitle = Boolean(section.title?.trim());

  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const showCta = !section.hideCta;

  const ctaNode = showCta ? (
    section.ctaType && typeof onCtaClick === "function" ? (
      <button
        type="button"
        onClick={() => onCtaClick(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : useHashFallback ? (
      <button
        type="button"
        onClick={() => onFallbackCtaClick?.(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : (
      <a
        href={section.ctaLink || "#"}
        {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="inline-block rounded-md bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </a>
    )
  ) : null;

  if (isExperienceRadial) {
    return <GenericExperienceRadial section={section} anchorId={anchorId || "generic"} />;
  }

  if (isStockMasonry && section.inlineImageLabels?.length) {
    return (
      <section id={anchorId} className={`mb-8 w-full bg-white py-4 md:mb-10 md:py-6 ${CONTENT_PADDING_X}`}>
        <div className="mx-auto w-full max-w-[1280px] columns-2 gap-4 md:columns-3">
          {section.inlineImageLabels.map((item, i) => (
            <div
              key={`${item.imageUrl}-${i}`}
              className="relative mb-4 break-inside-avoid overflow-hidden bg-neutral-100"
            >
              <img
                src={item.imageUrl}
                alt=""
                className="block w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              {item.label?.trim() || item.description?.trim() ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/55 to-transparent px-3 pb-3 pt-10 text-white">
                  {item.label?.trim() ? (
                    <p className="m-0 text-sm font-bold leading-snug">{item.label}</p>
                  ) : null}
                  {item.description?.trim() ? (
                    <p className="m-0 mt-1 whitespace-pre-line text-xs leading-relaxed opacity-95">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (isVehicleCatalog && labeledTiles?.length) {
    return (
      <section
        id={anchorId}
        className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
      >
        <div className="mx-auto w-full max-w-6xl">
          {showTitle ? (
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-8 text-center text-[var(--text)]`}>
              {section.title}
            </h2>
          ) : null}
          <GenericInlineImages
            labels={labeledTiles}
            images={section.inlineImages}
            layout="vehicle-catalog"
            maxItems={12}
          />
        </div>
      </section>
    );
  }

  if (isPhotoGrid && ((section.inlineImages?.length ?? 0) >= 2 || (labeledTiles?.length ?? 0) >= 2)) {
    const isTrainingGrid = section.tileLayout === "training-link-grid";
    const isTeamGrid = section.tileLayout === "team-profile-grid";
    const tiles = labeledTiles ?? (section.inlineImages ?? []).map((url) => ({ imageUrl: url, label: "" }));

    return (
      <section id={anchorId} className={`mb-8 w-full bg-white py-8 md:mb-12 md:py-10 ${CONTENT_PADDING_X}`}>
        <div className="mx-auto w-full max-w-[1280px]">
          {showTitle ? (
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-left uppercase`}>{section.title}</h2>
          ) : null}
          {section.description?.trim() ? (
            <GenericDescription
              description={section.description}
              className="mb-6 max-w-3xl text-left text-base leading-relaxed text-[var(--text)]"
            />
          ) : null}
          {isTrainingGrid || isTeamGrid ? (
            <GenericInlineImages
              labels={tiles}
              layout={isTrainingGrid ? "training-link-grid" : "team-profile-grid"}
              maxItems={24}
            />
          ) : (
            <div className="grid grid-cols-2 gap-0 md:grid-cols-4">
              {tiles.map((item, i) => (
                <div key={`${item.imageUrl}-${i}`} className="aspect-square overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt=""
                    className="block h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (isGreenCaptionTiles && labeledTiles?.length) {
    const hasOverlayCopy = labeledTiles.some((t) => Boolean(t.description?.trim()));
    return (
      <section
        id={anchorId}
        className={`mb-0 w-full py-10 md:py-14 ${hasOverlayCopy ? "bg-[var(--bg)]" : "bg-[#00401a]"}`}
      >
        <div className={`mx-auto w-full max-w-6xl ${CONTENT_PADDING_X}`}>
          {showTitle && section.title?.trim() ? (
            <h2
              className={`${SECTION_MAIN_TITLE_CLASS} mb-8 text-center ${
                hasOverlayCopy ? "text-[var(--text)]" : "text-white"
              }`}
            >
              {section.title}
            </h2>
          ) : null}
          <GenericInlineImages
            labels={labeledTiles}
            images={section.inlineImages}
            layout="green-caption-tiles"
            maxItems={4}
          />
        </div>
      </section>
    );
  }

  if (isServiceIconGrid && useTextTileLayout) {
    return (
      <section
        id={anchorId}
        className={`mb-12 w-full bg-[var(--accent)] py-12 md:mb-16 md:py-14 ${CONTENT_PADDING_X}`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
          {showTitle ? (
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-8 text-center text-white`}>
              {section.title}
            </h2>
          ) : null}
          <GenericInlineImages
            labels={labeledTiles}
            images={section.inlineImages}
            layout="service-icon-grid"
            maxItems={8}
            className="w-full"
          />
        </div>
      </section>
    );
  }

  if (useTextTileLayout || useCompactTextLayout) {
    const hasSideVideo =
      Boolean(section.mediaEmbedUrl?.trim()) &&
      Boolean(section.description?.trim()) &&
      useCompactTextLayout &&
      !isCenteredTextOnly;
    const galleryLinkTiles =
      isCenteredGalleryLinks ||
      (labeledTiles &&
        labeledTiles.length >= 2 &&
        labeledTiles.some((t) => /broken handles|locks repaired|mist/i.test(t.label || "")));
    const centeredTiles =
      isCenteredGalleryLinks || isCenteredFeatureTiles || isCenteredTextOnly || galleryLinkTiles;

    return (
      <section
        id={anchorId}
        className={`mb-12 w-full py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X} ${
          isCenteredFeatureTiles && anchorId === "generic-home-services"
            ? "pt-16 md:pt-20"
            : ""
        } ${
          isPromoCards ? "-mt-20 bg-white pb-8 pt-0 md:-mt-28 md:pb-12" : "bg-[var(--bg)]"
        }`}
      >
        <div
          className={`mx-auto w-full max-w-[1280px] ${
            hasSideVideo
              ? "grid gap-8 md:grid-cols-2 md:items-start md:gap-10"
              : "flex flex-col items-center text-center"
          }`}
        >
          <div className={hasSideVideo ? "min-w-0 text-left" : "w-full"}>
            {showTitle ? (
              <h2
                className={`${SECTION_MAIN_TITLE_CLASS} mb-6 ${
                  hasSideVideo || isCenteredTextOnly
                    ? isCenteredTextOnly
                      ? "mx-auto max-w-3xl text-center"
                      : "text-left"
                    : "mx-auto max-w-4xl text-center"
                }`}
              >
                {section.title}
              </h2>
            ) : null}
            <GenericDescription
              description={section.description}
              className={`max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg ${
                hasSideVideo ? "text-left" : isCenteredTextOnly ? "mx-auto text-center" : "mx-auto"
              }`}
            />
            {section.mediaEmbedUrl && !hasSideVideo ? (
              <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} className="mx-auto mt-8 max-w-3xl" />
            ) : null}
            {useTextTileLayout ? (
              <GenericInlineImages
                labels={labeledTiles}
                images={section.inlineImages}
                centered
                className={
                  centeredTiles
                    ? "mx-auto mt-8 w-full max-w-4xl justify-items-center"
                    : "mt-8"
                }
                layout={
                  section.tileLayout === "vehicle-catalog" || section.layout === "vehicle-catalog"
                    ? "vehicle-catalog"
                    : section.tileLayout === "promo-cards"
                      ? "promo-cards"
                      : isCenteredFeatureTiles
                        ? "feature-icon-tiles"
                        : "default"
                }
                maxItems={galleryLinkTiles ? 6 : undefined}
              />
            ) : null}
            {ctaNode && !hasSideVideo ? (
              <div className="mt-8 flex w-full shrink-0 justify-center">{ctaNode}</div>
            ) : null}
          </div>
          {hasSideVideo && section.mediaEmbedUrl ? (
            <GenericVideoEmbed
              embedUrl={section.mediaEmbedUrl}
              className="mx-auto mt-0 w-full max-w-none"
            />
          ) : null}
          {ctaNode && hasSideVideo ? (
            <div className="mt-2 flex w-full shrink-0 justify-center md:col-span-2">{ctaNode}</div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section
      id={anchorId}
      className="relative mt-8 w-full overflow-hidden md:mt-0 min-h-[min(70svh,560px)] py-14 md:min-h-[min(65svh,600px)] md:py-16 xl:min-h-0 xl:py-20"
    >
      {bgUrl ? (
        <div className="absolute inset-0 z-0">
          <ResponsiveCmsImage
            src={bgUrl}
            alt=""
            className="h-full w-full object-cover"
            sizes="100vw"
            disableFadeIn
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[var(--bg)]/50" />
        </div>
      ) : null}

      <SectionContainer
        siteData={{}}
        marginBottom={false}
        paddingClass="flex w-full flex-col items-center justify-center py-0"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center md:max-w-4xl">
          <h2 className={SECTION_MAIN_TITLE_CLASS}>{section.title}</h2>
          <GenericDescription
            description={section.description}
            className="mx-auto w-full max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg"
          />
          {section.mediaEmbedUrl ? (
            <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} className="mx-auto mt-8 max-w-3xl" />
          ) : null}
          {ctaNode ? (
            <div className="mt-2 flex w-full shrink-0 justify-center">{ctaNode}</div>
          ) : null}
        </div>
      </SectionContainer>
    </section>
  );
}
