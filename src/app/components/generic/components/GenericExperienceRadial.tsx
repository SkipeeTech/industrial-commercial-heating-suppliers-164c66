/**
 * Duda-style experience section: title + radial feature blocks around phone mockup.
 */

import React from "react";
import { Bell, Home, Phone, Trees, Truck } from "lucide-react";
import type { GenericSectionItem } from "../types";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { ScrollReveal } from "../../ScrollReveal";

type Feature = NonNullable<GenericSectionItem["features"]>[number] & {
  description?: string;
  iconKey?: string;
  align?: "left" | "right";
};

function featureIcon(feature: Feature) {
  const blob = `${feature.iconKey || ""} ${feature.title}`.toLowerCase();
  if (/tree|delivery|nationwide|forest/i.test(blob)) return Trees;
  if (/bell|machined|cut|prepare/i.test(blob)) return Bell;
  if (/house|home|building/i.test(blob)) return Home;
  if (/phone|touch|call|quote/i.test(blob)) return Phone;
  if (/truck|deliver/i.test(blob)) return Truck;
  return Trees;
}

function FeatureBlock({ feature, index }: { feature: Feature; index: number }) {
  const Icon = featureIcon(feature);
  const alignRight = feature.align === "right";
  return (
    <ScrollReveal variant={alignRight ? "from-right" : "from-bottom"}>
      <div
        className={`flex gap-4 ${alignRight ? "md:flex-row-reverse md:text-right" : "md:text-left"}`}
      >
        <div className="flex shrink-0 items-start justify-center pt-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-md">
            <Icon size={26} strokeWidth={1.75} aria-hidden />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="m-0 text-lg font-semibold text-[var(--text)] md:text-xl">
            {feature.title}
          </h4>
          {feature.description ? (
            <p className="mt-2 text-base leading-relaxed text-[var(--text)] opacity-90">
              {feature.description}
            </p>
          ) : null}
        </div>
      </div>
    </ScrollReveal>
  );
}

export function GenericExperienceRadial({
  section,
  anchorId,
}: {
  section: GenericSectionItem;
  anchorId: string;
}) {
  const features = (section.features ?? []) as Feature[];
  const left = features.filter((f) => f.align !== "left");
  const right = features.filter((f) => f.align === "left");
  const centerImage = (section.backgroundImageUrl || "").trim();

  return (
    <section
      id={anchorId}
      className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="text-center">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} uppercase`}>{section.title}</h2>
          <div className="mx-auto mt-4 h-1 w-24 bg-[var(--accent)]" aria-hidden />
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
          <div className="flex flex-col gap-8 lg:gap-10">
            {left.map((f, i) => (
              <FeatureBlock key={`${f.title}-${i}`} feature={f} index={i} />
            ))}
          </div>

          {centerImage ? (
            <ScrollReveal variant="from-bottom">
              <div className="mx-auto flex max-w-[280px] justify-center px-4 lg:max-w-[320px]">
                <img
                  src={centerImage}
                  alt=""
                  className="h-auto w-full object-contain drop-shadow-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ScrollReveal>
          ) : null}

          <div className="flex flex-col gap-8 lg:gap-10">
            {right.map((f, i) => (
              <FeatureBlock key={`${f.title}-${i}`} feature={f} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
