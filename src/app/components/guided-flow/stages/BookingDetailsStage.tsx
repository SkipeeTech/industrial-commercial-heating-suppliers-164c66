import React from "react";
import type { EstimateResult, GuidedFlowAction, GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import { validateEmail, validatePostcode, validateUKPhone } from "../../booking/utils/booking-utils";
import {
  guidedFlowDestructiveCalloutClass,
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

type BookingDetailsErrors = {
  name?: string;
  email?: string;
  phone?: string;
  line1?: string;
  postcode?: string;
  city?: string;
};

const bookingInputClassName =
  "w-full rounded-lg border bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] font-[family-name:var(--font-family)]";

const sectionLabelClassName = `${guidedFlowStepSubtitleClass} text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]`;

export function BookingDetailsStage({
  state,
  dispatch,
  goto,
  estimate: _estimate,
  onSubmitBooking,
  onTopActionsChange,
}: {
  state: GuidedFlowState;
  dispatch: React.Dispatch<GuidedFlowAction>;
  goto: (stage: GuidedFlowState["stage"]) => void;
  estimate: EstimateResult;
  onSubmitBooking: () => void | Promise<void>;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const [errors, setErrors] = React.useState<BookingDetailsErrors>({});

  const handleSubmit = React.useCallback(() => {
    const nextErrors: BookingDetailsErrors = {};

    if (!state.contact.name.trim()) nextErrors.name = "This field is required.";
    if (!state.contact.email.trim()) nextErrors.email = "This field is required.";
    else if (!validateEmail(state.contact.email)) nextErrors.email = "Please enter a valid email.";
    if (!state.contact.phone.trim()) nextErrors.phone = "This field is required.";
    else if (!validateUKPhone(state.contact.phone)) nextErrors.phone = "Please enter a valid UK phone number.";

    if (!state.address.line1.trim()) nextErrors.line1 = "This field is required.";
    if (!state.address.postcode.trim()) nextErrors.postcode = "This field is required.";
    else if (!validatePostcode(state.address.postcode)) nextErrors.postcode = "Please enter a valid postcode.";
    if (!state.address.city.trim()) nextErrors.city = "This field is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    void onSubmitBooking();
  }, [state.contact, state.address, onSubmitBooking]);

  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("booking_contact", {
      back: {
        label: "Back",
        onClick: () => goto("booking_schedule"),
      },
      primary: {
        label: state.submit.status === "submitting" ? "Submitting…" : "Submit booking",
        onClick: handleSubmit,
        disabled: state.submit.status === "submitting",
      },
    });
    return () => onTopActionsChange("booking_contact", null);
  }, [onTopActionsChange, goto, handleSubmit, state.submit.status]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>Almost there</div>
        <p className={`${guidedFlowStepSubtitleClass} mt-1`}>
          Tell us where to come and how to reach you.
        </p>

        <div className="mt-5">
          <div className={sectionLabelClassName}>Your details</div>
          <div className="mt-2.5 grid grid-cols-1 gap-3">
            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.name ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="Full name"
              value={state.contact.name}
              onChange={(e) => {
                dispatch({ type: "set_contact", key: "name", value: e.target.value });
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
            />
            {errors.name && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.name}
              </div>
            )}

            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.email ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="Email"
              value={state.contact.email}
              onChange={(e) => {
                dispatch({ type: "set_contact", key: "email", value: e.target.value });
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
            {errors.email && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.email}
              </div>
            )}

            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.phone ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="Phone"
              value={state.contact.phone}
              onChange={(e) => {
                dispatch({ type: "set_contact", key: "phone", value: e.target.value });
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
            />
            {errors.phone && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.phone}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-[color-mix(in_srgb,var(--stroke)_65%,transparent)] pt-5">
          <div className={sectionLabelClassName}>Service address</div>
          <div className="mt-2.5 grid grid-cols-1 gap-3">
            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.line1 ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="Address line 1"
              value={state.address.line1}
              onChange={(e) => {
                dispatch({ type: "set_address", key: "line1", value: e.target.value });
                if (errors.line1) setErrors((prev) => ({ ...prev, line1: undefined }));
              }}
            />
            {errors.line1 && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.line1}
              </div>
            )}

            <input
              className={`${bookingInputClassName} border-[var(--stroke)]`}
              placeholder="Address line 2 (optional)"
              value={state.address.line2}
              onChange={(e) => dispatch({ type: "set_address", key: "line2", value: e.target.value })}
            />

            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.postcode ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="Postcode"
              value={state.address.postcode}
              onChange={(e) => {
                dispatch({ type: "set_address", key: "postcode", value: e.target.value });
                if (errors.postcode) setErrors((prev) => ({ ...prev, postcode: undefined }));
              }}
            />
            {errors.postcode && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.postcode}
              </div>
            )}

            <input
              className={bookingInputClassName}
              style={{ borderColor: errors.city ? "var(--destructive)" : "var(--stroke)" }}
              placeholder="City"
              value={state.address.city}
              onChange={(e) => {
                dispatch({ type: "set_address", key: "city", value: e.target.value });
                if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
              }}
            />
            {errors.city && (
              <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">
                {errors.city}
              </div>
            )}
          </div>
        </div>
      </div>

      {state.submit.status === "error" && state.submit.error && (
        <div className={guidedFlowDestructiveCalloutClass}>
          {state.submit.error}
        </div>
      )}

    </div>
  );
}
