/**
 * Slider testimonials section - single variant: carousel of testimonial cards (same data as Testimonials)
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSliderTestimonialsData } from "../hooks/useSliderTestimonialsData";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { SliderTestimonialsVariantProps } from "../types";

export function SliderTestimonialsVariant0({ siteData }: SliderTestimonialsVariantProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const {
    testimonials,
    sliderTestimonialsSectionTitle,
    sliderTestimonialsSectionSubtitle,
  } = useSliderTestimonialsData(siteData);

  const total = testimonials.length;

  useEffect(() => {
    if (total <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(id);
  }, [total]);

  if (testimonials.length === 0) return null;

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.sliderTestimonials);
  const goPrev = () => setCurrentIndex((i) => (i - 1 + total) % total);
  const goNext = () => setCurrentIndex((i) => (i + 1) % total);
  const t = testimonials[currentIndex];

  return (
    <section
      id="slider-testimonials"
      className="w-full bg-[var(--bg)] py-8 px-6 md:py-10 md:px-8 lg:px-10 mb-24 md:mb-32 lg:mb-40"
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[900px] lg:max-w-none">
        <div>
        <div className="mx-auto mb-8 max-w-4xl text-center md:mb-12">
          {sliderTestimonialsSectionSubtitle && (
            <p className="mb-2 font-[family-name:var(--font-family)] text-sm uppercase leading-snug tracking-wider text-[var(--text)] opacity-80">
              {sliderTestimonialsSectionSubtitle}
            </p>
          )}
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} m-0 mx-auto text-center`}>
            {sliderTestimonialsSectionTitle}
          </h2>
        </div>

        <div className="relative flex items-stretch gap-2 md:gap-4">
          {total > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-none hover:opacity-90 md:h-12 md:w-12"
              style={{ background: "color-mix(in srgb, var(--text) 12%, var(--bg))" }}
            >
              <ChevronLeft className="h-[22px] w-[22px] text-[var(--text)] md:h-6 md:w-6" />
            </button>
          )}
          <div
            className="min-w-0 flex-1 rounded-none p-6 shadow-md md:p-8"
            style={{ background: "color-mix(in srgb, var(--text) 12%, var(--bg))" }}
          >
            <div className="flex items-start gap-4">
              {t.imageUrl && (
                <img
                  src={t.imageUrl}
                  alt={t.author || "Customer"}
                  className="h-14 w-14 shrink-0 rounded-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              )}
              <div className="min-w-0 flex-1">
                {t.rating != null && t.rating > 0 && (
                  <div className="mb-2 text-sm text-[var(--accent)]">
                    {"★".repeat(Math.min(5, Math.round(t.rating)))}
                  </div>
                )}
                <p className="font-[family-name:var(--font-family)] text-lg italic text-[var(--text)] leading-relaxed mb-6 mt-0">
                  "{t.quote}"
                </p>
                {t.author && (
                  <p className="font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--text)] opacity-90 m-0">
                    — {t.author}
                  </p>
                )}
              </div>
            </div>
          </div>
          {total > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-none hover:opacity-90 md:h-12 md:w-12"
              style={{ background: "color-mix(in srgb, var(--text) 12%, var(--bg))" }}
            >
              <ChevronRight className="h-[22px] w-[22px] text-[var(--text)] md:h-6 md:w-6" />
            </button>
          )}
        </div>

        {total > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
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
