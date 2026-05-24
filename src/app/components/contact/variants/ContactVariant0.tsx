/**
 * VARIANT 0: Contact details + optional form (form omitted when enquiryBlock is on page).
 */

import React from "react";
import { useLocation } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { useContactData } from "../hooks/useContactData";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ContactForm } from "../components/ContactForm";
import { getTelUrl } from "../utils/contact-utils";
import type { ContactVariantProps } from "../types";
import {
  isEnquiryBlockEnabledValue,
  pageIdFromPathname,
} from "../../../utils/enquiry-block-active";

function pageHasBulletList(siteData: ContactVariantProps["siteData"], pathname: string): boolean {
  const pageId = pageIdFromPathname(
    pathname,
    siteData?.pages as Array<{ id?: string; path?: string }> | undefined
  );
  return (siteData?.bulletLists ?? []).some((bl) => bl.pageId === pageId);
}

type CompanyRegistration = {
  companyName: string;
  number: string;
  registeredAddress: string;
  country: string;
};

function pageUsesEnquiryBlock(siteData: ContactVariantProps["siteData"], pathname: string): boolean {
  if (!isEnquiryBlockEnabledValue(siteData?.enquiryBlockEnabled)) return false;
  const pages = siteData?.pages as Array<{ id?: string; path?: string; sections?: string[] }> | undefined;
  const pageId = pageIdFromPathname(pathname, pages);
  const page = pages?.find(
    (p) => p.id === pageId || p.path === pathname || p.path === pathname.replace(/\/$/, "")
  );
  return Array.isArray(page?.sections) && page.sections.includes("enquiryBlock");
}

export function ContactVariant0({ siteData, isFirstContentSection }: ContactVariantProps) {
  const location = useLocation();
  const detailsOnly = pageUsesEnquiryBlock(siteData, location.pathname);
  const hideTitle = pageHasBulletList(siteData, location.pathname);

  const {
    contactSectionTitle,
    contactSectionSubtitle,
    contactSectionDescription,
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

  const phoneLabel =
    (siteData?.contactPhoneLabel as string | undefined)?.trim() || "Phone";

  const companyRegistration = siteData?.companyRegistration as CompanyRegistration | undefined;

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

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.contact);
  const infoCardClass =
    "flex items-start gap-3 sm:gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-4 sm:p-5 md:p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]";
  const infoIconBoxClass =
    "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-none bg-[var(--accent)] sm:h-11 sm:w-11 md:h-12 md:w-12";
  const infoTitleClass =
    "font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] sm:text-lg mb-0.5 sm:mb-1";
  const infoValueClass =
    "font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-90 leading-snug sm:text-base break-words";

  const infoCards = (
    <div className={`flex flex-col gap-4 w-full ${detailsOnly ? "mx-auto max-w-xl" : ""}`}>
      {phoneNumber && (
        <a
          href={getTelUrl(phoneNumber)}
          className={`${infoCardClass} cursor-pointer no-underline text-[var(--text)]`}
          style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
        >
          <div className={infoIconBoxClass}>
            <Phone size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <h3 className={infoTitleClass}>{phoneLabel}</h3>
            <p className={infoValueClass}>{phoneNumber}</p>
          </div>
        </a>
      )}
      {email && (
        <a
          href={`mailto:${email}`}
          className={`${infoCardClass} cursor-pointer no-underline text-[var(--text)]`}
          style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
        >
          <div className={infoIconBoxClass}>
            <Mail size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <h3 className={infoTitleClass}>Email</h3>
            <p className={infoValueClass}>{email}</p>
          </div>
        </a>
      )}
      {!detailsOnly && whatsappNumber && whatsappNumber !== phoneNumber && (
        <a
          href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${infoCardClass} cursor-pointer no-underline text-[var(--text)]`}
          style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
        >
          <div className={infoIconBoxClass}>
            <MessageCircle size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <h3 className={infoTitleClass}>WhatsApp</h3>
            <p className={infoValueClass}>{whatsappNumber}</p>
          </div>
        </a>
      )}
      {businessAddress && (
        <div
          className={`${infoCardClass} cursor-default`}
          style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
        >
          <div className={infoIconBoxClass}>
            <MapPin size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <h3 className={infoTitleClass}>Address</h3>
            <p className={`${infoValueClass} whitespace-pre-line`}>{businessAddress}</p>
          </div>
        </div>
      )}
      <div
        className={`${infoCardClass} cursor-default`}
        style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
      >
        <div className={infoIconBoxClass}>
          <Clock size={24} className="text-white" />
        </div>
        <div className="min-w-0">
          <h3 className={infoTitleClass}>Business Hours</h3>
          <p className={infoValueClass}>{businessHoursText}</p>
        </div>
      </div>
      {companyRegistration ? (
        <p className="mt-2 font-[family-name:var(--font-family)] text-xs leading-relaxed text-[var(--text)] opacity-75 md:text-sm">
          {companyRegistration.companyName}, registered as a limited company in{" "}
          {companyRegistration.country} under company number {companyRegistration.number}.
          Registered address: {companyRegistration.registeredAddress}
        </p>
      ) : null}
    </div>
  );

  const hasLayout = hasSiteLayout(siteData);
  const contactLayoutTokens = getSectionLayoutTokens("contact", siteData);
  const legacyPaddingClass = isFirstContentSection
    ? "pt-8 md:pt-10 pb-6 md:pb-8"
    : "py-6 md:py-8";

  return (
    <SectionContainer
      siteData={siteData}
      id="contact"
      background="var(--bg)"
      style={styleVars}
      layout={contactLayoutTokens}
      paddingClass={hasLayout ? undefined : legacyPaddingClass}
      marginBottom={hasLayout ? undefined : "mb-12 md:mb-16"}
    >
      <>
        <div className="mx-auto mb-8 md:mb-10 max-w-4xl text-center">
          {!hideTitle ? (
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
              {contactSectionTitle || "Get In Touch"}
            </h2>
          ) : null}
          {contactSectionSubtitle ? (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--accent)]">
              {contactSectionSubtitle}
            </p>
          ) : null}
          {contactSectionDescription ? (
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg">
              {contactSectionDescription}
            </p>
          ) : null}
        </div>

        {detailsOnly ? (
          infoCards
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-x-12">
            <div className="flex min-w-0 flex-col w-full">
              <div
                className="min-w-0 rounded-none border-l-4 border-l-[var(--accent)] p-6 md:p-8 overflow-visible"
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
            </div>
            {infoCards}
          </div>
        )}
      </>
    </SectionContainer>
  );
}
