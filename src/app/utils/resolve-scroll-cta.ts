/**
 * Resolves About / Nav / footer "scroll" CTAs for single-page (#fragment) and multi-page (/path, /path#id).
 */

import type { PageConfig } from "@/app/types/variant-config";
import { normalizePagePath } from "@/app/utils/page-utils";
import { scrollToSectionById } from "./scroll-to-section";

/** Align with lib/utils/link-target-presets normalizeLinkTarget */
export function normalizeScrollTarget(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith("/#")) {
    return trimmed.slice(1);
  }
  return trimmed;
}

export function findPagePathForSectionDomId(
  siteData: { pageMode?: string; pages?: unknown },
  sectionDomId: string
): string | null {
  if (!sectionDomId || siteData?.pageMode !== "multi") return null;
  const pages = siteData.pages;
  if (!Array.isArray(pages) || pages.length === 0) return null;

  for (const page of pages as PageConfig[]) {
    const sections = page?.sections;
    if (!Array.isArray(sections)) continue;
    if (sections.some((s) => typeof s === "string" && s === sectionDomId)) {
      return normalizePagePath(page.path || "/");
    }
  }
  return null;
}

export function performScrollCta(params: {
  siteData: unknown;
  navigate: (to: string) => void;
  target: string;
}): void {
  const { siteData, navigate, target } = params;
  const raw = normalizeScrollTarget(target || "contact").trim();
  if (!raw) return;

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    window.location.href = raw;
    return;
  }

  // In-app route (multi-page presets). Reject protocol-relative "//".
  if (raw.startsWith("/") && !raw.startsWith("//")) {
    navigate(raw);
    return;
  }

  const sectionId = raw.startsWith("#") ? raw.slice(1) : raw;
  if (!sectionId) return;

  if (typeof document !== "undefined" && document.getElementById(sectionId)) {
    scrollToSectionById(sectionId);
    return;
  }

  const pagePath = findPagePathForSectionDomId(
    siteData as { pageMode?: string; pages?: unknown },
    sectionId
  );
  if (pagePath != null) {
    navigate(`${pagePath}#${sectionId}`);
    return;
  }

  scrollToSectionById(sectionId);
}
