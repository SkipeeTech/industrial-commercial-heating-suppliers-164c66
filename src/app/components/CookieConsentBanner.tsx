import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  getConsentCookie,
  setConsentCookie,
  type ConsentValue,
} from "../utils/cookie-consent";
import { Button } from "../components/Button";
import { useTheme } from "../contexts/ThemeContext";
import { generateCSSVariablesFromSiteData } from "../utils/css-variables";

export interface CookieConsentBannerProps {
  /** Required so the strip uses the same design tokens as ThemeAwareRoot / PageLayout. */
  siteData: any;
}

/**
 * Cookie strip uses site design tokens (`--bg`, `--text`, `--accent`, `--stroke`, fonts).
 * Surface is a slight lift from `--bg` toward white so body copy stays readable on dark brand
 * backgrounds without abandoning the palette.
 */
export function CookieConsentBanner({ siteData }: CookieConsentBannerProps) {
  const { theme } = useTheme();
  const cssVars = useMemo(
    () => generateCSSVariablesFromSiteData(siteData, theme),
    [siteData, theme]
  );

  const [consent, setConsentState] = useState<ConsentValue | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setConsentState(getConsentCookie());
    setMounted(true);
  }, []);

  useEffect(() => {
    const handler = () => {
      setConsentState(null);
    };

    window.addEventListener("open-cookie-banner", handler as EventListener);
    return () => {
      window.removeEventListener(
        "open-cookie-banner",
        handler as EventListener
      );
    };
  }, []);

  const setConsent = useCallback((value: ConsentValue) => {
    setConsentCookie(value);
    setConsentState(value);
  }, []);

  if (!mounted || consent !== null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[9999] flex flex-col gap-2 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-colors duration-200 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3 supports-[backdrop-filter]:backdrop-blur-md border-t border-[var(--stroke)] bg-[color-mix(in_oklab,var(--bg)_74%,white)] font-[family-name:var(--font-family)] text-[var(--text)] shadow-[0_-8px_28px_color-mix(in_srgb,var(--text)_10%,transparent)]"
      style={cssVars}
    >
      <p className="m-0 min-w-0 flex-1 text-xs leading-snug sm:text-sm [flex:1_1_280px]">
        We use cookies to remember your preferences and to improve this site.
        By clicking &quot;Accept all&quot; you allow optional analytics and marketing
        cookies (including Meta Pixel and Google Ads tags when configured for this
        site).{" "}
        <Link
          to="/cookies"
          className="font-medium text-[var(--accent)] underline decoration-[color-mix(in_srgb,var(--accent)_55%,var(--text))] underline-offset-2 transition-opacity hover:opacity-90"
        >
          Cookie policy
        </Link>
      </p>
      <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setConsent("none")}
          className="w-full sm:w-auto"
        >
          Reject non-essential
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => setConsent("all")}
          className="w-full sm:w-auto"
        >
          Accept all
        </Button>
      </div>
    </div>
  );
}
