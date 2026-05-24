import React from "react";
import type { EstimateResult, GuidedFlowIntent } from "./types";
import {
  guidedFlowSeekBackClass,
  guidedFlowSeekPrimaryClass,
  guidedFlowSeekSecondaryOutlineClass,
  guidedFlowShadowSmClass,
  guidedFlowStageFooterClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "./layoutTokens";

function formatCurrencyGBP(amount: number): string {
  return `£${Number(amount || 0).toFixed(2)}`;
}

type EstimateReviewSharedProps = {
  intent: GuidedFlowIntent;
  estimate: EstimateResult;
  canEditExtras?: boolean;
  onEditServices: () => void;
  onEditExtras: () => void;
};

/** Summary + line items (scroll panel body). */
export function EstimateReviewBody({
  intent,
  estimate,
  canEditExtras,
  onEditServices,
  onEditExtras,
}: EstimateReviewSharedProps) {
  const visibility = estimate.visibility;

  const aggregateEyebrow =
    intent === "enquiry"
      ? "Selection summary"
      : intent === "booking"
        ? "Current total"
        : "Estimated total";

  return (
    <div className="w-full">
      <div className="mb-3 sm:mb-4">
        <div className={guidedFlowStepTitleClass}>Review</div>
        <div className={`${guidedFlowStepSubtitleClass} mt-1 max-w-2xl`}>
          Confirm your selection and continue.
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[0.65rem] font-bold font-[family-name:var(--font-family)] uppercase tracking-wide text-[color-mix(in_srgb,var(--text)_62%,var(--bg))] sm:text-xs">
            {aggregateEyebrow}
          </div>
          {intent === "enquiry" ? (
            <div className="mt-1 text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] sm:text-sm">
              {visibility === "hidden"
                ? "Pricing isn't shown for one or more selected services—we'll confirm everything when we reply. Nothing is final until you hear from us."
                : "We'll confirm pricing and details when we respond—nothing is final until you hear from us."}
            </div>
          ) : visibility === "hidden" ? (
            <div className="mt-1 text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] sm:text-sm">
              Pricing is not shown for one or more selected services. You can still proceed.
            </div>
          ) : (
            <div className="mt-1 text-2xl font-bold font-[family-name:var(--font-family)] tabular-nums tracking-tight text-[var(--text)] sm:text-3xl">
              {formatCurrencyGBP(estimate.total)}
            </div>
          )}
        </div>
        <div className="flex shrink-0 flex-col gap-1.5">
          <button
            type="button"
            className={`cursor-pointer rounded-lg border border-[color-mix(in_srgb,var(--stroke)_78%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] px-3 py-1.5 text-xs font-semibold font-[family-name:var(--font-family)] text-[var(--text)] transition-colors hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--stroke))] sm:px-3.5 sm:py-2 sm:text-sm ${guidedFlowShadowSmClass}`}
            onClick={onEditServices}
          >
            Edit services
          </button>
          {canEditExtras && (
            <button
              type="button"
              className={`cursor-pointer rounded-lg border border-[color-mix(in_srgb,var(--stroke)_78%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] px-3 py-1.5 text-xs font-semibold font-[family-name:var(--font-family)] text-[var(--text)] transition-colors hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--stroke))] sm:px-3.5 sm:py-2 sm:text-sm ${guidedFlowShadowSmClass}`}
              onClick={onEditExtras}
            >
              Edit extras
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {estimate.lines.map((line) => (
          <div
            key={line.service_id}
            className={`rounded-lg border bg-[color-mix(in_srgb,var(--text)_2%,var(--surfaceAlt))] p-3 sm:p-3.5 ${guidedFlowShadowSmClass}`}
            style={{
              borderColor: line.show_price_to_customer
                ? "color-mix(in srgb, var(--accent) 22%, var(--stroke))"
                : "color-mix(in srgb, var(--stroke) 88%, transparent)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)] truncate">
                  {line.service_name}
                </div>
                {line.selected_tiers.length > 0 ? (
                  <div className="mt-1 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                    {line.selected_tiers.map((t) => `${t.label} ×${t.quantity}`).join(", ")}
                  </div>
                ) : (
                  <div className="mt-1 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                    Base quantity: {line.base_quantity}
                  </div>
                )}
                <div className="mt-1 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                  {line.extras.length > 0
                    ? `${line.extras.length} extras selected`
                    : "Add extras (optional)"}
                </div>
              </div>
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] font-semibold shrink-0 sm:text-sm">
                {line.show_price_to_customer ? formatCurrencyGBP(line.total) : "—"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Seek row — same shell footer treatment as enquiry contact / message. */
export function EstimateReviewSeekFooter({
  onBack,
  onPrimaryAction,
  primaryLabel,
  secondaryActions,
}: {
  onBack?: () => void;
  onPrimaryAction: () => void;
  primaryLabel: string;
  secondaryActions?: Array<{ label: string; onClick: () => void }>;
}) {
  const primaryWideMin =
    primaryLabel.replace(/\s+/g, " ").trim().length > 20
      ? " sm:!min-w-[17.5rem]"
      : "";

  return (
    <div className={guidedFlowStageFooterClass}>
      {onBack ? (
        <button type="button" className={guidedFlowSeekBackClass} onClick={onBack}>
          Back
        </button>
      ) : (
        <span className="hidden sm:block" aria-hidden />
      )}
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-stretch sm:justify-end">
        <button
          type="button"
          className={`${guidedFlowSeekPrimaryClass}${primaryWideMin}`}
          style={{ background: "var(--accent)" }}
          onClick={onPrimaryAction}
        >
          {primaryLabel}
        </button>
        {secondaryActions?.map((a) => (
          <button
            key={a.label}
            type="button"
            className={guidedFlowSeekSecondaryOutlineClass}
            onClick={a.onClick}
          >
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
