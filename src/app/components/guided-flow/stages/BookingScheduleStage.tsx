import React from "react";
import { Button } from "../../Button";
import { TimeSlotStep } from "../../booking/steps/TimeSlotStep";
import { hasValidBookingSchedule } from "../../booking/utils/booking-utils";
import type { SpacingTokens, TypographyTokens } from "../../hero/types";
import type { GuidedFlowState, GuidedFlowAction } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import {
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function BookingScheduleStage({
  state,
  dispatch,
  bookingMode,
  websiteId,
  apiBaseUrl,
  typography,
  spacing,
  primaryColor,
  goto,
  onTopActionsChange,
}: {
  state: GuidedFlowState;
  dispatch: React.Dispatch<GuidedFlowAction>;
  bookingMode: string;
  websiteId: string;
  apiBaseUrl: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  goto: (stage: GuidedFlowState["stage"]) => void;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleScheduleChange = (field: string, value: unknown) => {
    dispatch({ type: "set_schedule", key: field as keyof GuidedFlowState["schedule"], value });
    setErrors({});
  };

  const handleContinue = React.useCallback(() => {
    if (!hasValidBookingSchedule(state.schedule, bookingMode)) {
      setErrors({
        time_slot: "Please select a date and time slot before continuing.",
      });
      return;
    }
    setErrors({});
    goto("booking_contact");
  }, [state.schedule, bookingMode, goto]);

  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("booking_schedule", {
      back: {
        label: "Back",
        onClick: () => goto("services"),
      },
      primary: {
        label: "Continue",
        onClick: handleContinue,
      },
    });
    return () => onTopActionsChange("booking_schedule", null);
  }, [onTopActionsChange, goto, handleContinue]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <TimeSlotStep
          title="When works for you?"
          subtitle="Pick a date and time — we'll confirm availability."
          titleClassName={guidedFlowStepTitleClass}
          subtitleClassName={guidedFlowStepSubtitleClass}
          data={{
            confirmed_date: state.schedule.confirmed_date,
            confirmed_start_time: state.schedule.confirmed_start_time,
            confirmed_end_time: state.schedule.confirmed_end_time,
            requested_slots: state.schedule.requested_slots,
          }}
          onChange={handleScheduleChange}
          errors={errors}
          bookingMode={bookingMode as "instant" | "request"}
          websiteId={websiteId}
          apiBaseUrl={apiBaseUrl}
          typography={typography}
          spacing={spacing}
          primaryColor={primaryColor}
          Button={Button}
          compactTypography
        />
      </div>

    </div>
  );
}

