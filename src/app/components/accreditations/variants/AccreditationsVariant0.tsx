/**
 * Accreditations section - single variant: logos with optional marquee animation
 */

import React, { useLayoutEffect, useRef, useState } from "react";
import { useAccreditationsData } from "../hooks/useAccreditationsData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import type { AccreditationsVariantProps } from "../types";

/** Two identical strips; animate -50% = exactly one strip width for a seamless loop. */
const marqueeKeyframes = `
@keyframes accreditations-marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
.animate-accreditations-marquee {
  animation: accreditations-marquee 30s linear infinite;
  will-change: transform;
}
`;

type AccreditationLogo = { id?: string; logoUrl: string; name?: string; link?: string };

function LogoItem({ item }: { item: AccreditationLogo }) {
  const content = (
    <div className="flex min-w-[180px] max-w-[260px] shrink-0 flex-col items-center justify-center p-4">
      <img
        src={item.logoUrl}
        alt={item.name || "Accreditation"}
        className="h-20 w-auto max-w-full object-contain opacity-85 md:h-24"
        loading="eager"
        decoding="async"
      />
    </div>
  );

  if (typeof item.link === "string" && item.link.trim() !== "") {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="no-underline text-inherit"
      >
        {content}
      </a>
    );
  }
  return content;
}

function AccreditationsMarquee({
  items,
  duration,
}: {
  items: AccreditationLogo[];
  duration: string;
}) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [repeatsPerStrip, setRepeatsPerStrip] = useState(1);

  useLayoutEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el) return;
      const setWidth = el.getBoundingClientRect().width;
      if (setWidth <= 0) return;
      const needed = Math.max(1, Math.ceil(window.innerWidth / setWidth));
      setRepeatsPerStrip(needed);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (measureRef.current) ro.observe(measureRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items]);

  const renderStrip = (keyPrefix: string) =>
    Array.from({ length: repeatsPerStrip }, (_, repeatIndex) =>
      items.map((item, index) => (
        <LogoItem
          key={`${keyPrefix}-${repeatIndex}-${item.id ?? index}`}
          item={item}
        />
      ))
    );

  return (
    <div className="relative w-full overflow-hidden" aria-hidden="true">
      <div
        ref={measureRef}
        className="pointer-events-none absolute flex w-max opacity-0"
        aria-hidden
      >
        {items.map((item, index) => (
          <LogoItem key={`measure-${item.id ?? index}`} item={item} />
        ))}
      </div>
      <div
        className="flex w-max animate-accreditations-marquee"
        style={{ animationDuration: duration }}
      >
        <div className="flex shrink-0">{renderStrip("a")}</div>
        <div className="flex shrink-0" aria-hidden>
          {renderStrip("b")}
        </div>
      </div>
    </div>
  );
}

export function AccreditationsVariant0({ siteData }: AccreditationsVariantProps) {
  const {
    accreditations,
    accreditationsSectionTitle,
    accreditationsSectionSubtitle,
    accreditationsAnimationEnabled,
    accreditationsMarqueeDuration,
  } = useAccreditationsData(siteData);

  if (accreditations.length === 0) return null;

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.accreditations);

  return (
    <section
      id="accreditations"
      className={`w-full bg-[var(--bg)] py-8 md:py-10 mb-12 md:mb-16 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <style>{marqueeKeyframes}</style>
      <div className="mx-auto w-full max-w-[1280px] lg:max-w-none">
        {(accreditationsSectionTitle || accreditationsSectionSubtitle) && (
          <div className="mx-auto mb-8 md:mb-10 max-w-3xl text-center">
            {accreditationsSectionSubtitle && (
              <p className="font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80 mb-2 leading-snug">
                {accreditationsSectionSubtitle}
              </p>
            )}
            {accreditationsSectionTitle && (
              <h2 className="font-[family-name:var(--font-family)] font-bold text-3xl md:text-4xl text-[var(--text)] tracking-tight leading-tight m-0">
                {accreditationsSectionTitle}
              </h2>
            )}
          </div>
        )}

        {accreditationsAnimationEnabled ? (
          <AccreditationsMarquee
            items={accreditations}
            duration={accreditationsMarqueeDuration}
          />
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {accreditations.map((item, index) => (
              <LogoItem key={item.id ?? index} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
