/**
 * VARIANT 2: Dark Gradient, Content Left, Image Right (Variant 3 from sections-vars)
 * Dark gradient background, content left (3 cols), image right (2 cols), stats vertical
 */

import React from "react";
import { useAboutData } from "../hooks/useAboutData";
import { useAboutSectionCtaClick } from "../hooks/useAboutSectionCtaClick";
import { AboutImage } from "../components/AboutImage";
import { AboutSectionInlineCta } from "../components/AboutSectionInlineCta";
import { getAboutImageUrl } from "../utils/about-utils";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { AboutVariantProps } from "../types";

export function AboutVariant2({ siteData, isFirstContentSection }: AboutVariantProps) {
  const {
    aboutSectionTitle,
    aboutSectionDescription,
    aboutSectionCtaText,
    showAboutSectionCta,
    aboutStats,
  } = useAboutData(siteData);
  const { handleCtaClick } = useAboutSectionCtaClick(siteData);

  const imageUrl = getAboutImageUrl(siteData.aboutImageUrl);

  const stats = aboutStats.length > 0 ? aboutStats : [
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
      className={`w-full text-[var(--text)] bg-[var(--bg)] mb-12 md:mb-16 ${isFirstContentSection ? "pt-16 md:pt-16 pb-8 md:pb-10" : "pt-10 pb-8 md:py-10"}`}
      style={aboutStyleVars}
    >
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none px-10 sm:px-14 md:px-24 lg:px-48`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-12 items-start">
          <div className="order-1 flex flex-col gap-6 md:gap-8 lg:col-span-3 lg:row-start-1">
            <div>
              <h2 className={SECTION_MAIN_TITLE_CLASS}>
                {aboutSectionTitle || "About Us"}
              </h2>
              <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed max-w-2xl mb-4">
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

          <div className="order-2 mt-2 w-full border-t-4 border-l-4 border-[var(--accent)] lg:order-none lg:col-span-2 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <AboutImage
              src={imageUrl}
              alt="About"
              className="aspect-[3/4] w-full rounded-none object-cover"
            />
          </div>

          <div className="order-3 flex flex-col gap-6 pt-0 lg:order-none lg:col-span-3 lg:row-start-2 lg:pt-8">
            {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="flex items-center gap-4">
                  {stat.icon && String(stat.icon).trim() && (
                    <img src={stat.icon} alt={stat.label || ""} className="h-8 w-8 shrink-0 object-contain" loading="eager" decoding="async" />
                  )}
                  <div className="font-[family-name:var(--font-family)] text-3xl md:text-4xl font-bold text-[var(--accent)]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-80">
                    {stat.label}
                  </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
