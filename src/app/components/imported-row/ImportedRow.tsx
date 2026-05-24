/**
 * Tier C fallback renderer — one component for unmatched imported rows.
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { SectionContainer } from "../layouts/SectionContainer";
import { GenericDescription } from "../generic/components/GenericDescription";
import { GenericInlineImages } from "../generic/components/GenericInlineImages";
import { ResponsiveCmsImage } from "../utils/ResponsiveCmsImage";
import { hasSiteLayout } from "../../layout/resolve-section-layout";
import { SECTION_MAIN_TITLE_CLASS } from "../../utils/sectionHeadingTypography";
import { pageIdFromPathname } from "../generic/utils/generic-section-page";

export interface ImportedBlockItem {
  id: string;
  pageId: string;
  rowType: string;
  title: string;
  body: string;
  images?: string[];
  inlineImageLabels?: Array<{
    imageUrl: string;
    label?: string;
    description?: string;
    href?: string;
  }>;
  ctaText?: string;
  ctaLink?: string;
  align?: "left" | "center" | "right";
  layout?: string;
  imageSide?: "left" | "right";
  hideCta?: boolean;
}

interface ImportedRowProps {
  siteData: {
    importedBlocks?: ImportedBlockItem[];
    pageMode?: string;
    layout?: unknown;
    pages?: Array<{ id?: string; path?: string }>;
  };
}

function blocksForPage(
  blocks: ImportedBlockItem[] | undefined,
  pageId: string
): ImportedBlockItem[] {
  if (!blocks?.length) return [];
  return blocks.filter((b) => b.pageId === pageId);
}

function ZigzagRow({ block }: { block: ImportedBlockItem }) {
  const imageUrl = block.images?.[0] || block.inlineImageLabels?.[0]?.imageUrl;
  const imageLeft = block.imageSide !== "right";
  const textAlign =
    block.align === "center" ? "text-center" : block.align === "right" ? "text-right" : "text-left";

  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-center">
      {imageLeft && imageUrl ? (
        <ResponsiveCmsImage src={imageUrl} alt={block.title} className="w-full rounded-md" />
      ) : null}
      <div className={textAlign}>
        {block.title ? (
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>{block.title}</h2>
        ) : null}
        <GenericDescription description={block.body} />
      </div>
      {!imageLeft && imageUrl ? (
        <ResponsiveCmsImage src={imageUrl} alt={block.title} className="w-full rounded-md" />
      ) : null}
    </div>
  );
}

function CenteredRow({ block }: { block: ImportedBlockItem }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {block.title ? (
        <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>{block.title}</h2>
      ) : null}
      <GenericDescription description={block.body} />
    </div>
  );
}

function TextRow({ block }: { block: ImportedBlockItem }) {
  const textAlign =
    block.align === "center" ? "text-center" : block.align === "right" ? "text-right" : "text-left";
  return (
    <div className={textAlign}>
      {block.title ? (
        <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>{block.title}</h2>
      ) : null}
      <GenericDescription description={block.body} />
    </div>
  );
}

function ImportedBlockBody({ block }: { block: ImportedBlockItem }) {
  const labeledTiles = block.inlineImageLabels;
  const hasTiles = (labeledTiles?.length ?? 0) > 0 || (block.images?.length ?? 0) > 0;

  if (block.rowType === "text-image-zigzag" || (block.imageSide && block.images?.[0])) {
    return <ZigzagRow block={block} />;
  }
  if (block.rowType === "centered-intro" || block.layout === "centered-text") {
    return <CenteredRow block={block} />;
  }
  if (hasTiles) {
    return (
      <div>
        {block.title ? (
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6 text-center`}>{block.title}</h2>
        ) : null}
        {block.body ? (
          <div className="mb-6">
            <GenericDescription description={block.body} />
          </div>
        ) : null}
        <GenericInlineImages
          images={block.images}
          labels={labeledTiles?.map((t) => ({
            imageUrl: t.imageUrl,
            label: t.label || "",
            description: t.description,
            href: t.href,
          }))}
          centered={block.align === "center"}
        />
      </div>
    );
  }
  return <TextRow block={block} />;
}

export function ImportedRow({ siteData }: ImportedRowProps) {
  const location = useLocation();
  const pageId = pageIdFromPathname(location.pathname, siteData.pages);
  const blocks = blocksForPage(siteData.importedBlocks, pageId);
  if (!blocks.length) return null;

  const sectionPad = hasSiteLayout(siteData) ? "" : "py-10 md:py-14";

  return (
    <>
      {blocks.map((block) => (
        <section
          key={block.id}
          id={block.id}
          className={`w-full bg-[var(--bg)] text-[var(--text)] ${sectionPad}`}
        >
          <SectionContainer siteData={siteData}>
            <ImportedBlockBody block={block} />
            {!block.hideCta && block.ctaText && block.ctaLink ? (
              <div className={`mt-8 ${block.align === "center" ? "text-center" : ""}`}>
                <a
                  href={block.ctaLink}
                  className="inline-block rounded-md bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline hover:opacity-90"
                >
                  {block.ctaText}
                </a>
              </div>
            ) : null}
          </SectionContainer>
        </section>
      ))}
    </>
  );
}
