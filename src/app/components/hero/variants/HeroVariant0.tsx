/**
 * VARIANT 0: BASE HERO — FIXED
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { HeroImage } from "../components/HeroImage";
import { CheckCircle2 } from "lucide-react";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import type { HeroVariantProps } from "../types";

const HERO_V0_CTA_BUTTON_CLASS =
  "max-md:!py-3 max-md:!px-3 max-md:!text-base max-md:!leading-normal max-md:[&_img]:!h-[17px] max-md:[&_img]:!w-[17px] max-md:[&_svg]:!size-[17px] md:!py-[1.1rem] md:!px-[2.2rem] md:!text-[1.2375rem] md:!leading-snug";

import { heroNavGapPaddingTop } from "../../layouts/FixedHeaderSpacer";

export function HeroVariant0({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    gridMaxWidth,
    microVariations,
    heroBullets,
    trustItems,
    heroBodyHasGenericBelow,
  } = useHeroData(siteData);

  const hasLayout = hasSiteLayout(siteData);
  const heroLayoutTokens = getSectionLayoutTokens("hero", siteData);

  const heroSectionTokens = siteData.sectionTokens?.hero || {};
  const heroStyleVars = getSectionStyleVars(heroSectionTokens, {
    globalAccent: (siteData.primaryColor as string) || undefined,
  });

  return (
    <section
      id="hero"
      className="relative box-border w-full overflow-x-hidden !mt-0 !mb-0 !pb-0 max-md:min-h-0 md:max-xl:min-h-[calc(100svh-var(--sk-fixed-header-height,6rem))] xl:min-h-0"
      style={{
        ...heroStyleVars,
        ...(!hasLayout ? { paddingTop: heroNavGapPaddingTop() } : {}),
      }}
    >
      <SectionContainer
        siteData={siteData}
        maxWidth={gridMaxWidth}
        background="var(--bg)"
        layout={heroLayoutTokens}
        marginBottom={false}
        className="!mb-0"
        innerClassName={
          hasLayout
            ? undefined
            : "[--sk-pad-y-base:12px] [--sk-pad-y-md:16px] !pt-10 !pb-3 md:!pt-14 md:!pb-4 xl:!pt-16 xl:!pb-10"
        }
      >
        <div
          className={`grid w-full items-center gap-4 md:gap-8 lg:items-stretch lg:gap-10 xl:gap-12 2xl:gap-14 ${heroImageSrc ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.28fr)]" : ""}`}
        >
          <div className="flex min-w-0 flex-col order-2 gap-4 md:gap-6 lg:order-none lg:justify-center xl:gap-7">
            <HeroHeadline
              headline={headline}
              spacing={spacing.md}
              multiplier={1.15}
              className="xl:!text-[2rem] 2xl:!text-[2.25rem]"
            />
            <HeroSubhead
              subhead={subhead}
              spacing={spacing.lg}
              truncateOnMobile
              hasGenericBelow={heroBodyHasGenericBelow}
              className="text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-[1.625rem] 2xl:text-[1.75rem]"
            />
            <div className="flex flex-col gap-4 md:gap-5">
              <div className="w-full max-w-[14rem] xl:max-w-[16rem]">
                <HeroCTAs
                  cta1={cta1}
                  cta2={cta2}
                  ctaOrder={microVariations.ctaOrder}
                  Button={Button}
                  siteData={siteData}
                  alignStart
                  buttonClassName={HERO_V0_CTA_BUTTON_CLASS}
                />
              </div>

              {heroBullets.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1 md:gap-3">
                  {heroBullets.map((bullet: string, index: number) => (
                    <span
                      key={`${bullet}-${index}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/5 px-3 py-1.5 text-xs font-medium text-[var(--text)] md:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                      {bullet}
                    </span>
                  ))}
                </div>
              ) : trustItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 pt-1 text-sm md:grid-cols-2 md:gap-5 md:text-base">
                  {trustItems.map((item: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 font-[family-name:var(--font-family)] text-[var(--text)]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {heroImageSrc ? (
            <div className="order-1 flex min-w-0 lg:order-none lg:items-stretch">
              <HeroImage
                src={heroImageSrc}
                alt={headline}
                aspectRatio="none"
                sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 52vw, 100vw"
                className="h-[min(220px,30svh)] w-full md:h-[min(320px,42svh)] lg:h-[min(440px,52svh)] xl:h-[min(520px,56svh)] 2xl:h-[min(580px,58svh)] shadow-2xl rounded-lg border-2 border-[var(--accent)]"
              />
            </div>
          ) : null}
        </div>
      </SectionContainer>
    </section>
  );
}
