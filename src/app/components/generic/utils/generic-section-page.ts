/** Page scope for a generic section (template runtime). */
export type GenericSectionPageScope = {
  pageId?: string;
  pageIds?: string[];
};

type PageRow = { id?: string; path?: string };

/** Match build-site-data page ids: `/services/design-your-door` → `services-design-your-door`. */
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

export function getGenericSectionPageIds(
  section: GenericSectionPageScope
): string[] | null {
  if (Array.isArray(section.pageIds) && section.pageIds.length > 0) {
    const ids = section.pageIds.map((id) => id.trim()).filter(Boolean);
    return ids.length > 0 ? ids : null;
  }
  const single = section.pageId?.trim();
  return single ? [single] : null;
}

export function genericSectionMatchesPage(
  section: GenericSectionPageScope,
  currentPageId: string
): boolean {
  const ids = getGenericSectionPageIds(section);
  if (!ids) return true;
  return ids.includes(currentPageId);
}

export function genericSectionHasPageAssignment(
  section: GenericSectionPageScope
): boolean {
  return getGenericSectionPageIds(section) !== null;
}
