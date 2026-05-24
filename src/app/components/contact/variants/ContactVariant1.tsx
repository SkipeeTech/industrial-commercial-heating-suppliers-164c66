/**
 * VARIANT 1: Centered form + stacked contact info (inspired by two-column contact layouts)
 * — Info column: icon rows; form column: panel with left accent band (var(--accent))
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Mail, Phone, Clock, MessageCircle } from "lucide-react";
import { useContactData } from "../hooks/useContactData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ContactForm } from "../components/ContactForm";
import { getTelUrl } from "../utils/contact-utils";
import type { ContactVariantProps } from "../types";

const iconSlotClass =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[var(--stroke)] bg-[color-mix(in_srgb,var(--surface)_88%,var(--bg))] transition-colors duration-200 group-hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--stroke))]";

const labelClass =
  "mb-1 font-[family-name:var(--font-family)] text-xs font-bold uppercase tracking-widest text-[var(--text)] opacity-75";

const valueClass =
  "font-[family-name:var(--font-family)] break-words text-base font-medium leading-snug text-[var(--text)] sm:text-lg lg:text-xl";

const SUBTITLE_CLASS =
  "mb-3 block font-[family-name:var(--font-family)] text-sm font-bold uppercase tracking-widest text-[var(--accent)] md:mb-4";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Main heading: last wrapped line uses accent (2 lines → line 2; 3+ → last line only).
 * Single line → entire title stays default color.
 */
function ContactVariant1MainTitle({ text }: { text: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [split, setSplit] = useState<{ base: string; accent: string } | null>(null);

  const recompute = useCallback(() => {
    const el = headingRef.current;
    const raw = text.trim();
    if (!el) {
      setSplit(null);
      return;
    }
    if (!raw) {
      setSplit({ base: "", accent: "" });
      return;
    }

    const { width } = el.getBoundingClientRect();
    if (width < 12) {
      setSplit(null);
      return;
    }

    const words = raw.split(/(\s+)/);
    const measurer = document.createElement("div");
    measurer.setAttribute("aria-hidden", "true");
    measurer.className = `${SECTION_MAIN_TITLE_CLASS} fixed left-0 top-0 -z-[100] opacity-0 pointer-events-none break-normal`;
    measurer.style.width = `${width}px`;
    measurer.style.whiteSpace = "normal";

    // Match typography to the real <h2> so wrapping matches (avoids missing a line break).
    const cs = getComputedStyle(el);
    measurer.style.fontFamily = cs.fontFamily;
    measurer.style.fontSize = cs.fontSize;
    measurer.style.fontWeight = cs.fontWeight;
    measurer.style.lineHeight = cs.lineHeight;
    measurer.style.letterSpacing = cs.letterSpacing;
    measurer.style.fontFeatureSettings = cs.fontFeatureSettings;

    measurer.innerHTML = words
      .map(
        (w, i) =>
          `<span data-w="${i}" style="display:inline;white-space:pre-wrap">${escapeHtml(w)}</span>`
      )
      .join("");

    document.body.appendChild(measurer);
    void measurer.offsetHeight;

    const spans = measurer.querySelectorAll<HTMLElement>("span[data-w]");
    if (spans.length === 0) {
      document.body.removeChild(measurer);
      setSplit({ base: raw, accent: "" });
      return;
    }

    const tops = Array.from(spans).map((s) => s.getBoundingClientRect().top);
    const fs = parseFloat(cs.fontSize) || 16;
    const lhParsed = cs.lineHeight === "normal" ? fs * 1.2 : parseFloat(cs.lineHeight);
    const lineHeightPx = Number.isFinite(lhParsed) ? lhParsed : fs * 1.2;
    // Same-line word tops differ by a few px; a new row jumps by ~line-height.
    const threshold = Math.max(4, lineHeightPx * 0.2);

    const lineStarts: number[] = [0];
    for (let i = 1; i < tops.length; i++) {
      if (tops[i] - tops[i - 1] > threshold) {
        lineStarts.push(i);
      }
    }

    document.body.removeChild(measurer);

    if (lineStarts.length <= 1) {
      setSplit({ base: raw, accent: "" });
      return;
    }

    const firstWordOnLastLine = lineStarts[lineStarts.length - 1];
    let charIdx = 0;
    for (let i = 0; i < firstWordOnLastLine; i++) {
      charIdx += words[i].length;
    }

    setSplit({
      base: raw.slice(0, charIdx),
      accent: raw.slice(charIdx),
    });
  }, [text]);

  useEffect(() => {
    requestAnimationFrame(() => recompute());
    const el = headingRef.current;
    if (!el) return;

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(recompute);
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    window.addEventListener("resize", schedule);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(schedule);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [recompute]);

  const display = text.trim() || text;

  return (
    <h2 ref={headingRef} className={SECTION_MAIN_TITLE_CLASS}>
      {split ? (
        <>
          {split.base}
          {split.accent ? (
            <span className="text-[var(--accent)]">{split.accent}</span>
          ) : null}
        </>
      ) : (
        display
      )}
    </h2>
  );
}

/**
 * Previous function name from an earlier refactor. If HMR / a stale chunk still calls
 * this identifier, defining it prevents "titleWithAccentOnContact is not defined".
 * Prefer <ContactVariant1MainTitle /> directly.
 */
function titleWithAccentOnContact(title: string): React.ReactNode {
  return <ContactVariant1MainTitle text={title} />;
}

export function ContactVariant1({ siteData, isFirstContentSection }: ContactVariantProps) {
  const {
    contactSectionTitle,
    contactSectionSubtitle,
    phoneNumber,
    whatsappNumber,
    email,
    websiteId,
    apiBaseUrl,
    enquiryFormConfig,
    typography,
    spacing,
    styleFamily,
  } = useContactData(siteData);
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.contact);

  const rawHours = siteData?.businessHours;
  let businessHoursText: string;
  if (Array.isArray(rawHours) && rawHours.length > 0) {
    businessHoursText =
      rawHours
        .map((e: { dayLabel?: string; hours?: string }) =>
          e?.dayLabel && e?.hours ? `${e.dayLabel}: ${e.hours}` : ""
        )
        .filter(Boolean)
        .join(", ") || "Mon–Fri: 9am–6pm, Sat–Sun: Closed";
  } else if (typeof rawHours === "string" && rawHours.trim() !== "") {
    businessHoursText = rawHours;
  } else {
    businessHoursText = "Mon–Fri: 9am–6pm, Sat–Sun: Closed";
  }

  return (
    <section
      id="contact"
      className={`w-full overflow-x-hidden overflow-y-visible bg-[var(--bg)] mb-24 md:mb-32 lg:mb-40 ${isFirstContentSection ? "pt-8 md:pt-10 pb-6 md:pb-8" : "py-6 md:py-8"}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-8 lg:items-stretch">
          {/* Heading — lg: row 1 left only (row height = title block), not forced tall by form */}
          <div className="order-1 mb-0 text-center md:text-left lg:col-span-5 lg:row-start-1 lg:self-start">
            {contactSectionSubtitle ? (
              <p className={SUBTITLE_CLASS}>{contactSectionSubtitle}</p>
            ) : null}
            {titleWithAccentOnContact(contactSectionTitle || "Get In Touch")}
          </div>

          {/* Form panel — spans both rows on lg so email/hours/phone sit under title, not under form */}
          <div className="order-2 min-w-0 lg:col-span-7 lg:row-start-1 lg:row-span-2 lg:col-start-6 lg:self-stretch">
            <div className="relative h-full min-h-0 overflow-hidden rounded-2xl border border-[var(--stroke)] bg-[color-mix(in_srgb,var(--surface)_92%,var(--bg))] shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-shadow duration-300 focus-within:ring-1 focus-within:ring-[var(--accent)]/30 lg:rounded-3xl">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-1 bg-[var(--accent)]"
                aria-hidden
              />
              <div className="relative z-[2] p-6 sm:p-8 md:p-10 pl-5 sm:pl-8 md:pl-12">
                <ContactForm
                  enquiryFormConfig={enquiryFormConfig}
                  typography={typography}
                  spacing={spacing}
                  styleFamily={styleFamily}
                  websiteId={websiteId}
                  apiBaseUrl={apiBaseUrl}
                  twoColumnTextFields
                  submitButtonWrapperClassName="mt-4 w-full flex justify-stretch sm:mt-6"
                  formClassName="w-full gap-4 lg:min-w-0 lg:gap-6"
                  submitButtonExtraClassName="!rounded-lg inline-flex items-center justify-center gap-1 py-5 after:mt-0.5 after:ml-0.5 after:inline-block after:content-['→'] after:text-lg after:leading-none"
                  fieldClassName="!rounded-lg !border !border-[color-mix(in_srgb,var(--stroke)_72%,var(--text)_10%)] bg-[color-mix(in_srgb,var(--surface)_62%,var(--bg)_38%)] shadow-[inset_0_1px_0_var(--strokeSoft),inset_0_-1px_0_color-mix(in_srgb,var(--stroke)_40%,transparent)] px-4 py-3.5 placeholder:text-[var(--text)]/50 outline-none transition-[box-shadow,background-color,border-color] focus:!border-[color-mix(in_srgb,var(--accent)_42%,var(--stroke))] focus:!ring-2 focus:!ring-[var(--accent)]/30 focus:!ring-offset-0 sm:px-5 sm:py-4 lg:min-w-0 lg:max-w-full lg:px-4 lg:py-3.5 lg:text-[0.9375rem] xl:px-5 xl:py-4 xl:text-base"
                />
              </div>
            </div>
          </div>

          {/* Contact info — lg: row 2 left, directly under title */}
          <div className="order-3 min-w-0 space-y-8 lg:col-span-5 lg:row-start-2 lg:col-start-1 lg:self-start">
            {email ? (
              <div className="group flex min-w-0 items-start gap-5 sm:gap-6">
                <div className={iconSlotClass} aria-hidden>
                  <Mail size={22} className="text-[var(--accent)]" strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={labelClass}>Email</p>
                  <p className={`${valueClass} lg:text-sm lg:leading-snug lg:break-all xl:text-xl xl:leading-snug xl:break-words`}>
                    {email}
                  </p>
                </div>
              </div>
            ) : null}

            <div className="group flex min-w-0 items-start gap-5 sm:gap-6">
              <div className={iconSlotClass} aria-hidden>
                <Clock size={22} className="text-[var(--accent)]" strokeWidth={2} aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className={labelClass}>Business hours</p>
                <p className={valueClass}>{businessHoursText}</p>
              </div>
            </div>

            {phoneNumber ? (
              <a
                href={getTelUrl(phoneNumber)}
                className="group flex min-w-0 items-start gap-5 no-underline sm:gap-6 cursor-pointer text-[var(--text)]"
              >
                <div className={iconSlotClass} aria-hidden>
                  <Phone size={22} className="text-[var(--accent)]" strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={labelClass}>Phone</p>
                  <p className={`${valueClass} lg:break-all xl:break-words`}>{phoneNumber}</p>
                </div>
              </a>
            ) : null}

            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-start gap-5 no-underline sm:gap-6 cursor-pointer text-[var(--text)]"
              >
                <div className={iconSlotClass} aria-hidden>
                  <MessageCircle size={22} className="text-[var(--accent)]" strokeWidth={2} aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={labelClass}>WhatsApp</p>
                  <p className={`${valueClass} lg:break-all xl:break-words`}>{whatsappNumber}</p>
                </div>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
