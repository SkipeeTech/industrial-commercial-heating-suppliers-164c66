/**
 * Cookie list for template Cookie Policy page (aligned with main app TEMPLATE_COOKIES).
 */
export type CookieType = "essential" | "preference" | "analytics" | "marketing";

export type CookieEntry = {
  name: string;
  purpose: string;
  duration: string;
  type: CookieType;
};

export const TEMPLATE_COOKIES: CookieEntry[] = [
  {
    name: "cookie_consent",
    purpose: "Stores your cookie consent choice so we do not ask again.",
    duration: "1 year",
    type: "essential",
  },
  {
    name: "sidebar_state",
    purpose: "Remembers whether the sidebar is open or collapsed.",
    duration: "7 days",
    type: "preference",
  },
];

export function groupCookiesByType(
  cookies: CookieEntry[]
): Record<CookieType, CookieEntry[]> {
  const groups: Record<CookieType, CookieEntry[]> = {
    essential: [],
    preference: [],
    analytics: [],
    marketing: [],
  };
  for (const c of cookies) {
    groups[c.type].push(c);
  }
  return groups;
}
