import type { PageConfig } from "../types/variant-config";
import { ensureEnquiryBlockOnPage } from "./enquiry-block-active";

export function normalizePagePath(path: string): string {
  if (typeof path !== "string" || path.trim() === "") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/{2,}/g, "/");
}

export function isHomePath(p: string): boolean {
  return p === "/" || p === "/home";
}

/**
 * Finds the home page from a pages array.
 * Priority: path === "/" > path === "/home" > id === "home" > first page.
 */
export function resolveHomePage(pages: PageConfig[]): PageConfig | undefined {
  return (
    pages.find((p) => p.path === "/") ??
    pages.find((p) => p.path === "/home") ??
    pages.find((p) => p.id === "home") ??
    pages[0]
  );
}

/** Resolves the canonical home path from siteData (e.g. "/" or "/home" in multipage mode). */
export function getHomePathFromSiteData(siteData: any): string {
  if (siteData?.pageMode !== "multi") return "/";
  const pages: PageConfig[] =
    Array.isArray(siteData?.pages) && siteData.pages.length > 0
      ? siteData.pages.map((page: PageConfig) => ({
          ...page,
          path: normalizePagePath(page.path),
        }))
      : [];
  const home = resolveHomePage(pages);
  return home ? normalizePagePath(home.path) : "/";
}

export function findPageByPath(
  pages: PageConfig[] | undefined,
  pathname: string
): PageConfig | undefined {
  if (!pages?.length) return undefined;
  const path = normalizePagePath(pathname);
  return pages.find((p) => normalizePagePath(p.path) === path);
}

/** Insert `hero` as the second section when a per-page hero image exists. */
export function ensureHeroSectionInPage(page: PageConfig): PageConfig {
  if (!page.heroImageUrl || page.sections.includes("hero")) {
    return page;
  }
  const sections = [...page.sections];
  const navIdx = sections.indexOf("nav");
  if (navIdx >= 0) {
    sections.splice(navIdx + 1, 0, "hero");
  } else {
    sections.unshift("hero");
  }
  return { ...page, sections };
}

type BrandListSiteSlice = {
  brandList?: { items?: unknown[] };
};

type ImportSectionsSiteSlice = BrandListSiteSlice & {
  enquiryBlockEnabled?: unknown;
  pageTestimonials?: Record<string, { quote?: string }>;
  importedBlocks?: Array<{ pageId?: string }>;
};

/** Ensure home includes brandList when templateData has brand chips (fixes older imports). */
export function ensureBrandListOnHomePage(
  page: PageConfig,
  siteData: BrandListSiteSlice | null | undefined
): PageConfig {
  const items = siteData?.brandList?.items;
  if (!Array.isArray(items) || items.length === 0) return page;
  if (!isHomePath(normalizePagePath(page.path)) && page.id !== "home") return page;
  if (page.sections.includes("brandList")) return page;

  const sections = [...page.sections];
  const genericIdx = sections.indexOf("generic");
  const insertAt =
    genericIdx >= 0 ? genericIdx + 1 : Math.max(sections.indexOf("hero") + 1, 1);
  sections.splice(insertAt, 0, "brandList");
  return { ...page, sections };
}

/** Ensure pages with fallback imported blocks include the importedRow section. */
export function ensureImportedRowOnPage(
  page: PageConfig,
  siteData: ImportSectionsSiteSlice | null | undefined
): PageConfig {
  const blocks = siteData?.importedBlocks;
  if (!Array.isArray(blocks) || blocks.length === 0) return page;
  if (page.sections.includes("importedRow")) return page;
  const hasBlocks = blocks.some((b) => b.pageId === page.id);
  if (!hasBlocks) return page;

  const sections = [...page.sections];
  const footerIdx = sections.indexOf("footer");
  if (footerIdx >= 0) {
    sections.splice(footerIdx, 0, "importedRow");
  } else {
    sections.push("importedRow");
  }
  return { ...page, sections };
}

/** Apply runtime fixes for import-only sections on a page config. */
export function ensureImportSectionsInPage(
  page: PageConfig,
  siteData: ImportSectionsSiteSlice | null | undefined
): PageConfig {
  let next = ensureHeroSectionInPage(page);
  next = ensureBrandListOnHomePage(next, siteData);
  next = ensureEnquiryBlockOnPage(next, siteData);
  next = ensureImportedRowOnPage(next, siteData);
  return next;
}
