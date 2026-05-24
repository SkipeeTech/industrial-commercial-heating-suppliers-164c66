/**
 * VARIANT 1: 2-Column Large Cards (Variant 2 from sections-vars)
 * 2-column large cards with gradient icons, bordered cards
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { useServicesData } from "../hooks/useServicesData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";
import { ServiceRichText } from "../components/ServiceRichText";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { Service } from "../types";
import type { ServicesVariantProps } from "../types";
import { SECTION_CARD_TITLE_CLASS, SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";

/**
 * CMS: comma-separated values become bullet points (e.g. "Electric, Wiring, Photos").
 * Single segment (no comma) renders as normal paragraph.
 */
function ServiceCardDescription({ description }: { description?: string }) {
  const raw = (description ?? "").trim();
  if (!raw) return null;
  const containsHtml = /<\/?[a-z][\s\S]*>/i.test(raw);

  const parts = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const textClass =
    "font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed mb-0";
  if (containsHtml) {
    return (
      <ServiceRichText
        value={raw}
        className={`${textClass} [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:list-outside [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:pl-5 [&_li]:mb-1`}
      />
    );
  }

  if (parts.length > 1) {
    return (
      <ul
        className={`list-disc list-outside space-y-1 pl-5 ${textClass}`}
        aria-label="Service details"
      >
        {parts.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p className={textClass}>{raw}</p>;
}

export function ServicesVariant1({ siteData }: ServicesVariantProps) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const {
    services,
    servicesSectionTitle,
    servicesSectionDescription,
  } = useServicesData(siteData);

  const handleCtaClick = (service: Service) => {
    if (service.ctaType && service.ctaTarget) {
      handleCtaAction({
        siteData,
        cta: { label: service.ctaText, type: service.ctaType, target: service.ctaTarget },
        navigate,
        isBookingEnabled: bookingData.isEnabled,
      });
      return;
    }
    handleCtaAction({
      siteData,
      cta: {
        label: service.ctaText || "Learn More",
        type: "scroll",
        target: "contact",
      },
      navigate,
      isBookingEnabled: bookingData.isEnabled,
    });
  };

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.services);

  return (
    <section
      id="services"
      className="w-full py-8 md:py-10 bg-[var(--bg)] mb-24 md:mb-32 lg:mb-40"
      style={{ ...styleVars, background: "var(--bg)", contentVisibility: "auto" }}
    >
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
        <div className="mb-12 md:mb-16 text-center">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mx-auto mb-4 text-center`}>
            {servicesSectionTitle || "Our Services"}
          </h2>
          <ServiceRichText
            value={
              servicesSectionDescription ||
              "Comprehensive solutions designed to elevate your business."
            }
            paragraphClassName="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90"
            className="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 [&_p]:my-0 [&_p:not(:last-child)]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-inside [&_ul]:list-disc [&_ol]:list-inside [&_ol]:list-decimal [&_li]:mb-1"
          />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const iconUrl = service.icon && String(service.icon).trim();
            const imageUrl = service.imageUrl && String(service.imageUrl).trim();
            return (
              <div
                key={index}
                className="flex h-full min-h-0 flex-col rounded-none border-l-4 border-l-[var(--accent)] overflow-hidden transition-colors duration-300 hover:shadow-lg"
                style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
              >
                {imageUrl && (
                  <div className="h-48 w-full shrink-0 overflow-hidden">
                    <ResponsiveCmsImage
                      src={imageUrl}
                      alt={service.name}
                      className="h-full w-full object-cover"
                      sizes="(min-width: 1024px) min(640px, 50vw), 100vw"
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                )}
                <div className="flex min-h-0 flex-1 flex-col p-8 md:p-10">
                  <div className="flex min-h-0 flex-1 gap-4 md:gap-6">
                    {iconUrl ? (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-none bg-[var(--accent)] overflow-hidden">
                        <img src={iconUrl} alt={service.name} className="h-full w-full object-contain p-1" loading="lazy" decoding="async" />
                      </div>
                    ) : null}
                    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                      <h3 className={`${SECTION_CARD_TITLE_CLASS} mb-2 shrink-0`}>
                        {service.name}
                      </h3>
                      <div className="min-h-0 flex-1">
                        <ServiceCardDescription description={service.description} />
                      </div>
                      <div className="mt-auto shrink-0 pt-4">
                        <button
                          type="button"
                          onClick={() => handleCtaClick(service)}
                          className="px-0 pb-0 pt-0 text-left font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--accent)] no-underline hover:opacity-90 bg-transparent border-0 cursor-pointer"
                        >
                          {service.ctaText || "Learn More"} →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
