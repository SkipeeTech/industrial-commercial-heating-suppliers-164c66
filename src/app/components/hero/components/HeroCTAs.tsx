import React from "react";
import { Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { scrollToSectionById } from "../../../utils/scroll-to-section";
import { cn } from "../../ui/utils";
import { resolveContactPagePath } from "../../../utils/resolve-contact-page-path";

interface HeroCTAsProps {
  cta1: string;
  cta2: string;
  ctaOrder: string;
  Button: any;
  spacing?: string;
  size?: "sm" | "md" | "lg";
  siteData?: any;
  squaredButtons?: boolean;
  equalWidthOnMobile?: boolean;
  singleRowOnMobile?: boolean;
  /** Stacked full-width buttons, left-aligned (Hero variant 0 / 2 panel). */
  alignStart?: boolean;
  buttonClassName?: string;
  /** White label on accent fill (Duda overlay heroes). */
  heroOverlay?: boolean;
  /** Page-level hero CTA href override (subpages). */
  pageCtaLink?: string;
}

export function HeroCTAs({
  cta1,
  cta2,
  ctaOrder,
  Button,
  size = "lg",
  siteData,
  squaredButtons = false,
  equalWidthOnMobile = false,
  singleRowOnMobile = false,
  alignStart = false,
  buttonClassName,
  heroOverlay = false,
  pageCtaLink,
}: HeroCTAsProps) {
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData || {});

  const isBookingCTA = (text: string) =>
    ["book", "booking", "schedule", "appointment", "consultation"].some(k =>
      text.toLowerCase().includes(k)
    );

  const isContactCTA = (text: string) =>
    ["quote", "contact", "enquiry", "enquire"].some(k =>
      text.toLowerCase().includes(k)
    );

  const isPhoneCTA = (text: string) =>
    ["learn more", "call", "phone", "ring"].some(k =>
      text.toLowerCase().includes(k)
    );

  const handleCta = (cta: { type?: string; target?: string; label?: string }) => {
    if (cta?.type === "scroll" && cta?.target) {
      scrollToSectionById(cta.target);
      return;
    }
    if (cta?.type === "link" && cta?.target) {
      navigate(cta.target);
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

    const label = cta?.label ?? "";

    if (bookingData.isEnabled && isBookingCTA(label)) {
      navigate("/booking");
      return;
    }

    if (isContactCTA(label)) {
      navigate(resolveContactPagePath(siteData || {}));
      return;
    }

    if (isPhoneCTA(label)) {
      const phone = siteData?.phoneNumber || siteData?.phoneNumbers?.[0] || "";
      if (phone) window.location.href = `tel:${phone.replace(/\s/g, "")}`;
    }
  };

  const buttonRadius = squaredButtons ? 0 : "0.5rem";

  const roundedStyle = { borderRadius: buttonRadius };

  const primaryColor =
    siteData?.primaryColor ?? siteData?.accent ?? "#3b82f6";

  const outlinePrimaryStyle = {
    borderRadius: buttonRadius,
    background: "transparent",
    color: primaryColor,
    border: `2px solid ${primaryColor}`,
  };

  const sizeOverride = {
    minHeight: "3rem",
    padding: "0.6rem 1.25rem",
  };

  const renderCtaContent = (
    label: string,
    iconUrl: string | undefined,
    showPhoneFallback: boolean
  ) => (
    <span
      className={cn(
        "flex min-w-0 items-center gap-2",
        alignStart ? "justify-start text-left" : "justify-center text-center"
      )}
    >
      {iconUrl ? (
        <img
          src={iconUrl}
          alt=""
          className="h-[18px] w-[18px] shrink-0 object-contain"
        />
      ) : showPhoneFallback ? (
        <Phone size={18} className="shrink-0" />
      ) : null}

      <span
        className={cn(
          "min-w-0 break-words whitespace-normal leading-tight",
          alignStart ? "text-left" : "text-center"
        )}
      >
        {label}
      </span>
    </span>
  );

  const visibleCtas = (siteData?.heroCtas || [])
    .filter((c: any) => c?.show !== false)
    .slice(0, 2);

  const [first, second] =
    ctaOrder === "primary-secondary"
      ? visibleCtas
      : [...visibleCtas].reverse();

  const label1 = (first?.label ?? cta1 ?? "").trim();
  const label2 = (second?.label ?? cta2 ?? "").trim();
  if (visibleCtas.length === 0 && !label1 && !label2) {
    return null;
  }

  const twoButtons =
    visibleCtas.length === 2 || visibleCtas.length === 0;

  const narrowSplit =
    !alignStart && (equalWidthOnMobile || singleRowOnMobile) && twoButtons;

  const buttonClass = alignStart
    ? "w-full min-w-0"
    : narrowSplit
      ? "w-full min-w-0 flex-1 sm:flex-none"
      : "min-w-0 md:flex-1";

  const rowClass = alignStart
    ? "flex-col items-stretch gap-3"
    : singleRowOnMobile
      ? "flex-nowrap gap-2 sm:gap-3"
      : "flex-col items-center gap-3 md:flex-row md:flex-wrap md:items-center";

  const baseButtonClass = cn(
    "flex min-w-0 items-center",
    alignStart ? "justify-start text-left" : "justify-center text-center",
    "leading-tight",
    "whitespace-normal break-words",
    "max-w-full overflow-hidden",
    buttonClass,
    buttonClassName
  );

  const resolveCta = (
    fromArray: { label?: string; type?: string; target?: string } | undefined,
    fallbackLabel: string,
    fallbackLink?: string
  ) => {
    if (fromArray?.label) {
      if (fromArray.target) return fromArray;
      return resolveCta(undefined, fromArray.label, fallbackLink);
    }
    if (!fallbackLabel.trim()) return undefined;
    const link = fallbackLink?.trim();
    if (link?.startsWith("#")) {
      return { label: fallbackLabel, type: "scroll", target: link.slice(1) };
    }
    if (link?.startsWith("http")) {
      return { label: fallbackLabel, type: "external", target: link };
    }
    if (link) {
      return { label: fallbackLabel, type: "link", target: link };
    }
    return { label: fallbackLabel };
  };

  const effectiveFirst = resolveCta(first, label1, pageCtaLink);
  const effectiveSecond = resolveCta(second, label2);

  const primary = (
    <Button
      variant="primary"
      size={size}
      onClick={() => handleCta(effectiveFirst ?? { label: label1 })}
      style={{
        ...roundedStyle,
        ...sizeOverride,
        ...(heroOverlay ? { color: "#ffffff" } : {}),
      }}
      className={baseButtonClass}
    >
      {renderCtaContent(first?.label ?? cta1, first?.icon, false)}
    </Button>
  );

  const secondary = (
    <Button
      variant="secondary"
      size={size}
      onClick={() => handleCta(effectiveSecond ?? { label: label2 })}
      style={{ ...outlinePrimaryStyle, ...sizeOverride }}
      className={baseButtonClass}
    >
      {renderCtaContent(second?.label ?? cta2, second?.icon, false)}
    </Button>
  );

  return (
    <div className={`flex w-full min-w-0 ${rowClass}`} style={{ alignItems: "stretch" }}>
      {visibleCtas.length <= 1 ? primary : ctaOrder === "primary-secondary" ? (
        <>
          {primary}
          {secondary}
        </>
      ) : (
        <>
          {secondary}
          {primary}
        </>
      )}
    </div>
  );
}