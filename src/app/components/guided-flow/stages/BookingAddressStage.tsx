import React from "react";
import { Button } from "../../Button";
import type { EstimateResult, GuidedFlowAction, GuidedFlowState } from "../types";
import { formatGBP } from "../progress";
import { validatePostcode } from "../../booking/utils/booking-utils";
import {
  guidedFlowDestructiveCalloutClass,
  guidedFlowSeekBackClass,
  guidedFlowSeekPrimaryClass,
  guidedFlowStageFooterClass,
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function BookingAddressStage({
  state,
  estimate,
  dispatch,
  goto,
  onSubmitBooking,
}: {
  state: GuidedFlowState;
  estimate: EstimateResult;
  dispatch: React.Dispatch<GuidedFlowAction>;
  goto: (stage: GuidedFlowState["stage"]) => void;
  onSubmitBooking: () => void | Promise<void>;
}) {
  const [errors, setErrors] = React.useState<{
    line1?: string;
    postcode?: string;
    city?: string;
  }>({});

  const handleSubmitWithValidation = () => {
    const nextErrors: typeof errors = {};
    if (!state.address.line1.trim()) nextErrors.line1 = "This field is required.";
    if (!state.address.postcode.trim()) nextErrors.postcode = "This field is required.";
    else if (!validatePostcode(state.address.postcode)) nextErrors.postcode = "Please enter a valid postcode.";
    if (!state.address.city.trim()) nextErrors.city = "This field is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    void onSubmitBooking();
  };

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>Address</div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4">
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.line1 ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="Address line 1"
            value={state.address.line1}
            onChange={(e) => {
              dispatch({ type: "set_address", key: "line1", value: e.target.value });
              if (errors.line1) setErrors((prev) => ({ ...prev, line1: undefined }));
            }}
          />
          {errors.line1 && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.line1}</div>
          )}
          <input
            className="w-full rounded-lg border border-[var(--stroke)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            placeholder="Address line 2 (optional)"
            value={state.address.line2}
            onChange={(e) => dispatch({ type: "set_address", key: "line2", value: e.target.value })}
          />
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.postcode ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="Postcode"
            value={state.address.postcode}
            onChange={(e) => {
              dispatch({ type: "set_address", key: "postcode", value: e.target.value });
              if (errors.postcode) setErrors((prev) => ({ ...prev, postcode: undefined }));
            }}
          />
          {errors.postcode && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.postcode}</div>
          )}
          <input
            className="w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]"
            style={{ borderColor: errors.city ? "var(--destructive)" : "var(--stroke)" }}
            placeholder="City"
            value={state.address.city}
            onChange={(e) => {
              dispatch({ type: "set_address", key: "city", value: e.target.value });
              if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
            }}
          />
          {errors.city && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.city}</div>
          )}
        </div>
        <div className="mt-3 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] sm:text-sm">
          Current total:{" "}
          {estimate.visibility === "hidden" ? "Available after contact" : formatGBP(estimate.total)}
        </div>
      </div>

      {state.submit.status === "error" && state.submit.error && (
        <div className={guidedFlowDestructiveCalloutClass}>
          {state.submit.error}
        </div>
      )}

      <div className={guidedFlowStageFooterClass}>
        <Button
          variant="ghost"
          className={guidedFlowSeekBackClass}
          onClick={() => goto("booking_contact")}
        >
          Back
        </Button>
        <Button
          variant="primary"
          className={guidedFlowSeekPrimaryClass}
          onClick={handleSubmitWithValidation}
          disabled={state.submit.status === "submitting"}
        >
          {state.submit.status === "submitting" ? "Submitting…" : "Submit booking"}
        </Button>
      </div>
    </div>
  );
}

