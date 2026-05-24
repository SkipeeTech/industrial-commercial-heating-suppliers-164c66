/**
 * Variant 1: images stacked in left column, bullet list in right column.
 */

import React from "react";
import type { BulletListSectionProps } from "../BulletListSection";
import { CONTENT_PADDING_X } from "../../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../../utils/sectionHeadingTypography";

export function BulletListVariant1({
  heading,
  items,
  inlineImages,
  body,
  ctaText,
  ctaLink,
  anchorId,
}: BulletListSectionProps) {
  const images = inlineImages ?? [];
  const hasImages = images.length > 0;

  return (
    <section
      id={anchorId}
      className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div
          className={`grid items-start gap-8 md:gap-10 ${hasImages ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : ""}`}
        >
          {hasImages ? (
            <div className="order-2 flex flex-col gap-4 lg:order-1">
              {images.map((src, index) => (
                <div
                  key={`${src}-${index}`}
                  className="overflow-hidden rounded-lg border border-[var(--accent)]/30 shadow-md"
                >
                  <img
                    src={src}
                    alt=""
                    className="block aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className={`order-1 text-left ${hasImages ? "lg:order-2" : ""}`}>
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-left md:mb-8`}>{heading}</h2>
            <ul className="m-0 list-none space-y-5 pl-0 text-left text-base text-[var(--text)] md:space-y-6 md:text-lg">
              {items.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  <p className="m-0 font-semibold text-[var(--text)]">{item.label}</p>
                  {item.description ? (
                    <p className="mt-2 text-base leading-relaxed text-[var(--text)] opacity-90 md:text-lg">
                      {item.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {body ? (
          <p className="mx-auto mt-8 max-w-2xl text-center text-base italic text-[var(--text)] opacity-90 md:text-lg">
            {body}
          </p>
        ) : null}
        {ctaText && ctaLink ? (
          <div className="mt-8 text-center">
            <a
              href={ctaLink}
              className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90 md:text-base"
            >
              {ctaText}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
