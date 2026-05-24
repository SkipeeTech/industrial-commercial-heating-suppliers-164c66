/**
 * Testimonials section - single simple variant: list of quote cards
 */

import React from "react";
import { useTestimonialsData } from "../hooks/useTestimonialsData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { TestimonialsVariantProps } from "../types";

export function TestimonialsVariant0({ siteData }: TestimonialsVariantProps) {
  const {
    testimonials,
    testimonialsSectionTitle,
    testimonialsSectionSubtitle,
  } = useTestimonialsData(siteData);

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.testimonials);
  const hasLayout = hasSiteLayout(siteData);
  const sectionSpacingClass = hasLayout
    ? "w-full bg-[var(--bg)]"
    : `w-full bg-[var(--bg)] py-14 md:py-20 mb-12 md:mb-16 ${CONTENT_PADDING_X}`;

  return (
    <section
      id="testimonials"
      className={sectionSpacingClass}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[1280px] lg:max-w-none">
        <div className="mx-auto mb-12 md:mb-16 max-w-3xl text-center">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
            {testimonialsSectionTitle || "What Our Clients Say"}
          </h2>
          {testimonialsSectionSubtitle && (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed">
              {testimonialsSectionSubtitle}
            </p>
          )}
        </div>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
            {testimonials.map((t, index) => (
              <div
                key={t.id ?? index}
                className="w-full min-w-0 rounded-none border-l-4 border-l-[var(--accent)] p-4 sm:p-5 md:p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                style={{
                  background: "color-mix(in srgb, var(--text) 12%, var(--bg))",
                }}
              >
                <div className="flex items-start gap-4">
                  {t.imageUrl && (
                    <img
                      src={t.imageUrl}
                      alt={t.author || "Customer"}
                      className="h-12 w-12 shrink-0 rounded-full object-cover"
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
                    <p className="font-[family-name:var(--font-family)] break-words text-base italic text-[var(--text)] leading-relaxed mb-4 mt-0">
                      "{t.quote}"
                    </p>
                    {t.author && (
                      <p className="font-[family-name:var(--font-family)] break-words text-sm font-semibold text-[var(--text)] opacity-90 m-0">
                        — {t.author}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-[var(--text)] opacity-90">
            <p>No testimonials added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
