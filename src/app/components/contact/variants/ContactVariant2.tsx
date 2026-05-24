/**
 * VARIANT 2: Dark Split (Variant 3 from sections_variants)
 * Dark background, contact info left (2 cols), form right (3 cols)
 */

import React from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { useContactData } from "../hooks/useContactData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ContactForm } from "../components/ContactForm";
import { getTelUrl } from "../utils/contact-utils";
import type { ContactVariantProps } from "../types";

export function ContactVariant2({ siteData, isFirstContentSection }: ContactVariantProps) {
  const {
    contactSectionTitle,
    contactSectionSubtitle,
    phoneNumber,
    whatsappNumber,
    email,
    businessAddress,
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
    businessHoursText = rawHours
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
    <section id="contact" className={`w-full bg-[var(--bg)] text-[var(--text)] mb-24 md:mb-32 lg:mb-40 ${isFirstContentSection ? "pt-8 md:pt-10 pb-6 md:pb-8" : "py-6 md:py-8"}`} style={{ ...styleVars, background: "var(--bg)" }}>
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
        {/* lg: form row aligns with cards through Business hours; address spans full width below */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_3fr] lg:items-stretch lg:gap-10">
          <div className="lg:col-span-2">
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
              {contactSectionTitle || "Get In Touch"}
            </h2>
            {contactSectionSubtitle && (
              <p className="font-[family-name:var(--font-family)] text-lg text-[var(--accent)]">
                {contactSectionSubtitle}
              </p>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-6 pt-2 lg:pt-0">
            {email && (
              <div
                key="email"
                className="flex items-center gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6"
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                <Mail size={24} className="shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-[family-name:var(--font-family)] mb-1 text-sm text-[var(--text)] opacity-80">
                    Email
                  </p>
                  <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)]">{email}</p>
                </div>
              </div>
            )}
            {phoneNumber && (
              <a
                key="phone"
                href={getTelUrl(phoneNumber)}
                className="flex cursor-pointer items-center gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6 text-[var(--text)] no-underline"
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                <Phone size={24} className="shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-[family-name:var(--font-family)] mb-1 text-sm text-[var(--text)] opacity-80">
                    Phone
                  </p>
                  <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)]">
                    {phoneNumber}
                  </p>
                </div>
              </a>
            )}
            {whatsappNumber && (
              <a
                key="whatsapp"
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6 text-[var(--text)] no-underline"
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                <MessageCircle size={24} className="shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-[family-name:var(--font-family)] mb-1 text-sm text-[var(--text)] opacity-80">
                    WhatsApp
                  </p>
                  <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)]">
                    {whatsappNumber}
                  </p>
                </div>
              </a>
            )}
            <div
              key="hours"
              className="flex items-center gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <Clock size={24} className="shrink-0 text-[var(--accent)]" />
              <div>
                <p className="font-[family-name:var(--font-family)] mb-1 text-sm text-[var(--text)] opacity-80">
                  Business hours
                </p>
                <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)]">
                  {businessHoursText}
                </p>
              </div>
            </div>
          </div>

          <div
            className="flex min-h-0 min-w-0 flex-col rounded-none p-6 md:p-8 lg:h-full"
            style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
          >
            <ContactForm
              enquiryFormConfig={enquiryFormConfig}
              typography={typography}
              spacing={spacing}
              styleFamily={styleFamily}
              websiteId={websiteId}
              apiBaseUrl={apiBaseUrl}
            />
          </div>

          {businessAddress && (
            <div
              key="address"
              className="flex items-center gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6 lg:col-span-2"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <MapPin size={24} className="shrink-0 text-[var(--accent)]" />
              <div>
                <p className="font-[family-name:var(--font-family)] mb-1 text-sm text-[var(--text)] opacity-80">
                  Address
                </p>
                <p className="whitespace-pre-line font-[family-name:var(--font-family)] text-base leading-relaxed text-[var(--text)]">
                  {businessAddress}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
