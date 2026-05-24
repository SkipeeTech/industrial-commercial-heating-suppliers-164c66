import {
  normalizePageTestimonials,
  resolvePageTestimonial,
} from "./normalize-page-testimonials";

export function isEnquiryBlockEnabledValue(value: unknown): boolean {
  return value === true || value === "true";
}

export function isEnquiryBlockExplicitlyDisabled(value: unknown): boolean {
  return value === false || value === "false";
}

type PageRow = { id?: string; path?: string };

export function pageIdFromPathname(pathname: string, pages?: PageRow[]): string {
  const normalized =
    pathname === "" || pathname === "/"
      ? "/"
      : pathname.startsWith("/")
        ? pathname.replace(/\/+$/, "") || "/"
        : `/${pathname}`.replace(/\/+$/, "") || "/";

  const match = pages?.find((p) => {
    const raw = p.path;
    const pPath =
      !raw || raw === ""
        ? "/"
        : raw.startsWith("/")
          ? raw.replace(/\/+$/, "") || "/"
          : `/${raw}`.replace(/\/+$/, "") || "/";
    return pPath === normalized;
  });

  if (match?.id?.trim()) return match.id.trim();
  return normalized === "/" ? "home" : normalized.slice(1).replace(/\//g, "-") || "home";
}

export function pageHasEnquiryQuote(
  siteData: {
    pageTestimonials?: unknown;
  },
  pageId: string,
  pages?: PageRow[]
): boolean {
  return Boolean(resolvePageTestimonial(siteData.pageTestimonials, pageId, pages)?.quote);
}

/** Used when auto-injecting enquiryBlock into page section lists. */
export function shouldInjectEnquiryBlockOnPage(
  siteData: {
    enquiryBlockEnabled?: unknown;
    pageTestimonials?: unknown;
  },
  pageId: string,
  pages?: PageRow[]
): boolean {
  if (isEnquiryBlockExplicitlyDisabled(siteData.enquiryBlockEnabled)) return false;
  if (!isEnquiryBlockEnabledValue(siteData.enquiryBlockEnabled)) return false;
  return pageHasEnquiryQuote(siteData, pageId, pages);
}

function insertEnquiryBlockBeforeFooter(sections: string[]): string[] {
  const copy = sections.filter((s) => s !== "location" && s !== "enquiryBlock");
  const footerIdx = copy.indexOf("footer");
  if (footerIdx < 0) return [...copy, "enquiryBlock"];
  copy.splice(footerIdx, 0, "enquiryBlock");
  return copy;
}

function removeEnquiryBlockFromSections(sections: string[]): string[] {
  return sections.filter((s) => s !== "enquiryBlock");
}

type PageWithSections = { id: string; sections: string[] };

export function ensureEnquiryBlockOnPage<T extends PageWithSections>(
  page: T,
  siteData: {
    enquiryBlockEnabled?: unknown;
    pageTestimonials?: unknown;
    pages?: PageRow[];
  } | null
  | undefined
): T {
  if (!siteData || !page.id) return page;
  const sections = Array.isArray(page.sections) ? [...page.sections] : [];
  const shouldShow = shouldInjectEnquiryBlockOnPage(siteData, page.id, siteData.pages);

  if (!shouldShow) {
    if (!sections.includes("enquiryBlock")) return page;
    return { ...page, sections: removeEnquiryBlockFromSections(sections) };
  }

  if (sections.includes("enquiryBlock")) return page;
  return { ...page, sections: insertEnquiryBlockBeforeFooter(sections) };
}

export function injectEnquiryBlockInSectionList(
  sections: string[],
  siteData: {
    enquiryBlockEnabled?: unknown;
    pageTestimonials?: unknown;
    pages?: PageRow[];
  },
  pageId = "home"
): string[] {
  if (!shouldInjectEnquiryBlockOnPage(siteData, pageId, siteData.pages)) {
    return removeEnquiryBlockFromSections(sections);
  }
  if (sections.includes("enquiryBlock")) return sections;
  return insertEnquiryBlockBeforeFooter(sections);
}

export { normalizePageTestimonials, resolvePageTestimonial };
