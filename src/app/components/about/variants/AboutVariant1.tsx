/**
 * VARIANT 1: Image Top, Content Below (Variant 2 from sections-vars)
 * Image top full width, content below centered, stats horizontal
 */

import React from "react";
import { useAboutData } from "../hooks/useAboutData";
import { useAboutSectionCtaClick } from "../hooks/useAboutSectionCtaClick";
import { AboutImage } from "../components/AboutImage";
import { AboutSectionInlineCta } from "../components/AboutSectionInlineCta";
import { getAboutImageUrl } from "../utils/about-utils";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { AboutVariantProps } from "../types";

export function AboutVariant1({ siteData, isFirstContentSection }: AboutVariantProps) {
  const {
    aboutSectionTitle,
    aboutSectionDescription,
    aboutSectionCtaText,
    showAboutSectionCta,
    aboutStats,
  } = useAboutData(siteData);

  const { handleCtaClick } = useAboutSectionCtaClick(siteData);

  const imageUrl = getAboutImageUrl(siteData.aboutImageUrl);

  const stats =
    aboutStats.length > 0
      ? aboutStats
      : [
          { value: "10+", label: "Years" },
          { value: "500+", label: "Projects" },
          { value: "50+", label: "Clients" },
        ];

  // Section-level design tokens for ABOUT
  const aboutSectionTokens = siteData.sectionTokens?.about || {};

  const aboutStyleVars: React.CSSProperties = {
    "--bg": aboutSectionTokens.backgroundColor || undefined,
    "--text": aboutSectionTokens.textColor || undefined,
    "--font-family": aboutSectionTokens.fontFamily || undefined,
    "--font-weight": aboutSectionTokens.fontWeight
      ? String(aboutSectionTokens.fontWeight)
      : undefined,
    "--accent": aboutSectionTokens.primaryColor || undefined,
    "--accent2": aboutSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  return (
    <section
      id="about"
      className={`w-full bg-[var(--bg)] mb-12 md:mb-16 ${
        isFirstContentSection
          ? "pt-12 md:pt-16 pb-8 md:pb-10"
          : "py-8 md:py-10"
      }`}
      style={aboutStyleVars}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}
      >
        <div className="mx-auto mb-8 w-full max-w-5xl border-t-4 border-l-4 border-[var(--accent)] md:mb-10">
          <AboutImage
            src={imageUrl}
            alt="About"
            className="aspect-[12/5] w-full max-h-[min(220px,30svh)] rounded-none shadow-2xl md:aspect-auto md:max-h-none md:h-[340px] lg:h-[420px]"
          />
        </div>

        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <div>
            <div className="flex flex-col gap-4 text-center">
              <h2 className={SECTION_MAIN_TITLE_CLASS}>
                {aboutSectionTitle || "About Us"}
              </h2>

              <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed mb-2">
                {aboutSectionDescription ||
                  "We're a passionate team dedicated to creating innovative solutions that transform businesses and empower people."}
              </p>

              <AboutSectionInlineCta
                show={showAboutSectionCta}
                label={aboutSectionCtaText ?? ""}
                onClick={handleCtaClick}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-10 border-t border-[var(--stroke)] pt-6">
            {stats.slice(0, 3).map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                {stat.icon && String(stat.icon).trim() && (
                  <img
                    src={stat.icon}
                    alt={stat.label || ""}
                    className="h-6 w-6 shrink-0 object-contain"
                    loading="eager"
                    decoding="async"
                  />
                )}

                <div className="text-center">
                  <div className="font-[family-name:var(--font-family)] text-2xl md:text-3xl font-bold text-[var(--accent)] mb-1">
                    {stat.value}
                  </div>

                  <div className="font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-90">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}