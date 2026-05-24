import React from "react";
import { Button } from "../../Button";
import type { GuidedFlowAction, GuidedFlowState } from "../types";
import { validateEmail, validateUKPhone } from "../../booking/utils/booking-utils";
import {
  guidedFlowSeekBackClass,
  guidedFlowSeekPrimaryClass,
  guidedFlowStageFooterClass,
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function BookingContactStage({
  state,
  dispatch,
  goto,
}: {
  state: GuidedFlowState;
  dispatch: React.Dispatch<GuidedFlowAction>;
  goto: (stage: GuidedFlowState["stage"]) => void;
}) {
  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});

  const handleContinue = () => {
    const nextErrors: typeof errors = {};
    if (!state.contact.name.trim()) nextErrors.name = "This field is required.";
    if (!state.contact.email.trim()) nextErrors.email = "This field is required.";
    else if (!validateEmail(state.contact.email)) nextErrors.email = "Please enter a valid email.";
    if (!state.contact.phone.trim()) nextErrors.phone = "This field is required.";
    else if (!validateUKPhone(state.contact.phone)) nextErrors.phone = "Please enter a valid UK phone number.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    goto("booking_address");
  };

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <div className={guidedFlowStepTitleClass}>Your details</div>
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
            placeholder="Phone"
            value={state.contact.phone}
            onChange={(e) => {
              dispatch({ type: "set_contact", key: "phone", value: e.target.value });
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
          />
          {errors.phone && (
            <div className="text-xs font-[family-name:var(--font-family)] text-[var(--destructive)]">{errors.phone}</div>
          )}
        </div>
      </div>

      <div className={guidedFlowStageFooterClass}>
        <Button
          variant="ghost"
          className={guidedFlowSeekBackClass}
          onClick={() => goto("booking_schedule")}
        >
          Back
        </Button>
        <Button
          variant="primary"
          className={guidedFlowSeekPrimaryClass}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

