import { resolveImageUrl } from "./resolveImageUrl";

/** Fields read by SEO helpers (partial site config). */
export interface SiteDataSeo {
  siteBaseUrl?: string;
  publicBaseUrl?: string;
  baseUrl?: string;
  businessName?: string;
  location?: string;
  pageTitle?: string;
  seoDescription?: string;
  subhead?: string;
  headline?: string;
  tagline?: string;
  pages?: Array<{ path?: string; title?: string }>;
  services?: Array<{ name?: string; description?: string; fullDescription?: string }>;
  legalPages?: Array<{ path?: string; title?: string; content?: unknown }>;
  aboutSectionDescription?: string;
  servicesSectionDescription?: string;
  contactSectionDescription?: string;
  privacyIntro?: string;
  termsIntro?: string;
  heroImageUrl?: string;
  logoUrl?: string;
  phoneNumber?: string;
  email?: string;
  businessAddress?: string;
  seoKeywords?: string[];
}

type SiteData = SiteDataSeo & Record<string, unknown>;

export interface SeoResult {
  title: string;
  description: string;
  canonicalUrl?: string;
  og: {
    title: string;
    description: string;
    type: string;
    url?: string;
    image?: string;
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    image?: string;
  };
  jsonLd: unknown[];
}

function getBaseUrl(siteData: SiteData): string | undefined {
  const raw =
    siteData.siteBaseUrl || siteData.publicBaseUrl || siteData.baseUrl;

  if (!raw || typeof raw !== "string") return undefined;
  return raw.replace(/\/+$/, "");
}

function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/** Hash routes like `/#about` map to `/about` for title/description rules. */
function routePathForSeo(pathname: string): string {
  const path = normalizePath(pathname);
  if (path.startsWith("/#")) {
    const rest = path.slice(2);
    return normalizePath(rest.startsWith("/") ? rest : `/${rest}`);
  }
  const i = path.indexOf("#");
  return i >= 0 ? normalizePath(path.slice(0, i)) : path;
}

/** Canonical URLs must not include the `#fragment`. */
function pathForCanonical(pathname: string): string {
  const path = normalizePath(pathname);
  const i = path.indexOf("#");
  return i >= 0 ? normalizePath(path.slice(0, i)) : path;
}

/** Derive path from title (e.g. "Trading Terms" -> "/trading-terms"). */
function titleToLegalPath(title: string): string {
  if (typeof title !== "string") return "";
  const segment = title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return segment ? `/${segment}` : "";
}

function getLegalPagePath(lp: unknown): string {
  const o = lp as { path?: unknown; title?: unknown };
  if (typeof o?.path === "string" && o.path.trim() !== "") {
    const p = o.path.trim();
    return p.startsWith("/") ? p : `/${p}`;
  }
  if (typeof o?.title === "string" && o.title.trim() !== "") {
    return titleToLegalPath(o.title.trim());
  }
  return "";
}

function schemaId(
  base: string | undefined,
  fragment: string
): Record<string, string> | undefined {
  if (!base) return undefined;
  const clean = base.replace(/\/+$/, "");
  return { "@id": `${clean}${fragment}` };
}

function buildPageTitle(siteData: SiteData, pathname: string): string {
  const path = routePathForSeo(pathname);
  const businessName = siteData.businessName || "Your Business";
  const location = siteData.location ? ` in ${siteData.location}` : "";
  const baseTitle =
    siteData.pageTitle || `${businessName}${location || ""}` || businessName;

  if (path === "/") {
    return baseTitle;
  }

  const pages = Array.isArray(siteData.pages) ? siteData.pages : [];
  const matchedPage = pages.find(
    (p) => p && typeof p.path === "string" && p.path === path
  );

  if (matchedPage?.title) {
    return `${matchedPage.title} | ${businessName}`;
  }

  if (path === "/services") {
    return `Services | ${businessName}`;
  }
  if (path === "/about") {
    return `About ${businessName}`;
  }
  if (path === "/contact") {
    return `Contact ${businessName}`;
  }
  if (path === "/booking" || path === "/booking/success") {
    return `Booking | ${businessName}`;
  }
  if (path === "/cookies") {
    return `Cookie Policy | ${businessName}`;
  }
  if (path === "/privacy") {
    return `Privacy Policy | ${businessName}`;
  }
  if (path === "/terms") {
    return `Terms & Conditions | ${businessName}`;
  }
  const legalPages = Array.isArray(siteData.legalPages) ? siteData.legalPages : [];
  const matchedLegal = legalPages.find(
    (lp) => lp && getLegalPagePath(lp) === path
  );
  if (matchedLegal?.title) {
    return `${matchedLegal.title} | ${businessName}`;
  }
  if (path.startsWith("/services/")) {
    const services = Array.isArray(siteData.services) ? siteData.services : [];
    const id = path.split("/")[2];
    const index = id ? parseInt(id, 10) : -1;
    const service =
      index >= 0 && index < services.length ? services[index] : undefined;
    if (service?.name) {
      return `${service.name} | ${businessName}`;
    }
    return `Service details | ${businessName}`;
  }

  return baseTitle;
}

function buildDescription(siteData: SiteData, pathname: string): string {
  const path = routePathForSeo(pathname);

  const defaultDescription =
    siteData.seoDescription ||
    siteData.subhead ||
    siteData.headline ||
    siteData.tagline ||
    "Professional services from a trusted local business.";

  if (path === "/") {
    return defaultDescription;
  }

  if (path === "/about") {
    return (
      siteData.aboutSectionDescription ||
      "Learn more about our experience, values, and team."
    );
  }

  if (path === "/services") {
    return (
      siteData.servicesSectionDescription ||
      "Browse our full range of professional services."
    );
  }

  if (path.startsWith("/services/")) {
    const services = Array.isArray(siteData.services) ? siteData.services : [];
    const id = path.split("/")[2];
    const index = id ? parseInt(id, 10) : -1;
    const service =
      index >= 0 && index < services.length ? services[index] : undefined;
    if (service?.fullDescription) return service.fullDescription;
    if (service?.description) return service.description;
    if (service?.name && siteData.location) {
      return `Professional ${service.name.toLowerCase()} services in ${siteData.location}.`;
    }
    if (service?.name) {
      return `Professional ${service.name.toLowerCase()} services.`;
    }
    return defaultDescription;
  }

  if (path === "/contact") {
    return (
      siteData.contactSectionDescription ||
      "Get in touch to request a quote or ask a question."
    );
  }

  if (path === "/booking" || path === "/booking/success") {
    return "Book an appointment or request a visit at a time that suits you.";
  }

  if (path === "/cookies") {
    return "Read how we use cookies to improve your experience and how you can manage your preferences.";
  }

  if (path === "/privacy") {
    return (
      siteData.privacyIntro ||
      "Read how we collect, use and protect personal data when you contact us, request a quote or book a service."
    );
  }

  if (path === "/terms") {
    return (
      siteData.termsIntro ||
      "Read the terms and conditions for using this website and for making enquiries or booking our services."
    );
  }

  const legalPages = Array.isArray(siteData.legalPages) ? siteData.legalPages : [];
  const matchedLegal = legalPages.find(
    (lp) => lp && getLegalPagePath(lp) === path
  );
  if (matchedLegal?.content) {
    const raw = String(matchedLegal.content);
    const stripped = raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (stripped.length > 0) {
      return stripped.length > 160 ? `${stripped.slice(0, 157)}...` : stripped;
    }
  }

  return defaultDescription;
}

function pickPreviewImage(siteData: SiteData): string | undefined {
  if (siteData.heroImageUrl) {
    return resolveImageUrl(String(siteData.heroImageUrl), "atf");
  }
  if (siteData.logoUrl) return siteData.logoUrl;
  return undefined;
}

function buildJsonLd(
  siteData: SiteData,
  pathname: string,
  canonicalUrl?: string
): unknown[] {
  const baseUrl = getBaseUrl(siteData);
  const pathForUrl = routePathForSeo(pathname);
  const url =
    canonicalUrl ||
    (baseUrl ? `${baseUrl}${normalizePath(pathForUrl)}` : undefined);

  const businessName = siteData.businessName || "Your Business";
  const telephone = siteData.phoneNumber || undefined;
  const email = siteData.email || undefined;
  const addressString = siteData.businessAddress || "";
  const location = siteData.location || "";

  const services = Array.isArray(siteData.services) ? siteData.services : [];

  const offers =
    services.length > 0
      ? services.map((service) => ({
          "@type": "Offer",
          name: service.name,
          description: service.description,
        }))
      : undefined;

  const localBusiness: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    ...schemaId(baseUrl, "#business"),
    name: businessName,
    url: baseUrl || url,
    telephone,
    email,
  };

  if (addressString || location) {
    localBusiness.address = {
      "@type": "PostalAddress",
      streetAddress: addressString || undefined,
      addressLocality: location || undefined,
    };
  }

  if (offers) {
    localBusiness.makesOffer = offers;
  }

  const webSite: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    ...schemaId(baseUrl, "#website"),
    name: businessName,
    url: baseUrl || url,
  };

  const pageTitle = buildPageTitle(siteData, pathname);
  const description = buildDescription(siteData, pathname);

  const webPage: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    ...schemaId(url, "#webpage"),
    name: pageTitle,
    description,
    url,
    ...(baseUrl
      ? {
          isPartOf: {
            "@type": "WebSite",
            url: baseUrl,
            name: businessName,
          },
        }
      : {}),
  };

  return [localBusiness, webSite, webPage];
}

export function buildSeoForPath(siteData: SiteData, pathname: string): SeoResult {
  const canonicalPath = pathForCanonical(pathname);
  const title = buildPageTitle(siteData, pathname);
  const description = buildDescription(siteData, pathname);
  const baseUrl = getBaseUrl(siteData);
  const canonicalUrl = baseUrl ? `${baseUrl}${canonicalPath}` : undefined;
  const image = pickPreviewImage(siteData);

  return {
    title,
    description,
    canonicalUrl,
    og: {
      title,
      description,
      type: canonicalPath === "/" ? "website" : "article",
      url: canonicalUrl,
      image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      image,
    },
    jsonLd: buildJsonLd(siteData, pathname, canonicalUrl),
  };
}
