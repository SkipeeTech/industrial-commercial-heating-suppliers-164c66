/**
 * Client-side cookie consent for template (same scheme as main app).
 * Use only in browser.
 */
const CONSENT_COOKIE_NAME = "cookie_consent";
const CONSENT_COOKIE_MAX_AGE_DAYS = 365;
export type ConsentValue = "all" | "essential" | "none";

/** Dispatched after consent is saved so marketing tags can load without a full reload. */
export const COOKIE_CONSENT_CHANGED_EVENT = "skipee-cookie-consent-changed";

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp("(?:^|; )" + name.replace(/[^\w-]/g, "\\$&") + "=([^;]*)")
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(
  name: string,
  value: string,
  maxAgeDays: number,
  path: string = "/"
): void {
  if (typeof document === "undefined") return;
  const maxAge = maxAgeDays * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=${path}; max-age=${maxAge}; SameSite=Lax`;
}

export function getConsentCookie(): ConsentValue | null {
  const raw = getCookie(CONSENT_COOKIE_NAME);
  if (raw === "all" || raw === "essential" || raw === "none") return raw;
  return null;
}

export function setConsentCookie(value: ConsentValue): void {
  setCookie(CONSENT_COOKIE_NAME, value, CONSENT_COOKIE_MAX_AGE_DAYS);
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: value })
    );
  }
}

export function clearConsentCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${CONSENT_COOKIE_NAME}=; path=/; max-age=0`;
}
