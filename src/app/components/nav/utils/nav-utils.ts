/**
 * Utility functions for navigation components
 */

import type { NavLinkItem } from "../types";

export type NavItem = { label: string; href: string };

function normalizeNavPath(path: string): string {
  if (!path || path === "") return "/";
  let p = path.startsWith("/") ? path : `/${path}`;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

/** Read navigation.items from siteData (supports nested shapes). */
export function getNavigationItemsFromSiteData(siteData: unknown): NavItem[] {
  if (!siteData || typeof siteData !== "object") return [];
  const nav = (siteData as { navigation?: { items?: unknown } }).navigation;
  const raw = nav?.items;
  if (!Array.isArray(raw)) return [];

  const out: NavItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const href =
      (typeof row.href === "string" && row.href.trim()) ||
      (typeof row.url === "string" && row.url.trim()) ||
      "";
    const label =
      (typeof row.label === "string" && row.label.trim()) ||
      (typeof row.name === "string" && row.name.trim()) ||
      "";
    if (href && label) {
      out.push({ href: normalizeNavPath(href), label });
    }
  }
  return out;
}

/**
 * Generate navigation links from siteData.
 * Primary: navigation.items labels. Fallback: pages[].title only when navigation is absent.
 */
export function getNavLinksFromSiteData(
  siteData: unknown,
  includeHome: boolean = false
): NavLinkItem[] {
  const navItems = getNavigationItemsFromSiteData(siteData);
  if (navItems.length > 0) {
    const links: NavLinkItem[] = [];
    for (const item of navItems) {
      const isHome = item.href === "/";
      if (isHome && !includeHome) continue;
      links.push({ label: item.label, to: item.href });
    }
    return links;
  }

  const pages = Array.isArray((siteData as { pages?: unknown })?.pages)
    ? ((siteData as { pages: Array<{ path?: string; title?: string }> }).pages ?? [])
    : null;

  if (!pages || pages.length === 0) {
    return [];
  }

  const servicesDropdown = (siteData as { servicesDropdown?: unknown })?.servicesDropdown as
    | {
        useDropdown?: boolean;
        items?: Array<{ href?: string }>;
        label?: string;
      }
    | undefined;
  const useDropdown = servicesDropdown?.useDropdown !== false;
  const dropdownItems: string[] =
    useDropdown && Array.isArray(servicesDropdown?.items)
      ? servicesDropdown.items
          .map((item) => (typeof item?.href === "string" ? item.href : null))
          .filter((href): href is string => !!href)
      : [];
  const dropdownLabel: string | undefined = servicesDropdown?.label;

  const links: NavLinkItem[] = [];

  for (const page of pages) {
    if (!page?.path || !page?.title) continue;

    const isHome = page.path === "/";
    if (isHome && !includeHome) continue;

    const isInServicesDropdown = dropdownItems.includes(page.path);
    const isServicesTrigger =
      dropdownLabel && page.title === dropdownLabel && page.path === "/services";
    if (isInServicesDropdown && !isServicesTrigger) continue;

    links.push({
      label: page.title,
      to: page.path,
    });
  }

  return links;
}

export function getDefaultNavLinks(): NavLinkItem[] {
  return [];
}

export function getFullNavLinks(): NavLinkItem[] {
  return [];
}

export function getDefaultNavLinksFromSiteData(siteData: unknown): NavLinkItem[] {
  return getNavLinksFromSiteData(siteData, false);
}

export function getFullNavLinksFromSiteData(siteData: unknown): NavLinkItem[] {
  return getNavLinksFromSiteData(siteData, true);
}
