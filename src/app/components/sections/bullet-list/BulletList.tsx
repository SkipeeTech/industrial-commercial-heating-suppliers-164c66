/**
 * BulletList shared section — structured heading + bullet items + optional body/CTA.
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import {
  BulletListSection,
  type BulletListItem,
} from "./BulletListSection";

export type { BulletListItem };

export type BulletListEntry = {
  id?: string;
  pageId?: string;
  heading: string;
  items: Array<string | BulletListItem>;
  inlineImages?: string[];
  body?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: number;
};

function normalizeItems(items: Array<string | BulletListItem>): BulletListItem[] {
  return items.map((item) =>
    typeof item === "string"
      ? { label: item, description: "" }
      : { label: item.label, description: item.description ?? "" }
  );
}

interface BulletListProps {
  siteData: {
    bulletLists?: BulletListEntry[];
    sectionTokens?: Record<string, unknown>;
  };
}

/** Renders all bullet list entries for the current page from siteData. */
export function BulletList({ siteData }: BulletListProps) {
  const location = useLocation();
  const currentPageId = location.pathname === "/" ? "home" : location.pathname.slice(1);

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
        <div key={list.id || `${list.heading}-${index}`} style={styleVars}>
          <BulletListSection
            heading={list.heading}
            items={normalizeItems(list.items)}
            inlineImages={list.inlineImages}
            body={list.body}
            ctaText={list.ctaText}
            ctaLink={list.ctaLink}
            variant={list.variant}
            anchorId={list.id || `bullet-list-${index}`}
          />
        </div>
      ))}
    </>
  );
}
