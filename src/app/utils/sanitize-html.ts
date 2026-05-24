/**
 * Sanitize HTML for safe display of legal content (Terms, Privacy) from rich text editor.
 * Allowlist: basic text formatting and structure only; no script, iframe, or event handlers.
 */

import DOMPurify from "dompurify";

const LEGAL_ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "mark",
  "code",
  "blockquote",
  "hr",
  "a",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "span",
  "div",
];

const ALLOWED_ATTR = ["href", "title", "target", "rel"];
const SERVICES_ALLOWED_TAGS = ["p", "br", "strong", "b", "em", "i", "a", "ul", "ol", "li"];

/** Strip tags for environments without DOM (e.g. SSR or build). */
function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeLegalHtml(html: string): string {
  if (!html || typeof html !== "string") return "";
  if (typeof window === "undefined") {
    return stripTags(html);
  }
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: LEGAL_ALLOWED_TAGS,
    ALLOWED_ATTR,
  });
}

export function sanitizeServicesHtml(html: string): string {
  if (!html || typeof html !== "string") return "";
  if (typeof window === "undefined") {
    return stripTags(html);
  }
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: SERVICES_ALLOWED_TAGS,
    ALLOWED_ATTR,
  });
}

export function stripHtmlToText(html: string): string {
  if (!html || typeof html !== "string") return "";
  return stripTags(html);
}
