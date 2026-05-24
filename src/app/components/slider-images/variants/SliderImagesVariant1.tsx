/**
 * Gallery grid — 3-column image grid (no carousel).
 */

import React, { useMemo, useState } from "react";
import { useSliderImagesData } from "../hooks/useSliderImagesData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { GenericVideoEmbed } from "../../generic/components/GenericVideoEmbed";
import { FacebookWatchVideoTile } from "../../generic/components/FacebookWatchVideoTile";
import {
  GalleryImageLightbox,
  type GalleryLightboxSlide,
} from "../components/GalleryImageLightbox";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { SliderImagesVariantProps } from "../types";

export function SliderImagesVariant1({ siteData }: SliderImagesVariantProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const {
    sliderImages,
    sliderImagesSectionTitle,
    sliderImagesSectionSubtitle,
    sliderImagesSectionDescription,
  } = useSliderImagesData(siteData);

  const lightboxSlides = useMemo(
    () =>
      sliderImages
        .filter(
          (item) =>
            item.imageUrl &&
            !item.mediaWatchUrl &&
            !item.mediaEmbedUrl
        )
        .map(
          (item): GalleryLightboxSlide => ({
            imageUrl: item.imageUrl!,
            alt: item.caption || "Gallery image",
            caption: item.caption,
          })
        ),
    [sliderImages]
  );

  const lightboxIndexByImageUrl = useMemo(() => {
    const map = new Map<string, number>();
    lightboxSlides.forEach((slide, i) => map.set(slide.imageUrl, i));
    return map;
  }, [lightboxSlides]);

  if (sliderImages.length === 0) return null;

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.sliderImages);

  return (
    <section
      id="slider-images"
      className={`w-full bg-[var(--bg)] py-12 md:py-16 mb-16 md:mb-24 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {(sliderImagesSectionTitle ||
          sliderImagesSectionSubtitle ||
          sliderImagesSectionDescription) && (
          <div className="mx-auto mb-10 max-w-3xl text-center">
            {sliderImagesSectionSubtitle ? (
              <p className="mb-2 font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80">
                {sliderImagesSectionSubtitle}
              </p>
            ) : null}
            {sliderImagesSectionTitle ? (
              <h2 className={`${SECTION_MAIN_TITLE_CLASS} m-0`}>
                {sliderImagesSectionTitle}
              </h2>
            ) : null}
            {sliderImagesSectionDescription ? (
              <p className="mt-4 text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg">
                {sliderImagesSectionDescription}
              </p>
            ) : null}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sliderImages.map((item, index) => (
            <figure key={item.id ?? index} className="m-0 overflow-hidden rounded-lg">
              {item.mediaWatchUrl ? (
                <FacebookWatchVideoTile
                  watchUrl={item.mediaWatchUrl}
                  posterUrl={item.imageUrl}
                />
              ) : item.mediaEmbedUrl ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                  <GenericVideoEmbed embedUrl={item.mediaEmbedUrl} fillContainer />
                </div>
              ) : item.imageUrl ? (
                <button
                  type="button"
                  onClick={() => {
                    const idx = lightboxIndexByImageUrl.get(item.imageUrl!);
                    if (idx !== undefined) setLightboxIndex(idx);
                  }}
                  className="block w-full cursor-pointer border-none bg-transparent p-0"
                  aria-label={item.caption ? `View ${item.caption}` : "View image"}
                >
                  <ResponsiveCmsImage
                    src={item.imageUrl}
                    alt={item.caption || "Gallery image"}
                    className="aspect-[4/3] w-full object-cover transition-opacity hover:opacity-90"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ) : null}
              {item.caption ? (
                <figcaption className="bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)]">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && lightboxSlides.length > 0 ? (
        <GalleryImageLightbox
          slides={lightboxSlides}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      ) : null}
    </section>
  );
}
