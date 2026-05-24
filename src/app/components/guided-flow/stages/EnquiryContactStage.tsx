import React from "react";
import type { EstimateResult, GuidedFlowAction, GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import { formatGBP } from "../progress";
import { validateEmail, validateUKPhone } from "../../booking/utils/booking-utils";
import {
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function EnquiryContactStage({
  state,
  estimate,
  dispatch,
  goto,
  onSubmitEnquiry,
  onTopActionsChange,
}: {
  state: GuidedFlowState;
  estimate: EstimateResult;
  dispatch: React.Dispatch<GuidedFlowAction>;
  goto: (stage: GuidedFlowState["stage"]) => void;
  onSubmitEnquiry: () => void | Promise<void>;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const isEstimateFlow =
    state.intent === "estimate" || state.lead_intent === "estimate";

  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});

  const handleContinue = React.useCallback(() => {
    const nextErrors: typeof errors = {};
    if (!state.contact.name.trim()) nextErrors.name = "This field is required.";
    if (!state.contact.email.trim()) nextErrors.email = "This field is required.";
    else if (!validateEmail(state.contact.email)) nextErrors.email = "Please enter a valid email.";
    if (state.contact.phone.trim() && !validateUKPhone(state.contact.phone)) {
      nextErrors.phone = "Please enter a valid UK phone number.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (isEstimateFlow) {
      void onSubmitEnquiry();
      return;
    }
    goto("enquiry_message");
  }, [state.contact, isEstimateFlow, onSubmitEnquiry, goto]);

  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("enquiry_contact", {
      back: {
        label: "Back",
        onClick: () => goto(isEstimateFlow ? "services" : "review"),
      },
      primary: {
        label: isEstimateFlow
          ? state.submit.status === "submitting"
            ? "Sending..."
            : "Send my estimate"
          : "Continue",
        onClick: handleContinue,
        disabled: state.submit.status === "submitting",
      },
    });
    return () => onTopActionsChange("enquiry_contact", null);
  }, [onTopActionsChange, goto, isEstimateFlow, handleContinue, state.submit.status]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>
          {isEstimateFlow ? "Where should we send this?" : "Your details"}
        </div>
        {isEstimateFlow && (
          <div className={`${guidedFlowStepSubtitleClass} mt-1`}>
            We'll email you a full breakdown.
          </div>
        )}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4">
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.name ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="Full name"
            value={state.contact.name}
            onChange={(e) => {
              dispatch({ type: "set_contact", key: "name", value: e.target.value });
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {errors.name && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.name}</div>
          )}
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.email ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="Email"
            value={state.contact.email}
            onChange={(e) => {
              dispatch({ type: "set_contact", key: "email", value: e.target.value });
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.email}</div>
          )}
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.phone ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="Phone (optional)"
            value={state.contact.phone}
            onChange={(e) => {
              dispatch({ type: "set_contact", key: "phone", value: e.target.value });
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
          />
          {errors.phone && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.phone}</div>
          )}
          {isEstimateFlow && (
            <textarea
              className="min-h-[6.5rem] w-full rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
              placeholder="Add any details that will help us quote accurately..."
              value={state.contact.message}
              onChange={(e) =>
                dispatch({ type: "set_contact", key: "message", value: e.target.value })
              }
            />
          )}
        </div>
      </div>

      {isEstimateFlow && (
        <div className="mt-2 w-full">
          <div className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_32%,var(--stroke))] bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-3 py-1 text-xs font-semibold text-[var(--text)]">
            Estimated total:{" "}
            <span className="ml-1 tabular-nums text-[var(--accent)]">
              {estimate.visibility === "hidden" ? "TBC" : formatGBP(estimate.total)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

