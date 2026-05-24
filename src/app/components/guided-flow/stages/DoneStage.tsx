import React from "react";
import { Button } from "../../Button";
import type { EstimateResult, GuidedFlowIntent, GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import { formatGBP } from "../progress";
import {
  guidedFlowSeekBackClass,
  guidedFlowSeekPrimaryClass,
  guidedFlowShadowSmClass,
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function DoneStage({
  state,
  intent,
  estimate,
  onCloseEstimate,
  bookingEnabled,
  goto,
  onTopActionsChange,
}: {
  state: GuidedFlowState;
  intent: GuidedFlowIntent | null;
  estimate: EstimateResult;
  onCloseEstimate?: () => void;
  bookingEnabled: boolean;
  goto: (stage: GuidedFlowState["stage"]) => void;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const isEstimateDone =
    intent === "estimate" || state.lead_intent === "estimate";
  const [animatedTotal, setAnimatedTotal] = React.useState(0);
  const showLegacyFooterActions =
    state.submit.status !== "success" && !isEstimateDone;

  React.useEffect(() => {
    if (!onTopActionsChange) return;
    if (!showLegacyFooterActions) {
      onTopActionsChange("done", null);
      return;
    }

    const actions: GuidedFlowTopActions = bookingEnabled
      ? {
          back: {
            label: "Send as enquiry",
            onClick: () => goto("enquiry_contact"),
          },
          primary: {
            label: "Book now",
            onClick: () => goto("booking_schedule"),
          },
        }
      : {
          primary: {
            label: "Send as enquiry",
            onClick: () => goto("enquiry_contact"),
          },
        };

    onTopActionsChange("done", actions);
    return () => onTopActionsChange("done", null);
  }, [onTopActionsChange, showLegacyFooterActions, bookingEnabled, goto]);

  React.useEffect(() => {
    if (!isEstimateDone || estimate.visibility === "hidden") {
      setAnimatedTotal(estimate.total);
      return;
    }
    const durationMs = 800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedTotal(estimate.total * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [estimate.total, estimate.visibility, isEstimateDone]);

  if (isEstimateDone) {
    const hiddenPricing = estimate.visibility === "hidden";
    return (
      <div className={guidedFlowStageShellClass}>
        <div className={guidedFlowStageScrollPanelClass}>
          <div className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Here's your estimate
          </div>
          <div className="mt-1 text-sm text-[color-mix(in_srgb,var(--text)_68%,var(--bg))]">
            This is based on your selections. We'll be in touch to confirm.
          </div>

          {hiddenPricing ? (
            <div
              className={`mt-4 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-4 text-sm leading-relaxed text-[color-mix(in_srgb,var(--text)_70%,var(--bg))] ${guidedFlowShadowSmClass}`}
            >
              We'll be in touch shortly with a full quote.
            </div>
          ) : (
            <>
            <div
              className={`mt-4 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_70%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-4 ${guidedFlowShadowSmClass}`}
            >
              <div className="space-y-3">
                {estimate.lines.map((line) => (
                  <div key={line.service_id} className="border-b border-[color-mix(in_srgb,var(--stroke)_55%,transparent)] pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-sm font-semibold text-[var(--text)]">
                        {line.service_name}
                      </div>
                      <div className="text-sm font-semibold tabular-nums text-[var(--text)]">
                        {line.show_price_to_customer ? formatGBP(line.total) : "—"}
                      </div>
                    </div>
                    {line.extras.map((extra) => (
                      <div
                        key={`${line.service_id}_${extra.line_item_index}`}
                        className="mt-1 flex items-start justify-between gap-3 pl-4"
                      >
                        <div className="text-xs text-[var(--textMuted)]">
                          {extra.description}
                        </div>
                        <div className="text-xs tabular-nums text-[var(--textMuted)]">
                          {line.show_price_to_customer ? formatGBP(extra.total) : "—"}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                <div className="flex items-center justify-between pt-1 text-sm text-[var(--textMuted)]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatGBP(estimate.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[color-mix(in_srgb,var(--stroke)_65%,transparent)] pt-3">
                  <span className="text-base font-bold text-[var(--text)]">Total</span>
                  <span className="text-xl font-black tabular-nums tracking-tight text-[var(--accent)] sm:text-2xl">
                    {formatGBP(animatedTotal)}
                  </span>
                </div>
              </div>
            </div>
            <div
              className={`mt-3 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_50%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-4 text-sm font-[family-name:var(--font-family)] leading-relaxed text-[color-mix(in_srgb,var(--text)_50%,var(--bg))] ${guidedFlowShadowSmClass}`}
            >
              This is an{" "}
              <span className="font-semibold text-[color-mix(in_srgb,var(--text)_70%,var(--bg))]">
                indicative estimate only
              </span>{" "}
              and is not a binding quote. A formal written quote will be provided and
              must be agreed before any work begins.
            </div>
            </>
          )}
          <div className="mt-6 flex w-full flex-col gap-2">
            {!hiddenPricing && (
              <Button
                variant="primary"
                className={guidedFlowSeekPrimaryClass}
                onClick={() => goto("enquiry_contact")}
              >
                Request a formal quote
              </Button>
            )}
            <Button
              variant="ghost"
              className={guidedFlowSeekBackClass}
              onClick={onCloseEstimate}
            >
              Done
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>
          {state.submit.status === "success" ? "All set" : "Done"}
        </div>

        {state.submit.successMessage && (
          <div
            className={`mt-3 rounded-xl border border-[color-mix(in_srgb,var(--accent)_30%,var(--stroke))] bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] p-3 text-xs font-[family-name:var(--font-family)] leading-snug text-[var(--text)] sm:p-4 sm:text-sm sm:leading-normal ${guidedFlowShadowSmClass}`}
          >
            {state.submit.successMessage}
          </div>
        )}

        {state.submit.status !== "success" && !isEstimateDone && intent === "enquiry" && (
          <div
            className={`mt-3 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-3 text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] sm:p-4 sm:text-sm sm:leading-normal ${guidedFlowShadowSmClass}`}
          >
            There's no obligation—send your enquiry and we'll get back to you with pricing and next steps.
          </div>
        )}

        {state.submit.status !== "success" && !isEstimateDone && intent === "booking" && (
          <div
            className={`mt-3 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-3 text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] sm:p-4 sm:text-sm sm:leading-normal ${guidedFlowShadowSmClass}`}
          >
            Almost there—finish your details to confirm your booking.
          </div>
        )}

        {state.submit.status !== "success" &&
          !isEstimateDone &&
          intent !== "enquiry" &&
          intent !== "booking" && (
            <div
              className={`mt-3 rounded-xl border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surfaceAlt))] p-3 text-xs font-[family-name:var(--font-family)] leading-snug text-[color-mix(in_srgb,var(--text)_68%,var(--bg))] sm:p-4 sm:text-sm sm:leading-normal ${guidedFlowShadowSmClass}`}
            >
              Continue when you're ready.
            </div>
          )}
      </div>

    </div>
  );
}

