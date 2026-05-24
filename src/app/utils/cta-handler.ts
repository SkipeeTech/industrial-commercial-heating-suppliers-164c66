/**
 * Shared CTA action handler for hero, navbar, and generic sections.
 * Supports: scroll, tel, email, external, booking (when enabled), contact, phone (from siteData).
 */

import { normalizeScrollTarget, performScrollCta } from "./resolve-scroll-cta";
import { resolveContactPagePath } from "./resolve-contact-page-path";

export type CtaAction = (params: {
  siteData: any;
  cta: { type?: string; target?: string; label?: string };
  navigate: (path: string) => void;
  isBookingEnabled: boolean;
}) => void;

function isBookingCTA(text: string): boolean {
  const bookingKeywords = [
    "book",
    "booking",
    "schedule",
    "appointment",
    "consultation",
  ];
  return bookingKeywords.some((keyword) =>
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

function isContactCTA(text: string): boolean {
  const contactKeywords = ["quote", "contact", "enquiry", "enquire"];
  return contactKeywords.some((keyword) =>
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

function isPhoneCTA(text: string): boolean {
  const phoneKeywords = ["learn more", "call", "phone", "ring"];
  return phoneKeywords.some((keyword) =>
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

/**
 * Handle CTA click: scroll, tel, email, external, booking, contact, or phone.
 * Use from hero, navbar, and generic sections with same type/target/label config.
 */
export const handleCtaAction: CtaAction = ({
  siteData,
  cta,
  navigate,
  isBookingEnabled,
}) => {
  if (cta?.type === "scroll") {
    const target = normalizeScrollTarget(cta?.target ?? "").trim();
    performScrollCta({
      siteData,
      navigate,
      target: target || "contact",
    });
    return;
  }
  if (cta?.type === "tel" && cta?.target) {
    window.location.href = `tel:${cta.target.replace(/\s/g, "")}`;
    return;
  }
  if (cta?.type === "external" && cta?.target) {
    window.open(
      cta.target.startsWith("http") ? cta.target : `https://${cta.target}`,
      "_blank"
    );
    return;
  }
  if (cta?.type === "email" && cta?.target) {
    window.location.href = `mailto:${cta.target}`;
    return;
  }
  if (cta?.type === "booking" && isBookingEnabled) {
    navigate("/booking");
    return;
  }
  const label = cta?.label ?? "";
  if (isBookingEnabled && isBookingCTA(label)) {
    navigate("/booking");
    return;
  }
  if (isContactCTA(label)) {
    navigate(resolveContactPagePath(siteData));
    return;
  }
  if (isPhoneCTA(label)) {
    const phone =
      siteData?.phoneNumber || siteData?.phoneNumbers?.[0] || "";
    if (phone)
      window.location.href = `tel:${phone.replace(/\s/g, "")}`;
  }
};
