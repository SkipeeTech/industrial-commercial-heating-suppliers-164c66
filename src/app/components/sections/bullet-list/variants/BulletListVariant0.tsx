/**
 * Variant 0: centered heading, bullets, then images in a row below.
 */

import React from "react";
import type { BulletListSectionProps } from "../BulletListSection";
import { GenericInlineImages } from "../../../generic/components/GenericInlineImages";
import { CONTENT_PADDING_X } from "../../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../../utils/sectionHeadingTypography";

export function BulletListVariant0({
  heading,
  items,
  inlineImages,
  body,
  ctaText,
  ctaLink,
  anchorId,
}: BulletListSectionProps) {
  return (
    <section
      id={anchorId}
      className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-center`}>{heading}</h2>
        <ul className="mx-auto mb-6 max-w-2xl list-none space-y-6 pl-0 text-center text-base text-[var(--text)] md:text-lg">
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
        {inlineImages && inlineImages.length > 0 ? (
          <GenericInlineImages images={inlineImages} className="mx-auto mb-6 max-w-4xl" centered />
        ) : null}
        {body ? (
          <p className="mx-auto mb-6 max-w-2xl text-center text-base italic text-[var(--text)] opacity-90 md:text-lg">
            {body}
          </p>
        ) : null}
        {ctaText && ctaLink ? (
          <div className="text-center">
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
