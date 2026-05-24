import React from "react";
import { CalendarCheck, MessageSquareText, Calculator } from "lucide-react";
import { guidedFlowStepSubtitleClass, guidedFlowStepTitleClass } from "./layoutTokens";
import type { GuidedFlowIntent } from "./types";

export function IntentChooser({
  value,
  onSelect,
  bookingEnabled,
  showBooking = true,
  showEnquiry = true,
  showEstimate = true,
  bookingTitle,
  bookingDescription,
  bookingNotAvailableText,
  enquiryTitle,
  enquiryDescription,
  estimateTitle,
  estimateDescription,
}: {
  value: GuidedFlowIntent | null;
  onSelect: (intent: GuidedFlowIntent) => void;
  bookingEnabled: boolean;
  showBooking?: boolean;
  showEnquiry?: boolean;
  showEstimate?: boolean;
  bookingTitle?: string;
  bookingDescription?: string;
  bookingNotAvailableText?: string;
  enquiryTitle?: string;
  enquiryDescription?: string;
  estimateTitle?: string;
  estimateDescription?: string;
}) {
  const card =
    "w-full min-w-0 cursor-pointer text-left rounded-xl border bg-[var(--surface)] px-3 py-3 shadow-[0_1px_3px_color-mix(in_srgb,var(--text)_10%,transparent)] transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--accent)_7%,var(--surface))] disabled:cursor-not-allowed sm:px-5 sm:py-3.5 md:py-4";
  const iconWrap =
    "h-9 w-9 shrink-0 rounded-lg flex items-center justify-center shadow-[inset_0_1px_0_color-mix(in_srgb,var(--surface)_55%,transparent)] sm:h-10 sm:w-10 md:h-11 md:w-11";
  const iconBg = "color-mix(in srgb, var(--accent) 10%, transparent)";
  const iconColor = "var(--accent)";
  const cardBorder = "color-mix(in srgb, var(--accent) 50%, var(--stroke))";

  const resolvedBookingTitle = bookingTitle || "Book a service";
  const resolvedBookingDescription = bookingDescription || "Pick services and choose a time slot.";
  const resolvedBookingNotAvailableText = bookingNotAvailableText || "Not available";

  const resolvedEnquiryTitle = enquiryTitle || "Enquire about a service";
  const resolvedEnquiryDescription = enquiryDescription || "Tell us what you need and we’ll get back to you.";

  const resolvedEstimateTitle = estimateTitle || "Get an estimate";
  const resolvedEstimateDescription = estimateDescription || "Select services + extras to see an estimated total.";

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-2 sm:gap-3">
        {showBooking && (
          <button
            type="button"
            className={card}
            onClick={() => onSelect("booking")}
            disabled={!bookingEnabled}
            aria-disabled={!bookingEnabled}
            style={{
              borderColor: cardBorder,
              opacity: !bookingEnabled ? 0.55 : undefined,
            }}
          >
            <div className="flex items-start gap-2 sm:items-center sm:gap-3">
              <div className={iconWrap} style={{ background: iconBg }}>
                <CalendarCheck className="h-[18px] w-[18px] sm:h-5 sm:w-5" style={{ color: iconColor }} />
              </div>
              <div className="min-w-0 text-start">
                <div className={guidedFlowStepTitleClass}>
                  {resolvedBookingTitle}{" "}
                  {!bookingEnabled && (
                    <span className="ml-2 text-xs font-medium text-[var(--textMuted)]">
                      {resolvedBookingNotAvailableText}
                    </span>
                  )}
                </div>
                <div className={`${guidedFlowStepSubtitleClass} mt-0.5`}>{resolvedBookingDescription}</div>
              </div>
            </div>
          </button>
        )}

        {showEnquiry && (
          <button
            type="button"
            className={card}
            onClick={() => onSelect("enquiry")}
            style={{ borderColor: cardBorder }}
          >
            <div className="flex items-start gap-2 sm:items-center sm:gap-3">
              <div className={iconWrap} style={{ background: iconBg }}>
                <MessageSquareText className="h-[18px] w-[18px] sm:h-5 sm:w-5" style={{ color: iconColor }} />
              </div>
              <div className="min-w-0 text-start">
                <div className={guidedFlowStepTitleClass}>{resolvedEnquiryTitle}</div>
                <div className={`${guidedFlowStepSubtitleClass} mt-0.5`}>{resolvedEnquiryDescription}</div>
              </div>
            </div>
          </button>
        )}

        {showEstimate && (
          <button
            type="button"
            className={card}
            onClick={() => onSelect("estimate")}
            style={{ borderColor: cardBorder }}
          >
            <div className="flex items-start gap-2 sm:items-center sm:gap-3">
              <div className={iconWrap} style={{ background: iconBg }}>
                <Calculator className="h-[18px] w-[18px] sm:h-5 sm:w-5" style={{ color: iconColor }} />
              </div>
              <div className="min-w-0 text-start">
                <div className={guidedFlowStepTitleClass}>{resolvedEstimateTitle}</div>
                <div className={`${guidedFlowStepSubtitleClass} mt-0.5`}>{resolvedEstimateDescription}</div>
              </div>
            </div>
          </button>
        )}
      </div>
      {!showBooking && !showEnquiry && !showEstimate && (
        <div className="mt-3 rounded-lg border border-[var(--stroke)] bg-[var(--surfaceAlt)] px-4 py-3 text-sm font-[family-name:var(--font-family)] text-[var(--textMuted)]">
          No services are currently available. Please contact us directly.
        </div>
      )}
    </div>
  );
}

