/**
 * VARIANT 0: 2-column service grid
 * Centered section header (eyebrow + title + blurb); wide inset cards; icon/image tile + title row; ruled list; solid CTA.
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { useServicesData } from "../hooks/useServicesData";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { getSectionLayoutTokens } from "../../layouts/getSectionLayoutTokens";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";
import { ServiceRichText } from "../components/ServiceRichText";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { Service } from "../types";
import type { ServicesVariantProps } from "../types";

/** Non-empty lines; strip common bullet prefixes so CMS newlines drive rows. */
function plainTextDescriptionLines(raw: string): string[] {
  const trimmed = raw.trim();
  const newlineLines = trimmed
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[•\-*·–—]\s*/, "").trim())
    .filter(Boolean);

  if (newlineLines.length > 1) {
    return newlineLines;
  }

  if (newlineLines.length === 1 && newlineLines[0].includes(",")) {
    return newlineLines[0]
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return newlineLines;
}

function ServiceCardDescription({ description }: { description?: string }) {
  const raw = (description ?? "").trim();
  if (!raw) return null;
  const containsHtml = /<\/?[a-z][\s\S]*>/i.test(raw);

  if (containsHtml) {
    return (
      <ServiceRichText
        value={raw}
        className="mb-8 font-[family-name:var(--font-family)] text-base leading-relaxed text-[var(--text)] opacity-80 text-left [&_p]:mb-0 [&_p]:border-b [&_p]:border-[color-mix(in_srgb,var(--text)_14%,transparent)] [&_p]:py-3 [&_p]:first:pt-0 [&_p]:last:border-b-0 [&_p]:last:pb-0 [&_ul]:my-0 [&_ul]:list-none [&_ul]:space-y-0 [&_ul]:p-0 [&_ol]:my-0 [&_ol]:list-decimal [&_ol]:space-y-0 [&_ol]:py-0 [&_ol]:pl-6 [&_ul>li]:flex [&_ul>li]:gap-3 [&_ul>li]:border-b [&_ul>li]:border-[color-mix(in_srgb,var(--text)_14%,transparent)] [&_ul>li]:py-3 [&_ul>li]:last:border-b-0 [&_ul>li]:before:mt-1.5 [&_ul>li]:before:h-1.5 [&_ul>li]:before:w-1.5 [&_ul>li]:before:shrink-0 [&_ul>li]:before:rounded-full [&_ul>li]:before:bg-[var(--text)] [&_ul>li]:before:opacity-40 [&_ul>li]:before:content-[''] [&_ol>li]:border-b [&_ol>li]:border-[color-mix(in_srgb,var(--text)_14%,transparent)] [&_ol>li]:py-3 [&_ol>li]:last:border-b-0"
      />
    );
  }

  const lines = plainTextDescriptionLines(raw);

  if (lines.length > 1) {
    return (
      <ul
        className="mb-8 w-full list-none space-y-0 p-0 font-[family-name:var(--font-family)] text-base leading-relaxed text-[var(--text)] opacity-80"
        aria-label="Service details"
      >
        {lines.map((item, i) => (
          <li
            key={i}
            className="flex gap-3 border-b border-[color-mix(in_srgb,var(--text)_14%,transparent)] py-3 first:pt-0 last:border-b-0"
          >
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text)] opacity-40"
              aria-hidden
            />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  const single = lines[0] ?? raw;
  return (
    <p className="mb-8 font-[family-name:var(--font-family)] text-base leading-relaxed text-[var(--text)] opacity-80 text-left text-pretty">
      {single}
    </p>
  );
}

function ServicesSectionHeader({
  servicesSectionSubtitle,
  servicesSectionTitle,
  servicesSectionDescription,
}: {
  servicesSectionSubtitle?: string;
  servicesSectionTitle: string;
  servicesSectionDescription: string;
}) {
  return (
    <header className="mx-auto mb-12 max-w-3xl text-center md:mb-16 md:max-w-4xl lg:mb-20">
      {servicesSectionSubtitle ? (
        <p className="mb-3 font-[family-name:var(--font-family)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          {servicesSectionSubtitle}
        </p>
      ) : null}
      <h2 className="typo-role-h1 mb-4 font-[family-name:var(--font-family)] font-bold tracking-tight text-[var(--text)] text-balance">
        {servicesSectionTitle || "Our Services"}
      </h2>
      <ServiceRichText
        value={
          servicesSectionDescription ||
          "Comprehensive solutions designed to elevate your business."
        }
        paragraphClassName="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg leading-relaxed text-[var(--text)] opacity-80 md:text-xl"
        className="mx-auto max-w-2xl text-center font-[family-name:var(--font-family)] text-lg leading-relaxed text-[var(--text)] opacity-80 md:text-xl [&_p]:my-0 [&_p:not(:last-child)]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-left [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:text-left [&_li]:mb-1"
      />
    </header>
  );
}

function ServiceCardInner({
  service,
  iconUrl,
  imageUrl,
  onCtaClick,
  gridIndex,
}: {
  service: Service;
  iconUrl?: string;
  imageUrl?: string;
  onCtaClick?: (s: Service) => void;
  /** First row (md 2-col): eager so thumbs are not delayed if section is near the fold. */
  gridIndex: number;
}) {
  const ctaLabel = service.ctaText || "Learn More";
  const thumbSrc =
    (iconUrl && String(iconUrl).trim()) || (imageUrl && String(imageUrl).trim()) || "";

  return (
    <div className="group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border-l-2 border-l-[var(--accent)] bg-[color-mix(in_srgb,var(--bg)_88%,rgba(128,128,128,0.14))] transition-all duration-300 hover:bg-[color-mix(in_srgb,var(--bg)_82%,rgba(128,128,128,0.22))] hover:shadow-[0_0_20px_color-mix(in_srgb,var(--accent)_22%,transparent)]">
      <div className="flex min-h-0 flex-1 flex-col p-7 md:p-9 lg:p-10">
        <div className="flex min-h-0 w-full flex-1 flex-col">
          <div className="mb-7 flex min-h-[4rem] shrink-0 items-center gap-4 md:min-h-[4.5rem] md:gap-5">
            {thumbSrc ? (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[color-mix(in_srgb,var(--accent)_22%,var(--bg))] shadow-[inset_0_1px_0_color-mix(in_srgb,var(--accent)_40%,transparent)] ring-2 ring-[color-mix(in_srgb,var(--accent)_45%,transparent)] md:h-[4.5rem] md:w-[4.5rem] md:rounded-2xl">
                <ResponsiveCmsImage
                  src={thumbSrc}
                  alt=""
                  className="h-full w-full object-cover"
                  sizes="(max-width: 767px) 64px, 72px"
                  loading={gridIndex < 2 ? "eager" : "lazy"}
                  decoding="async"
                  aria-hidden={true}
                />
              </div>
            ) : null}
            <h3 className="min-w-0 flex-1 self-center font-[family-name:var(--font-family)] text-2xl font-bold leading-[1.15] tracking-tight text-[var(--text)] text-balance text-left md:text-3xl md:leading-tight">
              {service.name}
            </h3>
          </div>
          <div className="min-h-0 flex-1">
            <ServiceCardDescription description={service.description} />
          </div>
          <div className="mt-auto shrink-0">
            {onCtaClick ? (
              <button
                type="button"
                onClick={() => onCtaClick(service)}
                className="inline-flex w-full min-h-[3.25rem] cursor-pointer items-center justify-center rounded-xl border-0 bg-[var(--accent)] px-6 py-4 text-center font-[family-name:var(--font-family)] text-base font-bold tracking-wide text-[var(--bg)] no-underline transition-opacity hover:opacity-90 active:opacity-80 md:min-h-[3.5rem] md:py-5"
              >
                {ctaLabel}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesVariant0({ siteData }: ServicesVariantProps) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);
  const {
    services,
    servicesSectionTitle,
    servicesSectionSubtitle,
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
  const hasLayout = hasSiteLayout(siteData);
  const servicesLayoutTokens = getSectionLayoutTokens("services", siteData);

  const grid = (
    <div className="mx-auto w-full max-w-[1408px]">
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
        {services.map((service, index) => (
          <div key={index} className="flex h-full min-h-0 flex-col">
            <ServiceCardInner
              service={service}
              gridIndex={index}
              iconUrl={
                service.icon && String(service.icon).trim() ? service.icon : undefined
              }
              imageUrl={
                service.imageUrl && String(service.imageUrl).trim()
                  ? service.imageUrl
                  : undefined
              }
              onCtaClick={handleCtaClick}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <SectionContainer
      siteData={siteData}
      id="services"
      maxWidth="1408px"
      background="var(--bg)"
      style={{ ...styleVars, contentVisibility: "auto" as const }}
      layout={servicesLayoutTokens}
      paddingClass={hasLayout ? undefined : "pt-8 md:pt-10 pb-6 md:pb-8"}
      marginBottom={hasLayout ? undefined : "mb-12 md:mb-16"}
    >
      <ServicesSectionHeader
        servicesSectionSubtitle={servicesSectionSubtitle}
        servicesSectionTitle={servicesSectionTitle}
        servicesSectionDescription={servicesSectionDescription}
      />
      {grid}
    </SectionContainer>
  );
}
