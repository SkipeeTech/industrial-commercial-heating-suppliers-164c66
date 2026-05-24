import { getNavigationItemsFromSiteData } from "./nav-utils";
import { resolveContactPagePath } from "@/app/utils/resolve-contact-page-path";

export type NavDropdownConfig = {
  label: string;
  useDropdown?: boolean;
  items: Array<{ label: string; href: string; description?: string }>;
};

function readDropdown(
  siteData: unknown,
  key: "servicesDropdown" | "contactDropdown" | "showroomsDropdown"
): NavDropdownConfig | undefined {
  const raw = (siteData as Record<string, unknown>)?.[key];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const row = raw as NavDropdownConfig;
  if (!row.label || !Array.isArray(row.items) || row.items.length === 0) return undefined;
  if (row.useDropdown === false) return undefined;
  return row;
}

/** Fallback when import missed contact submenu (e.g. useful-information). */
function synthesizeContactDropdown(siteData: unknown): NavDropdownConfig | undefined {
  const pages = (siteData as { pages?: Array<{ path?: string; title?: string }> })?.pages;
  if (!Array.isArray(pages)) return undefined;

  const useful = pages.find((p) =>
    String(p.path || "").toLowerCase().includes("useful-information")
  );
  if (!useful?.path) return undefined;

  const navItems = getNavigationItemsFromSiteData(siteData);
  const contact = navItems.find((i) => /contact/i.test(i.label));
  const parentLabel = contact?.label || "Contact Us";
  const parentHref = contact?.href || resolveContactPagePath(siteData as { pages?: Array<{ path?: string }> });

  const usefulHref = useful.path.startsWith("/") ? useful.path : `/${useful.path}`;
  const usefulLabel =
    useful.title?.trim() ||
    "Useful Information";

  const items = [
    { label: parentLabel, href: parentHref, description: parentLabel },
    { label: usefulLabel, href: usefulHref, description: usefulLabel },
  ];

  return { label: parentLabel, useDropdown: true, items };
}

export function getServicesDropdownConfig(siteData: unknown): NavDropdownConfig | undefined {
  const fromFooter = (siteData as { footerLinks?: { services?: NavDropdownConfig["items"] } })
    ?.footerLinks?.services;
  const direct = readDropdown(siteData, "servicesDropdown");
  if (direct) return direct;
  if (fromFooter?.length) {
    return { label: "Services", useDropdown: true, items: fromFooter };
  }
  return undefined;
}

export function getContactDropdownConfig(siteData: unknown): NavDropdownConfig | undefined {
  const direct = readDropdown(siteData, "contactDropdown");
  if (direct && direct.items.length >= 2) return direct;
  return synthesizeContactDropdown(siteData);
}

export function getShowroomsDropdownConfig(siteData: unknown): NavDropdownConfig | undefined {
  const direct = readDropdown(siteData, "showroomsDropdown");
  if (direct && direct.items.length >= 2) return direct;

  const pages = (siteData as { pages?: Array<{ path?: string; title?: string }> })?.pages;
  if (!Array.isArray(pages)) return undefined;

  const showroomPages = pages.filter((p) =>
    /showroom/i.test(String(p.path || "")) || /showroom/i.test(String(p.title || ""))
  );
  if (showroomPages.length < 2) return undefined;

  const navItems = getNavigationItemsFromSiteData(siteData);
  const parent =
    navItems.find((i) => /showroom/i.test(i.label)) ||
    ({ label: "SHOWROOMS", href: showroomPages[0]!.path!.startsWith("/") ? showroomPages[0]!.path! : `/${showroomPages[0]!.path}` });

  const items = showroomPages.map((p) => {
    const href = p.path!.startsWith("/") ? p.path! : `/${p.path}`;
    const label =
      p.title?.trim() ||
      href
        .split("/")
        .filter(Boolean)
        .pop()!
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    return { label, href, description: label };
  });

  return { label: parent.label, useDropdown: true, items };
}

export function isNavDropdownTrigger(
  linkLabel: string,
  config: NavDropdownConfig | undefined
): boolean {
  return (
    !!config &&
    config.useDropdown !== false &&
    Array.isArray(config.items) &&
    config.items.length > 0 &&
    linkLabel.trim().toLowerCase() === config.label.trim().toLowerCase()
  );
}
