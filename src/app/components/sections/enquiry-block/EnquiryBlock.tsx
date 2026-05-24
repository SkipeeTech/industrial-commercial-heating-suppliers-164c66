/**
 * Combined enquiry block: per-page testimonial + phone CTA + contact form + map.
 */

import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import {
  formatPhoneNumber,
  getTelUrl,
} from "../../contact/utils/contact-utils";
import {
  isEnquiryBlockExplicitlyDisabled,
  pageIdFromPathname,
  resolvePageTestimonial,
} from "../../../utils/enquiry-block-active";
import { isJunkTestimonialQuote } from "../../../utils/junk-testimonial-quote";

export type EnquiryBlockProps = {
  quote?: string;
  author?: string;
  role?: string;
  phone?: string;
  mapEmbedUrl?: string;
  latitude?: number | string;
  longitude?: number | string;
};

type PageTestimonial = { quote: string; author?: string; role?: string };

type SiteDataShape = EnquiryBlockProps & {
  enquiryBlockEnabled?: boolean | string;
  pageTestimonials?: Record<string, PageTestimonial>;
  pages?: SitePageRow[];
  phoneNumber?: string;
  websiteId?: string;
  apiBaseUrl?: string;
  sectionTokens?: Record<string, unknown>;
  mapEmbedUrl?: string;
  latitude?: number | string;
  longitude?: number | string;
};

type SitePageRow = { id?: string; path?: string };

function hasValidMapUrl(mapEmbedUrl?: string): boolean {
  if (!mapEmbedUrl || typeof mapEmbedUrl !== "string") return false;
  const url = mapEmbedUrl.trim();
  if (!url || /YOUR_GOOGLE_MAPS_API_KEY/.test(url)) return false;
  return (
    url.includes("google.com/maps/embed") ||
    /google\.com\/maps.*output=embed/i.test(url) ||
    /maps\.google\.com\/maps/i.test(url)
  );
}

const ENQUIRY_FORM_FIELDS = [
  { name: "name", label: "Name", type: "text" as const, required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: false },
];

export function EnquiryBlock({ siteData }: { siteData: SiteDataShape }) {
  const {
    quote: quoteProp,
    author: authorProp,
    role: roleProp,
    phone: phoneProp,
    mapEmbedUrl: mapProp,
    latitude: latProp,
    longitude: lngProp,
  } = siteData;
  const location = useLocation();
  const pageId = pageIdFromPathname(location.pathname, siteData.pages);

  const pageT = resolvePageTestimonial(
    siteData.pageTestimonials,
    pageId,
    siteData.pages
  );
  const quoteRaw = quoteProp?.trim() || pageT?.quote?.trim() || "";
  const quote = isJunkTestimonialQuote(quoteRaw)
    ? ""
    : quoteRaw
        .replace(/(\d{3})\s*(0800)/g, "$1 or $2")
        .replace(/(928)(0800)/g, "$1 or $2");
  const author = authorProp?.trim() || pageT?.author?.trim() || "Customer";
  const role = roleProp?.trim() || pageT?.role?.trim();
  const resolvePhoneList = (): string[] => {
    const raw = (siteData as { phoneNumbers?: string[] }).phoneNumbers;
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.filter((p) => typeof p === "string" && p.trim());
    }
    const bd = (siteData as { businessDetails?: { phoneNumbers?: string[] } }).businessDetails;
    if (Array.isArray(bd?.phoneNumbers) && bd.phoneNumbers.length > 0) {
      return bd.phoneNumbers.filter((p) => p?.trim());
    }
    const single = String(phoneProp || siteData.phoneNumber || "").trim();
    if (!single) return [];
    if (/\s+or\s+/i.test(single)) {
      return single.split(/\s+or\s+/i).map((p) => p.trim()).filter(Boolean);
    }
    const merged = single.match(/^(0\d{4}\s?\d{3}\s?\d{3})(0800\s?\d{3}\s?\d{4})$/);
    if (merged) return [merged[1].trim(), merged[2].trim()];
    return [single];
  };
  const phoneList = resolvePhoneList();
  const phone = phoneList[0] || "";
  const mapEmbedUrl = mapProp || siteData.mapEmbedUrl;
  const businessAddress = String(
    (siteData as { businessAddress?: string }).businessAddress || ""
  ).trim();

  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const styleVars = useMemo(
    () =>
      getSectionStyleVars(
        (siteData.sectionTokens as Record<string, unknown> | undefined)?.enquiryBlock as
          | Record<string, string>
          | undefined
      ),
    [siteData.sectionTokens]
  );

  const displayPhone = formatPhoneNumber(phone);
  const validMap = hasValidMapUrl(mapEmbedUrl);

  // Section is only mounted when listed on the page; require quote, not a second enabled check
  // (deployed siteData may lag CMS until redeploy).
  if (isEnquiryBlockExplicitlyDisabled(siteData.enquiryBlockEnabled)) return null;
  if (!quote?.trim()) return null;

  const inputClass =
    "w-full rounded-none border border-[var(--stroke)] bg-[var(--surface)] px-3 py-3 font-[family-name:var(--font-family)] text-base text-[var(--text)] outline-none";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const websiteId = siteData.websiteId;
    if (!websiteId) {
      setStatus("error");
      setErrorMessage("Website ID missing. Please contact support.");
      return;
    }
    setStatus("submitting");
    setErrorMessage(null);
    const apiBaseUrl = siteData.apiBaseUrl || "https://sites.skipee.co.uk";
    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ websiteId, formData: values }),
      });
      const contentType = response.headers.get("content-type");
      if (!contentType?.includes("application/json")) {
        throw new Error("Server returned an invalid response. Please try again.");
      }
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry");
      }
      const { trackMarketingLead } = await import("@/app/utils/marketing-pixels");
      trackMarketingLead();
      setStatus("success");
      setValues({ name: "", email: "", phone: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section
      id="enquiry-block"
      className="w-full bg-[var(--bg)]"
      style={styleVars}
    >
      <div className={`${CONTENT_PADDING_X} py-12 md:py-16`}>
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <blockquote className="border-l-4 border-[var(--accent)] pl-6">
              <p className="font-[family-name:var(--font-family)] text-lg italic leading-relaxed text-[var(--text)] md:text-xl">
                &ldquo;{quote}&rdquo;
              </p>
            </blockquote>
            <p className="mt-4 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)]">
              {author}
            </p>
            {role ? (
              <p className="mt-1 font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-80">
                {role}
              </p>
            ) : null}
          </div>

          <div>
            {phoneList.length > 0 ? (
              <div className="mb-6 flex flex-col gap-3">
                <p className="font-[family-name:var(--font-family)] text-base font-medium text-[var(--text)]">
                  For more information, call us:
                </p>
                {phoneList.map((num) => (
                  <a
                    key={num}
                    href={getTelUrl(num)}
                    className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--accent)] no-underline hover:opacity-80"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden />
                    {formatPhoneNumber(num)}
                  </a>
                ))}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ENQUIRY_FORM_FIELDS.map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={`enquiry-${field.name}`}
                      className="mb-1 block font-[family-name:var(--font-family)] text-sm font-medium text-[var(--text)]"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`enquiry-${field.name}`}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      value={values[field.name as keyof typeof values]}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-1 block font-[family-name:var(--font-family)] text-sm font-medium text-[var(--text)]"
                >
                  Request
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full max-w-xs rounded-md border-0 bg-[var(--accent)] px-6 py-4 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--surface)] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? "Sending..." : "Send Enquiry"}
              </button>
              {status === "success" ? (
                <p className="text-base text-green-700">
                  Thank you for your enquiry. We&apos;ll get back to you soon.
                </p>
              ) : null}
              {status === "error" && errorMessage ? (
                <p className="text-base text-red-700">{errorMessage}</p>
              ) : null}
            </form>
          </div>
        </div>
      </div>

      <div className="w-full">
        <div className="relative h-[480px] w-full overflow-hidden md:h-[600px]">
          {validMap ? (
            <iframe
              src={mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Business Location Map"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)]">
              <div className="max-w-2xl px-4 text-center">
                <MapPin className="mx-auto mb-4 h-12 w-12 text-[var(--text)] opacity-60" />
                {businessAddress ? (
                  <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90">
                    {businessAddress}
                  </p>
                ) : (
                  <p className="font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-80">
                    Map location unavailable
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
