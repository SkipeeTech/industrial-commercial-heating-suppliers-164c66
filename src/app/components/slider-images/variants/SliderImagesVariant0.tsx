/**
 * Slider images section - single variant: image carousel with optional caption/link
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSliderImagesData } from "../hooks/useSliderImagesData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { SliderImagesVariantProps } from "../types";

export function SliderImagesVariant0({ siteData }: SliderImagesVariantProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const {
    sliderImages,
    sliderImagesSectionTitle,
    sliderImagesSectionSubtitle,
  } = useSliderImagesData(siteData);

  const total = sliderImages.length;

  useEffect(() => {
    if (total <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(id);
  }, [total]);

  if (sliderImages.length === 0) return null;

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.sliderImages);
  const goPrev = () => setCurrentIndex((i) => (i - 1 + total) % total);
  const goNext = () => setCurrentIndex((i) => (i + 1) % total);

  const slideContent = (item: (typeof sliderImages)[0], index: number) => {
    const isPrimaryLcp = index === 0 && index === currentIndex;
    const linkStr = typeof item.link === "string" ? item.link.trim() : "";
    const safeHref =
      linkStr.startsWith("http://") ||
      linkStr.startsWith("https://") ||
      linkStr.startsWith("/")
        ? linkStr
        : undefined;
    const imgBlock = (
      <>
        <img
          src={item.imageUrl}
          alt={item.caption || "Slide"}
          width={1200}
          height={675}
          className="block h-full w-full min-w-0 object-cover object-center"
          {...(isPrimaryLcp
            ? ({ fetchPriority: "high", loading: "eager" } as const)
            : { loading: "lazy" as const })}
          decoding="async"
        />
        {item.caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 font-[family-name:var(--font-family)] text-lg text-white">
            {item.caption}
          </div>
        )}
      </>
    );
    return (
    <div
      key={item.id ?? index}
      className={`h-full min-w-0 w-full ${index === currentIndex ? "block relative" : "absolute left-0 top-0 hidden"}`}
    >
      {safeHref ? (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full w-full no-underline text-inherit"
        >
          {imgBlock}
        </a>
      ) : (
        <>{imgBlock}</>
      )}
    </div>
  );
  };

  return (
    <section
      id="slider-images"
      className={`w-full bg-[var(--bg)] py-8 md:py-10 mb-24 md:mb-32 lg:mb-40 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[1280px] lg:max-w-none">
        {(sliderImagesSectionTitle || sliderImagesSectionSubtitle) && (
          <div className="mx-auto mb-8 md:mb-10 max-w-3xl text-center">
            {sliderImagesSectionSubtitle && (
              <p className="font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80 mb-2 leading-snug">
                {sliderImagesSectionSubtitle}
              </p>
            )}
            {sliderImagesSectionTitle && (
              <h2 className={`${SECTION_MAIN_TITLE_CLASS} m-0`}>
                {sliderImagesSectionTitle}
              </h2>
            )}
          </div>
        )}

        <div className="relative w-full overflow-hidden rounded-none bg-[var(--surface)]">
          <div className="relative w-full min-h-[12.5rem] max-h-[420px] aspect-video">
            {sliderImages.map((item, index) => slideContent(item, index))}

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border-none bg-[var(--surface)] shadow-md hover:opacity-90"
                >
                  <ChevronLeft className="h-6 w-6 text-[var(--text)]" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border-none bg-[var(--surface)] shadow-md hover:opacity-90"
                >
                  <ChevronRight className="h-6 w-6 text-[var(--text)]" />
                </button>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="flex justify-center gap-2 p-4">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => setCurrentIndex(index)}
                className={`h-2.5 w-2.5 shrink-0 cursor-pointer rounded-full border-none p-0 ${
                  index === currentIndex
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--stroke)]"
                }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
