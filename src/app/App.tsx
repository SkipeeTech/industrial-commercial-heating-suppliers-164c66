import React, { Suspense, useEffect, useMemo } from "react";
import type { ComponentType } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { SectionRenderer } from "@/app/components/SectionRenderer";
import { Button } from "@/app/components/Button";
import { DocumentHead } from "@/app/components/DocumentHead";
import { prepareAppData } from "@/app/utils/app-data";
import { ThemeProvider, useTheme } from "@/app/contexts/ThemeContext";
import { generateCSSVariablesFromSiteData } from "@/app/utils/css-variables";
import { generateLayoutRuntimeStyles } from "@/app/utils/layout-runtime-styles";
import { CookieConsentBanner } from "@/app/components/CookieConsentBanner";
import { StickyContactRail } from "@/app/components/StickyContactRail";
import { ErrorBoundary } from "@/app/components/ErrorBoundary";
import type { GenericLegalPageConfig } from "@/app/pages/GenericLegalPage";
import type { PageConfig } from "@/app/types/variant-config";
import {
  COOKIE_CONSENT_CHANGED_EVENT,
} from "@/app/utils/cookie-consent";
import { getHomePathFromSiteData, normalizePagePath } from "./utils/page-utils";
import { injectEnquiryBlockInSectionList } from "./utils/enquiry-block-active";
import { scrollToSectionById } from "./utils/scroll-to-section";
import { requestBelowHeroSections } from "./hooks/request-below-hero-sections";
import {
  isScrollRevealEnabled,
  scrollRevealVariantForIndex,
  shouldScrollRevealSection,
} from "./utils/scroll-reveal";
import { initMarketingPixels } from "@/app/utils/marketing-pixels";

const BookingPage = React.lazy(async () => {
  const mod = await import("@/app/pages/BookingPage");
  return { default: mod.BookingPage };
});
const BookingSuccessPage = React.lazy(async () => {
  const mod = await import("@/app/pages/BookingSuccessPage");
  return { default: mod.BookingSuccessPage };
});
const CookiePolicyPage = React.lazy(async () => {
  const mod = await import("@/app/pages/CookiePolicyPage");
  return { default: mod.CookiePolicyPage };
});
const GenericLegalPage = React.lazy(async () => {
  const mod = await import("@/app/pages/GenericLegalPage");
  return {
    default: mod.GenericLegalPage as ComponentType<{
      config: GenericLegalPageConfig;
    }>,
  };
});
const PrivacyPolicyPage = React.lazy(async () => {
  const mod = await import("@/app/pages/PrivacyPolicyPage");
  return { default: mod.PrivacyPolicyPage };
});
const TermsPage = React.lazy(async () => {
  const mod = await import("@/app/pages/TermsPage");
  return { default: mod.TermsPage };
});
const ServiceDetailPage = React.lazy(async () => {
  const mod = await import("@/app/pages/ServiceDetailPage");
  return { default: mod.ServiceDetailPage };
});
const DynamicPage = React.lazy(async () => {
  const mod = await import("@/app/pages/DynamicPage");
  return {
    default: mod.DynamicPage as ComponentType<{ pageConfig: PageConfig }>,
  };
});
const NotFoundPage = React.lazy(async () => {
  const mod = await import("@/app/pages/NotFoundPage");
  return { default: mod.NotFoundPage };
});

function useManualScrollRestoration() {
  useEffect(() => {
    if (!("scrollRestoration" in history)) return;
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = prev;
    };
  }, []);
}

/**
 * Scrolls window to top on route change. Must be used inside BrowserRouter.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useManualScrollRestoration();

  useEffect(() => {
    const fragment = hash?.replace(/^#/, "").trim() ?? "";
    if (fragment) {
      requestBelowHeroSections();
      const tryScroll = () => {
        if (document.getElementById(fragment)) {
          scrollToSectionById(fragment);
          return true;
        }
        return false;
      };
      requestAnimationFrame(() => {
        if (!tryScroll()) {
          window.setTimeout(() => tryScroll(), 80);
        }
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** Single-page home: honour #section on load/refresh without jumping to top first. */
function SinglePageHashScroll() {
  const { pathname, hash } = useLocation();
  useManualScrollRestoration();

  useEffect(() => {
    if (pathname !== "/") return;
    const fragment = hash?.replace(/^#/, "").trim() ?? "";
    if (!fragment) return;
    requestBelowHeroSections();
    const tryScroll = () => {
      if (document.getElementById(fragment)) {
        scrollToSectionById(fragment);
        return true;
      }
      return false;
    };
    requestAnimationFrame(() => {
      if (!tryScroll()) window.setTimeout(() => tryScroll(), 80);
    });
  }, [pathname, hash]);

  return null;
}

/**
 * Build the expanded section list for single-page mode.
 * Injects "generic:sectionId" entries after sections when a generic section has insertAfterSectionId set.
 * The "generic" entry in singlePageSections renders the default generic block (sections without insertAfterSectionId).
 *
 * NOTE: Must match lib/utils/section-order.ts buildSinglePageSectionList in the app codebase.
 */
function buildSinglePageSectionList(siteData: any): string[] {
  const singlePageSections = siteData?.singlePageSections ?? [];
  const genericSections = siteData?.genericSections ?? [];
  const expanded: string[] = [];

  for (const sectionId of singlePageSections) {
    expanded.push(sectionId);
    if (sectionId !== "generic") {
      genericSections.forEach((section: any, index: number) => {
        if (section.insertAfterSectionId === sectionId) {
          expanded.push("generic:" + (section.id || `generic-${index}`));
        }
      });
    }
  }

  return injectEnquiryBlockInSectionList(expanded, siteData, "home");
}

const RESERVED_LEGAL_PATHS = new Set([
  "/",
  "/privacy",
  "/terms",
  "/cookies",
  "/booking",
  "/booking/success",
]);

/** Slugify title for URL path (e.g. "Trading Terms" -> "trading-terms"). */
function slugifyTitle(title: string): string {
  if (typeof title !== "string") return "";
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Derive path from title (e.g. "Trading Terms" -> "/trading-terms"). */
function titleToLegalPath(title: string): string {
  const segment = slugifyTitle(title);
  return segment ? `/${segment}` : "";
}

function normalizeLegalPath(path: string): string {
  const p = typeof path === "string" ? path.trim() : "";
  if (!p) return "";
  const withLeading = p.startsWith("/") ? p : `/${p}`;
  return withLeading.endsWith("/") && withLeading.length > 1
    ? withLeading.slice(0, -1)
    : withLeading;
}

function getValidLegalPages(siteData: any): Array<{ path: string; title: string; content: string }> {
  const list = Array.isArray(siteData?.legalPages) ? siteData.legalPages : [];
  return list
    .filter(
      (lp: any) =>
        lp &&
        typeof lp.title === "string" &&
        lp.title.trim() !== ""
    )
    .map((lp: any) => {
      const title = String(lp.title).trim();
      const path =
        typeof lp.path === "string" && lp.path.trim() !== ""
          ? normalizeLegalPath(lp.path)
          : titleToLegalPath(title);
      return { path, title, content: typeof lp.content === "string" ? lp.content : "" };
    })
    .filter(
      (lp: { path: string; title: string; content: string }) =>
        lp.path !== "" && !RESERVED_LEGAL_PATHS.has(lp.path)
    );
}

/** Applies theme-aware CSS variables and transition to the root; used for single-page home. */
function ThemeAwareRoot({
  siteData,
  children,
}: {
  siteData: any;
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const styleVars = useMemo(
    () => generateCSSVariablesFromSiteData(siteData, theme),
    [siteData, theme]
  );
  const layoutRuntimeStyles = useMemo(
    () => generateLayoutRuntimeStyles(siteData),
    [siteData]
  );

  useEffect(() => {
    if (!isDev || typeof window === "undefined") return;

    const page = document.getElementById("PAGE");
    const root = document.documentElement;
    const body = document.body;
    const pageStyles = page ? window.getComputedStyle(page) : null;
    const rootStyles = window.getComputedStyle(root);
    const bodyStyles = window.getComputedStyle(body);
    const requestedFamily = String(siteData?.fontFamily ?? "Roboto");
    const requestedWeight = String(siteData?.fontWeight ?? 400);

    console.log("[FONT_DEBUG][runtime] requested siteData", {
      requestedFamily,
      requestedWeight,
      theme,
    });
    console.log("[FONT_DEBUG][runtime] computed", {
      rootCssVarFontFamily: rootStyles.getPropertyValue("--font-family").trim(),
      rootCssVarFontWeight: rootStyles.getPropertyValue("--font-weight").trim(),
      pageCssVarFontFamily: pageStyles?.getPropertyValue("--font-family").trim(),
      pageCssVarFontWeight: pageStyles?.getPropertyValue("--font-weight").trim(),
      bodyFontFamily: bodyStyles.fontFamily,
      bodyFontWeight: bodyStyles.fontWeight,
      pageFontFamily: pageStyles?.fontFamily,
      pageFontWeight: pageStyles?.fontWeight,
    });

    if (document.fonts?.check) {
      console.log("[FONT_DEBUG][runtime] FontFaceSet checks", {
        regularLoaded: document.fonts.check(`16px "${requestedFamily}"`),
        boldLoaded: document.fonts.check(`700 16px "${requestedFamily}"`),
        italicLoaded: document.fonts.check(`italic 16px "${requestedFamily}"`),
      });
    } else {
      console.warn("[FONT_DEBUG][runtime] document.fonts.check is unavailable in this browser");
    }
  }, [siteData, theme]);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        ...styleVars,
        background: "var(--bg)",
        transition: "background-color 0.25s ease, color 0.25s ease",
      }}
    >
      <div id="PAGE" className="w-full overflow-x-hidden" style={styleVars}>
        {layoutRuntimeStyles ? <style>{layoutRuntimeStyles}</style> : null}
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// SINGLE PAGE APP (Default mode)
// ============================================================================

const isDev = process.env.NODE_ENV === "development";

function useMarketingPixelsInit(siteData: any) {
  useEffect(() => {
    const run = () => initMarketingPixels(siteData);
    run();
    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, run);
    return () =>
      window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, run);
  }, [siteData]);
}

type SinglePageAppProps = {
  siteData: any;
};

function SinglePageSectionList({ siteData }: { siteData: any }) {
  const sections = buildSinglePageSectionList(siteData).filter(
    (sectionId: string) =>
      sectionId !== "sliderTestimonials" ||
      siteData?.sliderTestimonialsEnabled !== false
  );
  const pageHasHero = sections.includes("hero");

  const revealOn = isScrollRevealEnabled(siteData);
  let revealIndex = 0;

  return (
    <>
      {sections.map((sectionId, index) => {
        const useReveal = revealOn && shouldScrollRevealSection(sectionId);
        const revealVariant = useReveal
          ? scrollRevealVariantForIndex(revealIndex++)
          : undefined;
        return (
          <SectionRenderer
            key={`${sectionId}-${index}`}
            sectionId={sectionId}
            siteData={siteData}
            Button={Button}
            pageHasHero={pageHasHero}
            scrollRevealVariant={revealVariant}
          />
        );
      })}
    </>
  );
}

function SinglePageApp({ siteData }: SinglePageAppProps) {
  useMarketingPixelsInit(siteData);

  try {
    if (isDev) {
      console.log("[SINGLE_PAGE_APP] 🚀 Initializing SinglePageApp...");
    }

    return (
      <ErrorBoundary>
        <BrowserRouter>
          <SinglePageHashScroll />
          <DocumentHead />
          <CookieConsentBanner siteData={siteData} />
          <StickyContactRail config={siteData.stickyContactRail ?? { enabled: false }} />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/booking" element={<BookingPage />} />
              <Route
                path="/booking/success"
                element={<BookingSuccessPage />}
              />
              <Route path="/cookies" element={<CookiePolicyPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              {getValidLegalPages(siteData).map((lp) => (
                <Route
                  key={lp.path}
                  path={lp.path}
                  element={<GenericLegalPage config={lp} />}
                />
              ))}

              <Route
                path="/"
                element={
                  <ThemeAwareRoot siteData={siteData}>
                    <SinglePageSectionList siteData={siteData} />
                  </ThemeAwareRoot>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    );
  } catch (error) {
    console.error("[SINGLE_PAGE_APP] ❌ Error in SinglePageApp:", error);
    console.error("[SINGLE_PAGE_APP] ❌ Error details:", {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>Single Page App Error</h1>
        <p>An error occurred while rendering the single page app.</p>
        <pre style={{ textAlign: "left", background: "#f5f5f5", padding: "1rem", borderRadius: "4px" }}>
          {error instanceof Error ? error.message : String(error)}
        </pre>
      </div>
    );
  }
}

// ============================================================================
// MULTI PAGE APP (Routing mode)
// ============================================================================

type MultiPageAppProps = { siteData: any };

function MultiPageApp({ siteData }: MultiPageAppProps) {
  useMarketingPixelsInit(siteData);

  // No fallback: use siteData.pages only; empty array when missing.
  const pages =
    Array.isArray(siteData?.pages) && siteData.pages.length > 0
      ? siteData.pages
      : [];

  const hasRootPage = pages.some(
    (p: PageConfig) => normalizePagePath(p.path) === "/"
  );
  const canonicalHomePath = getHomePathFromSiteData(siteData);
  const redirectRootToHome =
    canonicalHomePath !== "/" && !hasRootPage;

  if (isDev) {
    console.log("[MULTI_PAGE_APP] 📄 Pages configuration:", {
      pagesCount: pages.length,
      pages: pages.map((p: PageConfig) => ({
        id: p.id,
        path: p.path,
        sectionsCount: p.sections.length,
      })),
    });
  }

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <DocumentHead />
          <CookieConsentBanner siteData={siteData} />
          <StickyContactRail config={siteData.stickyContactRail ?? { enabled: false }} />
          <Suspense fallback={null}>
          <Routes>
            {/* Booking page route - placed before dynamic routes */}
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/booking/success" element={<BookingSuccessPage />} />
            <Route path="/cookies" element={<CookiePolicyPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            {getValidLegalPages(siteData).map((lp) => (
              <Route
                key={lp.path}
                path={lp.path}
                element={<GenericLegalPage config={lp} />}
              />
            ))}

            {redirectRootToHome ? (
              <Route
                path="/"
                element={<Navigate to={canonicalHomePath} replace />}
              />
            ) : null}

            {/* Dynamic routes from pages configuration */}
            {pages.map((page: PageConfig) => (
              <Route
                key={page.id}
                path={page.path}
                element={<DynamicPage pageConfig={page} />}
              />
            ))}

            {/* Special dynamic route for service detail pages */}
            <Route
              path="/services/:serviceId"
              element={<ServiceDetailPage />}
            />

            {/* 404 catch-all */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

export default function App() {
  try {
    if (isDev) {
      console.log("[APP] 🚀 App component initializing...");
    }
    
    // Prepare app data - siteData is now the single source of truth
    let appData;
    try {
      appData = prepareAppData();
      if (isDev) {
        console.log("[APP] ✅ prepareAppData() completed");
      }
    } catch (error) {
      console.error("[APP] ❌ Error in prepareAppData():", error);
      throw error;
    }

    const { siteData } = appData;
    if (isDev) {
      console.log("[APP] 📦 siteData extracted:", {
        hasSiteData: !!siteData,
        businessName: siteData?.businessName,
        pageMode: siteData?.pageMode,
      });
    }

    // Determine page mode (default to 'single' for backward compatibility)
    const pageMode = siteData?.pageMode || "single";
    const hasPages =
      Array.isArray(siteData?.pages) && siteData.pages.length > 0;
    const useMultiPage = pageMode === "multi" && hasPages;
    if (isDev) {
      console.log("[APP] 📄 Page mode:", pageMode, "hasPages:", hasPages);
    }

    if (useMultiPage) {
      if (isDev) {
        console.log("[APP] 🎯 Rendering MultiPageApp");
      }
      return (
        <ThemeProvider>
          <MultiPageApp siteData={siteData} />
        </ThemeProvider>
      );
    }

    if (isDev) {
      console.log("[APP] 🎯 Rendering SinglePageApp");
    }
    return (
      <ThemeProvider>
        <SinglePageApp siteData={siteData} />
      </ThemeProvider>
    );
  } catch (error) {
    console.error("[APP] ❌ CRITICAL ERROR in App component:", error);
    console.error("[APP] ❌ Error details:", {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : undefined,
    });
    
    // Return error boundary UI
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>Application Error</h1>
        <p>An error occurred while loading the application.</p>
        <pre style={{ textAlign: "left", background: "#f5f5f5", padding: "1rem", borderRadius: "4px" }}>
          {error instanceof Error ? error.message : String(error)}
        </pre>
      </div>
    );
  }
}
