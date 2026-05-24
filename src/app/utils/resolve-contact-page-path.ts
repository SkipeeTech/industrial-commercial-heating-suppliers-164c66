/**
 * Resolve the imported site's contact page path (e.g. /contact-XFL vs /contact).
 */
export function resolveContactPagePath(siteData: {
  pages?: Array<{ path?: string }>;
}): string {
  const pages = siteData.pages ?? [];
  const normalized = pages
    .map((p) => {
      const raw = p.path === "" ? "/" : (p.path || "").replace(/\/+$/, "") || "/";
      return raw.startsWith("/") ? raw : `/${raw}`;
    })
    .filter((p) => /^\/contact(?:[-_/]|$)/i.test(p));

  const specific = normalized.filter((p) => p !== "/contact");
  if (specific.length > 0) {
    return specific.sort((a, b) => b.length - a.length)[0];
  }
  if (normalized.includes("/contact")) return "/contact";
  return "/contact";
}
