/**
 * Service Detail Component
 * Renders full service details (title, full description, benefits, images, CTA)
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import type { Service } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { getServiceImageUrl } from "../utils/services-utils";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_CARD_TITLE_CLASS, SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";
import { ServiceRichText } from "./ServiceRichText";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";

interface ServiceDetailProps {
  service: Service;
  index: number;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  gridMaxWidth: string;
  siteData?: any;
}

export function ServiceDetail({
  service,
  index,
  typography,
  spacing,
  gridMaxWidth,
  siteData,
}: ServiceDetailProps) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData || {});
  const mainImageUrl = getServiceImageUrl(service, index);
  const hasCtaConfig = Boolean(siteData && service.ctaType && service.ctaTarget);
  const handleCtaClick = () => {
    if (!siteData) return;
    if (hasCtaConfig) {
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
  const detailImages = service.detailImages || [];
  const fullDescription = service.fullDescription || service.description;

  return (
    <section
      id={`service-${index}`}
      className="bg-[var(--surface)] py-12 md:py-16 lg:py-20"
    >
      <div
        className={`mx-auto ${CONTENT_PADDING_X}`}
        style={{ maxWidth: gridMaxWidth }}
      >
        <div className="mb-12 text-center md:mb-16">
          <h1 className="font-[family-name:var(--font-family)] font-bold text-3xl md:text-4xl text-[var(--text)] leading-tight tracking-tight mb-4">
            {service.name}
          </h1>
          {service.description && (
            <ServiceRichText
              value={service.description}
              className="font-[family-name:var(--font-family)] text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto text-left [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1"
              paragraphClassName="font-[family-name:var(--font-family)] text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto"
              preserveLegacyCommaLists
              listClassName="font-[family-name:var(--font-family)] text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto list-disc list-outside space-y-1 pl-5 text-left"
            />
          )}
        </div>

        {mainImageUrl && (
          <div className="mb-8 overflow-hidden rounded-xl bg-[var(--surfaceAlt)] md:mb-12">
            <ResponsiveCmsImage
              src={mainImageUrl}
              alt={service.name}
              className="block h-auto w-full object-cover"
              sizes="(min-width: 1280px) min(1200px, 92vw), 100vw"
              disableFadeIn
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        )}

        {fullDescription && (
          <div className="mb-8 md:mb-12">
            <ServiceRichText
              value={fullDescription}
              className="mx-auto max-w-3xl font-[family-name:var(--font-family)] text-lg text-[var(--text)] leading-relaxed [&_p]:mb-4 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:list-outside [&_ul]:space-y-1 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:space-y-1 [&_ol]:pl-6 [&_li]:mb-1"
              paragraphClassName="mx-auto mb-4 max-w-3xl font-[family-name:var(--font-family)] text-lg text-[var(--text)] leading-relaxed"
              preserveLegacyCommaLists
              listClassName="mx-auto max-w-3xl list-disc list-outside space-y-1 pl-6 font-[family-name:var(--font-family)] text-lg text-[var(--text)] leading-relaxed"
            />
          </div>
        )}

        {service.benefits && service.benefits.length > 0 && (
          <div className="mb-8 md:mb-12">
            <h2 className={`${SECTION_CARD_TITLE_CLASS} font-bold mb-6 text-center`}>
              What We Offer
            </h2>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.benefits.map((benefit, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-[var(--stroke)] bg-[var(--surfaceAlt)] p-4"
                >
                  <div className="text-xl leading-none text-[var(--accent)] mt-0.5">
                    ✓
                  </div>
                  <span className="font-[family-name:var(--font-family)] text-base text-[var(--text)]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {detailImages.length > 0 && (
          <div className="mb-8 md:mb-12">
            <h2 className={`${SECTION_CARD_TITLE_CLASS} font-bold mb-6 text-center`}>
              Gallery
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {detailImages.map((imageUrl, i) => (
                <div
                  key={i}
                  className="aspect-4/3 overflow-hidden rounded-lg bg-[var(--surfaceAlt)]"
                >
                  <ResponsiveCmsImage
                    src={imageUrl}
                    alt={`${service.name} - Image ${i + 1}`}
                    className="h-full w-full object-cover"
                    sizes="(min-width: 1024px) min(33vw, 400px), (min-width: 640px) min(50vw, 560px), 100vw"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {service.ctaText && (
          <div className="mt-12 text-center md:mt-16">
            <button
              type="button"
              onClick={handleCtaClick}
              className="inline-block rounded-lg bg-[var(--accent)] px-6 py-3 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--surface)] no-underline transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 border-0 cursor-pointer"
            >
              {service.ctaText}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
