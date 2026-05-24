import React from "react";
import {
  sanitizeServicesHtml,
  stripHtmlToText,
} from "../../../utils/sanitize-html";
import { truncateText } from "../utils/services-utils";

function looksLikeHtml(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

interface ServiceRichTextProps {
  value?: string;
  className?: string;
  listClassName?: string;
  paragraphClassName?: string;
  preserveLegacyCommaLists?: boolean;
  maxLength?: number;
}

/**
 * Shared services copy renderer:
 * - HTML from rich editor -> sanitize + render
 * - Plain text legacy values -> keep current comma-to-list behavior (optional)
 */
export function ServiceRichText({
  value,
  className = "",
  listClassName = "",
  paragraphClassName = "",
  preserveLegacyCommaLists = false,
  maxLength,
}: ServiceRichTextProps) {
  const raw = (value ?? "").trim();
  if (!raw) return null;

  const isHtml = looksLikeHtml(raw);
  if (isHtml) {
    const plainText = stripHtmlToText(raw);
    if (maxLength) {
      const excerpt = truncateText(plainText, maxLength);
      return <p className={paragraphClassName}>{excerpt}</p>;
    }
    const sanitized = sanitizeServicesHtml(raw);
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: sanitized }}
      />
    );
  }

  const plainText = maxLength ? truncateText(raw, maxLength) : raw;
  if (!preserveLegacyCommaLists) {
    return <p className={paragraphClassName}>{plainText}</p>;
  }

  const parts = plainText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length > 1) {
    return (
      <ul className={listClassName} aria-label="Service details">
        {parts.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p className={paragraphClassName}>{plainText}</p>;
}

