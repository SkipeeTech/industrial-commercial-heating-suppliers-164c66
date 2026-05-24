/**
 * BulletList shared section.
 *
 * Renders `siteData.bulletLists` entries for the current page:
 * heading, bullet items, optional body paragraph, optional CTA.
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { CONTENT_PADDING_X } from "../layouts/constants";
import { getSectionStyleVars } from "../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../utils/sectionHeadingTypography";
import { pageIdFromPathname } from "../generic/utils/generic-section-page";

type BulletListEntry = {
  id?: string;
  pageId?: string;
  heading: string;
  items: Array<string | { label: string; description?: string }>;
  body?: string;
  ctaText?: string;
  ctaLink?: string;
};

interface BulletListProps {
  siteData: {
    bulletLists?: BulletListEntry[];
    sectionTokens?: Record<string, unknown>;
    pages?: Array<{ id?: string; path?: string }>;
  };
}

export function BulletList({ siteData }: BulletListProps) {
  const location = useLocation();
  const currentPageId = pageIdFromPathname(location.pathname, siteData?.pages);

  const lists = (siteData?.bulletLists ?? []).filter((bl) => {
    if (!bl.pageId) return true;
    return bl.pageId === currentPageId;
  });

  if (lists.length === 0) return null;

  const styleVars = getSectionStyleVars(
    (siteData.sectionTokens as Record<string, unknown> | undefined)?.bulletList as
      | Record<string, string>
      | undefined
  );

  return (
    <>
      {lists.map((list, index) => (
        <section
          key={list.id || `${list.heading}-${index}`}
          id={list.id || `bullet-list-${index}`}
          className={`w-full bg-[var(--bg)] py-12 md:py-16 mb-12 md:mb-16 ${CONTENT_PADDING_X}`}
          style={{ ...styleVars, background: "var(--bg)" }}
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-center`}>
              {list.heading}
            </h2>
            <ul className="mx-auto mb-6 max-w-2xl list-disc space-y-3 pl-6 text-base text-[var(--text)] md:text-lg">
              {list.items.map((item, itemIndex) => {
                const label = typeof item === "string" ? item : item.label;
                const description =
                  typeof item === "string" ? "" : item.description?.trim() || "";
                return (
                  <li key={`${label}-${itemIndex}`}>
                    <span className="font-semibold">{label}</span>
                    {description ? (
                      <span className="font-normal">{` ${description}`}</span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            {list.body ? (
              <p className="mx-auto mb-6 max-w-2xl text-base text-[var(--text)] opacity-90 md:text-lg">
                {list.body}
              </p>
            ) : null}
            {list.ctaText && list.ctaLink ? (
              <div className="text-center">
                <a
                  href={list.ctaLink}
                  className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90 md:text-base"
                >
                  {list.ctaText}
                </a>
              </div>
            ) : null}
          </div>
        </section>
      ))}
    </>
  );
}
