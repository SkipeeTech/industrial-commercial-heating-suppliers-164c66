/**
 * Footer CTA Component - Call-to-action bar
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { handleCtaAction } from "../../../utils/cta-handler";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { isRelativelyLightColor } from "../../../utils/css-color-luminance";

interface FooterCTAProps {
  headline: string;
  subtext?: string;
  ctaText: string;
  href?: string;
  cta?: { label?: string; type?: string; target?: string };
  siteData?: any;
  typography?: TypographyTokens;
  spacing?: SpacingTokens;
  styleFamily?: string;
}

export function FooterCTA({ headline, subtext = "", ctaText, href, cta, siteData }: FooterCTAProps) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData || {});

  const labelTrim = (cta?.label ?? ctaText ?? "").trim();
  const targetTrim = (cta?.target ?? "").trim();
  const ctaType = (cta?.type ?? "").trim();
  const hasCtaConfig = Boolean(
    siteData &&
      (ctaType === "booking" ||
        (Boolean(ctaType) && targetTrim.length > 0) ||
        (!ctaType && labelTrim.length > 0)),
  );
  const handleClick = () => {
    if (hasCtaConfig) {
      handleCtaAction({
        siteData,
        cta: { label: cta?.label ?? ctaText, type: cta?.type, target: cta?.target },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
    }
  };

  const footerAccent = siteData?.sectionTokens?.footer?.primaryColor;
  const accentIsLight =
    typeof footerAccent === "string" && footerAccent.trim() !== ""
      ? isRelativelyLightColor(footerAccent)
      : false;
  const headlineTone = accentIsLight
    ? "font-[family-name:var(--font-family)] font-semibold text-lg text-slate-900 mb-1"
    : "font-[family-name:var(--font-family)] font-semibold text-lg text-white mb-1";
  const subtextTone = accentIsLight
    ? "font-[family-name:var(--font-family)] text-base text-slate-800/90"
    : "font-[family-name:var(--font-family)] text-base text-white/90";

  const content = (
    <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6">
      <div className="min-w-0">
        <div className={headlineTone}>{headline}</div>
        {subtext ? <div className={subtextTone}>{subtext}</div> : null}
      </div>
      {/*
        Do not use --surface for the pill: globally --surface equals page --bg, so it often matches
        --accent when the brand uses the same color for both. Use a fixed light chip + accent label.
      */}
      <div className="shrink-0 cursor-pointer rounded-[var(--radius-md)] bg-white px-6 py-3 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--accent)] shadow-sm ring-1 ring-black/5">
        {cta?.label ?? ctaText}
      </div>
    </div>
  );

  const wrapperClass = "rounded-xl bg-[var(--accent)] px-6 py-8 md:px-8 md:py-10";

  if (hasCtaConfig) {
    return (
      <div className={wrapperClass}>
        <button type="button" onClick={handleClick} className="w-full text-left no-underline border-0 bg-transparent cursor-pointer p-0">
          {content}
        </button>
      </div>
    );
  }

  if (href) {
    return (
      <div className={wrapperClass}>
        <a href={href} className="no-underline">
          {content}
        </a>
      </div>
    );
  }

  return <div className={wrapperClass}>{content}</div>;
}
