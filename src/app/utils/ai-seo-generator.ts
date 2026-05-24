import type { SiteDataSeo } from "@/app/utils/seo";

type SiteData = SiteDataSeo & Record<string, unknown>;

const DEFAULT_KEYWORDS = [
  "professional services",
  "trusted company",
  "reliable solutions",
] as const;

function normalizeKeywords(siteData: SiteData): string[] {
  const raw = siteData.seoKeywords;
  if (!Array.isArray(raw)) return [...DEFAULT_KEYWORDS];
  const strings = raw.filter((k): k is string => typeof k === "string" && k.trim() !== "");
  return strings.length > 0 ? strings : [...DEFAULT_KEYWORDS];
}

function getBusiness(siteData: SiteData) {
  return siteData.businessName || "our business";
}

function getLocation(siteData: SiteData) {
  return siteData.location || "";
}

/**
 * Lightweight "AI-style" SEO generator (no API needed).
 * Optional helper for templates or future CMS enrichment — primary meta tags use `buildSeoForPath`.
 */
export function generateAISeo({
  pathname,
  siteData,
}: {
  pathname: string;
  siteData: SiteData;
}) {
  const business = getBusiness(siteData);
  const location = getLocation(siteData);

  const base = `${business}${location ? ` in ${location}` : ""}`;

  const keywords = normalizeKeywords(siteData);

  function pickKeyword(index: number) {
    return keywords[index % keywords.length]!;
  }

  const templates: Record<string, { title: string; description: string; content: string }> = {
    "/": {
      title: `${business} | Professional Services${location ? ` in ${location}` : ""}`,
      description: `Discover ${business} offering professional services${location ? ` in ${location}` : ""}. Fast, reliable and high-quality solutions.`,
      content: `
        ${business} provides high-quality, reliable and professional services designed for modern needs.
        We focus on ${pickKeyword(0)}, ${pickKeyword(1)}, and long-term customer satisfaction.

        Our platform ensures fast response times, smooth user experience, and consistent service quality.

        Whether you are an individual or business, ${base} delivers tailored solutions that match your goals.
      `,
    },

    "/#services": {
      title: `Services | ${business}${location ? ` in ${location}` : ""}`,
      description: `Explore professional services offered by ${business}${location ? ` in ${location}` : ""}. Tailored solutions for every need.`,
      content: `
        Our services are designed to cover a wide range of customer needs.
        ${business} focuses on delivering scalable, efficient, and reliable solutions.

        We specialize in ${pickKeyword(0)} and ${pickKeyword(2)} to ensure maximum value for clients.

        Every service is structured to provide clarity, efficiency, and measurable results.
      `,
    },

    "/#about": {
      title: `About ${business}`,
      description: `Learn more about ${business}, our mission, values, and professional background.`,
      content: `
        ${business} is built on trust, quality, and long-term client relationships.
        Our mission is to deliver consistent and reliable services that solve real problems.

        We believe in ${pickKeyword(1)} and continuous improvement.

        Our team is dedicated to providing excellent service experience across every interaction.
      `,
    },

    "/#contact": {
      title: `Contact ${business}`,
      description: `Contact ${business} for inquiries, support, or service requests.`,
      content: `
        Contact ${business} for any questions or service requests.
        Our team is ready to assist you with fast and professional support.

        We value communication and aim to respond quickly to all inquiries.

        ${base} ensures every customer gets the attention they deserve.
      `,
    },
  };

  return (
    templates[pathname] || {
      title: `${business} | Professional Services`,
      description: `Professional services by ${business}.`,
      content: `
      ${business} provides reliable and professional services.
      We focus on quality, efficiency, and customer satisfaction.

      Our solutions are designed to meet modern business and personal needs.
    `,
    }
  );
}
