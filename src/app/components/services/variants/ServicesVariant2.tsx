/**
 * VARIANT 2: Dark Vertical Stack (Variant 3 from sections-vars)
 * Dark background, vertical stack, centered items with dividers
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

export function ServicesVariant2({ siteData }: ServicesVariantProps) {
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
      className="w-full bg-[var(--bg)] py-8 text-[var(--text)] md:py-10 mb-16 md:mb-20 lg:mb-24"
      style={{ ...styleVars, background: "var(--bg)", contentVisibility: "auto" }}
    >
      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}>
        <div className="mb-16 flex flex-col items-center md:mb-20">
          <h2
            className={`${SECTION_MAIN_TITLE_CLASS} mb-4 max-w-4xl text-center text-balance`}
          >
            {servicesSectionTitle || "Our Services"}
          </h2>
          <ServiceRichText
            value={
              servicesSectionDescription ||
              "Comprehensive solutions designed to elevate your business."
            }
            paragraphClassName="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90"
            className="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 [&_p]:my-0 [&_p:not(:last-child)]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1"
          />
        </div>

        <div className="flex flex-col gap-6">
          {services.map((service, index) => {
            const iconUrl = service.icon && String(service.icon).trim();
            const imageUrl = service.imageUrl && String(service.imageUrl).trim();
            return (
              <div
                key={index}
                className="rounded-none border-l-4 border-l-[var(--accent)] overflow-hidden transition-shadow duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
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
                <div className="p-8 md:p-10 flex flex-col sm:flex-row items-start gap-6 md:gap-8">
                  <div className="min-w-0 flex-1 text-left">
                    <h3 className={`${SECTION_CARD_TITLE_CLASS} mb-4`}>
                      {service.name}
                    </h3>
                    <ServiceRichText
                      value={service.description}
                      className="mb-4 font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-80 leading-relaxed [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1"
                      paragraphClassName="mb-4 font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-80 leading-relaxed"
                    />
                    <button
                      type="button"
                      onClick={() => handleCtaClick(service)}
                      className="font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--accent)] no-underline hover:opacity-90 bg-transparent border-0 cursor-pointer p-0"
                    >
                      {service.ctaText || "Learn More"} →
                    </button>
                  </div>
                  {iconUrl ? (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-none bg-[var(--accent)] overflow-hidden">
                      <img src={iconUrl} alt={service.name} className="h-full w-full object-contain p-1" loading="lazy" decoding="async" />
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
