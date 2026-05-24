import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteData } from "../../config/siteData";
import { buildSeoForPath } from "@/app/utils/seo";

/**
 * Component that dynamically manages document head:
 * - Title
 * - Meta description
 * - Canonical URL
 * - Open Graph / Twitter tags
 * - JSON-LD structured data
 * - Favicon / apple-touch-icon
 */
export function DocumentHead() {
  const location = useLocation();

  useEffect(() => {
    const pathnameForSeo = `${location.pathname || "/"}${location.hash || ""}`;
    const seo = buildSeoForPath(siteData, pathnameForSeo);

    document.title = seo.title;

    function upsertMetaByName(name: string, content?: string) {
      if (!content) return;
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[name="${name}"]`
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    }

    function upsertMetaByProperty(property: string, content?: string) {
      if (!content) return;
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }

    function upsertLinkRel(rel: string, href?: string) {
      const existing = document.querySelectorAll<HTMLLinkElement>(
        `link[rel="${rel}"]`
      );
      existing.forEach((link) => link.remove());

      if (!href) return;

      const link = document.createElement("link");
      link.rel = rel;
      link.href = href;
      document.head.appendChild(link);
    }

    // Basic meta
    upsertMetaByName("description", seo.description);

    // Canonical URL
    upsertLinkRel("canonical", seo.canonicalUrl);

    // Open Graph
    upsertMetaByProperty("og:title", seo.og.title);
    upsertMetaByProperty("og:description", seo.og.description);
    upsertMetaByProperty("og:type", seo.og.type);
    upsertMetaByProperty("og:url", seo.og.url);
    if (seo.og.image) {
      upsertMetaByProperty("og:image", seo.og.image);
    }

    // Twitter
    upsertMetaByName("twitter:card", seo.twitter.card);
    upsertMetaByName("twitter:title", seo.twitter.title);
    upsertMetaByName("twitter:description", seo.twitter.description);
    if (seo.twitter.image) {
      upsertMetaByName("twitter:image", seo.twitter.image);
    }

    // JSON-LD structured data
    const existingJsonLd = document.querySelectorAll<HTMLScriptElement>(
      'script[type="application/ld+json"][data-seo-jsonld="true"]'
    );
    existingJsonLd.forEach((script) => script.remove());

    if (seo.jsonLd && Array.isArray(seo.jsonLd) && seo.jsonLd.length > 0) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-jsonld", "true");
      script.text = JSON.stringify(seo.jsonLd);
      document.head.appendChild(script);
    }
  }, [location.pathname, location.hash, siteData]);

  useEffect(() => {
    const faviconUrl = siteData.faviconUrl || siteData.logoUrl || "/skipee-icon.png";

    const existingFavicons = document.querySelectorAll('link[rel*="icon"]');
    existingFavicons.forEach((link) => link.remove());

    const faviconType = /\.svg(\?|$)/i.test(faviconUrl)
      ? "image/svg+xml"
      : /\.ico(\?|$)/i.test(faviconUrl)
        ? "image/x-icon"
        : /\.jpe?g(\?|$)/i.test(faviconUrl)
          ? "image/jpeg"
          : "image/png";

    const link = document.createElement("link");
    link.rel = "icon";
    link.type = faviconType;
    link.href = faviconUrl;
    document.head.appendChild(link);

    const appleTouchIcon = document.createElement("link");
    appleTouchIcon.rel = "apple-touch-icon";
    appleTouchIcon.href = faviconUrl;
    document.head.appendChild(appleTouchIcon);
  }, [siteData]);

  return null;
}

