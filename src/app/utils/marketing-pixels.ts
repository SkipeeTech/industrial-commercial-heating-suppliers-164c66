/**
 * Meta Pixel + Google Ads (gtag) for variant template — driven by siteData from CMS/deploy.
 */

import { getConsentCookie } from "./cookie-consent";

type SiteDataMarketing = {
  metaPixelEnabled?: boolean;
  metaPixelId?: string;
  googleAdsEnabled?: boolean;
  googleAdsConversionId?: string;
  googleAdsConversionLabel?: string;
};

let metaLeadTrackingEnabled = false;
let googleConversionSendTo: string | null = null;

let metaInitDone = false;
let googleInitDone = false;

function trimStr(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function injectMetaPixel(pixelId: string): void {
  if (typeof window === "undefined" || metaInitDone) return;
  const w = window as Window & { fbq?: (...args: unknown[]) => void };
  if (w.fbq) {
    try {
      w.fbq("init", pixelId);
      w.fbq("track", "PageView");
    } catch {
      /* ignore */
    }
    metaInitDone = true;
    metaLeadTrackingEnabled = true;
    return;
  }

  const idJson = JSON.stringify(pixelId);
  const code = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${idJson});
fbq('track', 'PageView');`;

  const s = document.createElement("script");
  s.textContent = code;
  document.head.appendChild(s);

  metaInitDone = true;
  metaLeadTrackingEnabled = true;
}

function injectGoogleAds(awId: string, label: string): void {
  if (typeof window === "undefined" || googleInitDone) return;

  const sendTo = `${awId.replace(/\/$/, "")}/${label.replace(/^\//, "")}`;
  googleConversionSendTo = sendTo;

  const w = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function gtag(...args: unknown[]) {
      w.dataLayer!.push(args);
    };
  }

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${encodeURIComponent(awId)}"]`)) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(awId)}`;
    document.head.appendChild(s);
  }

  w.gtag("js", new Date());
  w.gtag("config", awId);
  googleInitDone = true;
}

/**
 * Load scripts once per page load when CMS flags + IDs are set.
 */
export function initMarketingPixels(siteData: SiteDataMarketing | null | undefined): void {
  if (typeof window === "undefined") return;

  if (getConsentCookie() !== "all") {
    metaLeadTrackingEnabled = false;
    googleConversionSendTo = null;
    return;
  }

  const metaOn = siteData?.metaPixelEnabled === true;
  const pixelId = trimStr(siteData?.metaPixelId);
  if (metaOn && /^\d{10,20}$/.test(pixelId)) {
    injectMetaPixel(pixelId);
  } else {
    metaLeadTrackingEnabled = false;
  }

  const googleOn = siteData?.googleAdsEnabled === true;
  const awId = trimStr(siteData?.googleAdsConversionId);
  const label = trimStr(siteData?.googleAdsConversionLabel);
  if (googleOn && awId.startsWith("AW-") && label.length > 0) {
    injectGoogleAds(awId, label);
  } else {
    googleConversionSendTo = null;
  }
}

/**
 * Fire after server-confirmed lead/booking success only.
 */
export function trackMarketingLead(): void {
  if (typeof window === "undefined") return;
  if (getConsentCookie() !== "all") return;

  const w = window as Window & {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  };

  if (metaLeadTrackingEnabled && typeof w.fbq === "function") {
    try {
      w.fbq("track", "Lead");
    } catch {
      /* ignore */
    }
  }

  if (googleConversionSendTo && typeof w.gtag === "function") {
    try {
      w.gtag("event", "conversion", { send_to: googleConversionSendTo });
    } catch {
      /* ignore */
    }
  }
}
