/**
 * VARIANT 0: Image Left, Content Right (Variant 1 from sections-vars)
 */

import React from "react";
import { useAboutData } from "../hooks/useAboutData";
import { useAboutSectionCtaClick } from "../hooks/useAboutSectionCtaClick";
import { AboutImage } from "../components/AboutImage";
import { AboutSectionInlineCta } from "../components/AboutSectionInlineCta";
import { getAboutImageUrl } from "../utils/about-utils";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { AboutVariantProps } from "../types";

export function AboutVariant0({ siteData, isFirstContentSection }: AboutVariantProps) {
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

  const hasLayout = hasSiteLayout(siteData);
  const aboutLayoutTokens = getSectionLayoutTokens("about", siteData);
  const legacyPaddingClass = isFirstContentSection
    ? "pt-12 md:pt-16 pb-8 md:pb-10"
    : "py-8 md:py-10";

  return (
    <SectionContainer
      siteData={siteData}
      id="about"
      background="var(--bg)"
      style={aboutStyleVars}
      layout={aboutLayoutTokens}
      paddingClass={hasLayout ? undefined : legacyPaddingClass}
      marginBottom={hasLayout ? undefined : "mb-12 md:mb-16"}
    >
      <div
        className={`grid w-full items-start gap-10 md:gap-12 ${imageUrl ? "lg:grid-cols-2" : ""}`}
      >
        {imageUrl ? (
          <div className="w-full border-t-4 border-l-4 border-[var(--accent)]">
            <AboutImage
              src={imageUrl}
              alt="About"
              className="w-full aspect-[3/4] rounded-none shadow-xl object-cover"
            />
          </div>
        ) : null}

        <div className="flex flex-col gap-6 md:gap-8">
          <div>
            <h2 className={SECTION_MAIN_TITLE_CLASS}>
              {aboutSectionTitle || "About Us"}
            </h2>
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed mb-4">
              {aboutSectionDescription ||
                "We're a passionate team dedicated to creating innovative solutions that transform businesses and empower people."}
            </p>
            <AboutSectionInlineCta
              show={showAboutSectionCta}
              label={aboutSectionCtaText ?? ""}
              onClick={handleCtaClick}
            />
          </div>

          <div className="pt-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 items-stretch mb-1">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="flex flex-col justify-start items-center gap-1.5">
                  {stat.icon && String(stat.icon).trim() && (
                    <img src={stat.icon} alt={stat.label || ""} className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7 md:h-8 md:w-8" loading="eager" decoding="async" />
                  )}
                  <div className="font-[family-name:var(--font-family)] text-[clamp(1.25rem,5vw,1.9rem)] md:text-3xl font-bold text-[var(--accent)] leading-none">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="font-[family-name:var(--font-family)] text-[clamp(0.86rem,2.9vw,1rem)] text-[var(--text)] opacity-90 leading-snug text-center">
                  {stat.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
