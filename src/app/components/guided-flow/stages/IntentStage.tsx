import React from "react";
import { IntentChooser } from "../IntentChooser";
import { guidedFlowStageScrollPanelClass, guidedFlowStageShellClass } from "../layoutTokens";
import type { GuidedFlowIntent, GuidedFlowState } from "../types";

export function IntentStage({
  state,
  bookingEnabled,
  showBooking,
  showEnquiry,
  showEstimate,
  bookingTitle,
  bookingDescription,
  bookingNotAvailableText,
  enquiryTitle,
  enquiryDescription,
  estimateTitle,
  estimateDescription,
  onSelectIntent,
}: {
  state: GuidedFlowState;
  bookingEnabled: boolean;
  showBooking: boolean;
  showEnquiry: boolean;
  showEstimate: boolean;
  bookingTitle: string;
  bookingDescription: string;
  bookingNotAvailableText: string;
  enquiryTitle: string;
  enquiryDescription: string;
  estimateTitle: string;
  estimateDescription: string;
  onSelectIntent: (intent: GuidedFlowIntent) => void;
}) {
  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <IntentChooser
          value={state.intent}
          bookingEnabled={bookingEnabled}
          showBooking={showBooking}
          showEnquiry={showEnquiry}
          showEstimate={showEstimate}
          bookingTitle={bookingTitle}
          bookingDescription={bookingDescription}
          bookingNotAvailableText={bookingNotAvailableText}
          enquiryTitle={enquiryTitle}
          enquiryDescription={enquiryDescription}
          estimateTitle={estimateTitle}
          estimateDescription={estimateDescription}
          onSelect={onSelectIntent}
        />
      </div>
    </div>
  );
}

