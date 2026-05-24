import React from "react";
import { Link } from "react-router-dom";
import type { Service } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceImage } from "./ServiceImage";
import { ServiceDescription } from "./ServiceDescription";
import { getServiceImageUrl } from "../utils/services-utils";

interface ServiceCardProps {
  service: Service;
  index: number;
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "default" | "featured" | "compact" | "horizontal";
  showImage?: boolean;
  showIcon?: boolean;
  showDescription?: boolean;
  imageHeight?: string | number;
  iconVariant?: "circle" | "square" | "badge";
  iconSize?: number;
  pageMode?: "single" | "multi";
}

export function ServiceCard({
  service,
  index,
  iconNames,
  typography,
  spacing,
  variant = "default",
  showImage = true,
  showIcon = false,
  showDescription = true,
  imageHeight = "200px",
  iconVariant = "square",
  iconSize = 24,
  pageMode = "single",
}: ServiceCardProps) {
  const imageUrl = getServiceImageUrl(service, index);
  const serviceLink =
    pageMode === "multi" ? `/services/${index}` : `#service-${index}`;

  const handleSingleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(`service-${index}`);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (pageMode === "multi") {
      return <Link to={serviceLink} className="block no-underline text-inherit">{children}</Link>;
    }
    return (
      <a href={serviceLink} onClick={handleSingleClick} className="block no-underline text-inherit">
        {children}
      </a>
    );
  };

  if (variant === "compact") {
    return (
      <div className="rounded-lg border border-[var(--stroke)] bg-[var(--surface)] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md">
        {showIcon && (
          <div className="mb-2">
            <ServiceIcon
              service={service}
              iconNames={iconNames}
              index={index}
              size={iconSize}
              variant={iconVariant}
            />
          </div>
        )}
        <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-1">
          {service.name}
        </h3>
        {showDescription && (
          <ServiceDescription description={service.description} maxLength={60} typography={typography.label} />
        )}
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className="flex gap-3 rounded-lg border border-[var(--stroke)] bg-[var(--surfaceAlt)] p-4 items-start transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface)]">
        {showIcon && (
          <ServiceIcon
            service={service}
            iconNames={iconNames}
            index={index}
            size={iconSize}
            variant={iconVariant}
          />
        )}
        <div>
          <h4 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-1">
            {service.name}
          </h4>
          {showDescription && (
            <ServiceDescription description={service.description} maxLength={70} typography={typography.label} />
          )}
        </div>
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div className="flex min-h-[450px] flex-col justify-between rounded-xl bg-[var(--accent)] p-8 text-[var(--surface)] transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
        <div>
          <div className="font-[family-name:var(--font-family)] text-xs uppercase tracking-widest opacity-90 mb-2">
            Featured
          </div>
          <h3 className="font-[family-name:var(--font-family)] font-bold text-2xl mb-4">
            {service.name}
          </h3>
          {showDescription && (
            <ServiceDescription
              description={service.description}
              typography={typography.body}
              className="text-[var(--surface)]"
            />
          )}
        </div>
        <div className="mt-4 inline-block w-fit cursor-pointer rounded-md bg-white/20 px-4 py-2 font-[family-name:var(--font-family)] text-sm font-semibold">
          {service.ctaText || "Learn More"} →
        </div>
      </div>
    );
  }

  return (
    <CardWrapper>
      <div className="flex cursor-pointer flex-col rounded-xl border border-[var(--stroke)] bg-[var(--surfaceAlt)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md">
        {showImage && (
          <div className="mb-4">
            <ServiceImage src={imageUrl} alt={service.name} />
          </div>
        )}
        {showIcon && !showImage && (
          <div className="mb-4">
            <ServiceIcon
              service={service}
              iconNames={iconNames}
              index={index}
              size={iconSize}
              variant={iconVariant}
            />
          </div>
        )}
        <h3 className="font-[family-name:var(--font-family)] font-semibold text-xl text-[var(--text)] mb-2">
          {service.name}
        </h3>
        {showDescription && (
          <ServiceDescription
            description={service.description}
            typography={typography.label}
            spacing={spacing.md}
          />
        )}
        <div className="mt-auto font-[family-name:var(--font-family)] text-sm font-semibold text-[var(--accent)] cursor-pointer">
          {service.ctaText || "Learn More"} →
        </div>
      </div>
    </CardWrapper>
  );
}
