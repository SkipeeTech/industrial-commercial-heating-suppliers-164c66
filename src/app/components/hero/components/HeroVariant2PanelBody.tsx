import React from "react";
import { cn } from "../../ui/utils";
import { HeroHeadline } from "./HeroHeadline";
import { HeroSubhead } from "./HeroSubhead";
import { HeroCTAs } from "./HeroCTAs";
import type { HeroVariantProps } from "../types";
import type { SpacingTokens } from "../types";

export type HeroVariant2PanelLayout = "mobile" | "desktop";

export interface HeroVariant2PanelBodyProps {
  layout: HeroVariant2PanelLayout;
  eyebrow: string;
  headline: string;
  subhead: string;
  cta1: string;
  cta2: string;
  ctaOrder: string;
  Button: HeroVariantProps["Button"];
  siteData: HeroVariantProps["siteData"];
  spacing: SpacingTokens;
  statItems: { value: string; label: string }[];
  heroBodyHasGenericBelow?: boolean;
}

export function HeroVariant2PanelBody({
  layout,
  eyebrow,
  headline,
  subhead,
  cta1,
  cta2,
  ctaOrder,
  Button,
  siteData,
  spacing,
  statItems,
  heroBodyHasGenericBelow = false,
}: HeroVariant2PanelBodyProps) {
  const isMobile = layout === "mobile";

  return (
    <div
      className={cn(
        "flex flex-col justify-between border bg-black/20 backdrop-blur-sm",
        isMobile
          ? "m-3 flex-1 rounded-[1.5rem] px-5 py-7"
          : "w-full rounded-[1.75rem] px-8 py-10 lg:px-12",
      )}
      style={{ borderColor: "var(--accent, rgba(255,255,255,0.35))" }}
    >
      <div className={cn("flex flex-col gap-2", !isMobile && "md:gap-3")}>
        {eyebrow ? (
          <p
            className={cn(
              "font-semibold uppercase tracking-widest text-white/70",
              isMobile ? "text-[11px]" : "text-xs",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <HeroHeadline
          headline={headline}
          spacing={spacing.md}
          multiplier={1.5}
          className={cn(
            "max-w-full font-bold uppercase leading-tight text-[var(--text,#fff)]",
            isMobile ? "text-2xl" : "text-3xl md:text-4xl lg:text-5xl",
          )}
        />
        <HeroSubhead
          subhead={subhead}
          spacing={spacing.lg}
          truncateOnMobile={isMobile}
          hasGenericBelow={heroBodyHasGenericBelow}
          className={cn(
            "max-w-full leading-snug text-white/85",
            isMobile ? "text-sm" : "text-sm md:text-base",
          )}
        />
      </div>

      <div className={cn("flex flex-col", isMobile ? "mt-6 gap-3" : "gap-4")}>
        <div className={cn("w-full", !isMobile && "mr-auto w-1/2")}>
          <HeroCTAs
            cta1={cta1}
            cta2={cta2}
            ctaOrder={ctaOrder}
            Button={Button}
            siteData={siteData}
            size="lg"
            equalWidthOnMobile
          />
        </div>
        {statItems.length > 0 ? (
          isMobile ? (
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {statItems.map((stat, index) => (
                <div
                  key={`${layout}-stat-${index}`}
                  className={cn(
                    "flex w-full min-w-0 flex-col items-center justify-center rounded-lg border border-white/25 bg-white/10 px-2.5 py-2 text-center",
                    statItems.length === 1 && "col-span-2",
                  )}
                >
                  <span className="text-balance break-words text-[11px] font-semibold leading-snug text-white">
                    {stat.value}
                  </span>
                  {stat.label ? (
                    <span className="mt-0.5 text-[9px] font-medium uppercase tracking-wide text-white/65">
                      {stat.label}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: `repeat(${Math.min(statItems.length, 3)}, 1fr)`,
              }}
            >
              {statItems.map((stat, index) => (
                <div
                  key={`${layout}-stat-${index}`}
                  className="flex flex-col items-center justify-center rounded-xl border border-white/20 bg-white/10 px-2 py-3 text-center backdrop-blur-sm"
                >
                  <span
                    className="text-lg font-bold leading-tight text-white md:text-xl"
                    style={{ fontFamily: "var(--font-family)" }}
                  >
                    {stat.value}
                  </span>
                  {stat.label ? (
                    <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-white/65 sm:text-[11px]">
                      {stat.label}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
