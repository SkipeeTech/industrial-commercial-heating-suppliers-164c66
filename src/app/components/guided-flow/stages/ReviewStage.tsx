import React from "react";
import { EstimateReviewBody } from "../EstimateReview";
import {
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
} from "../layoutTokens";
import type { EstimateResult, GuidedFlowIntent } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";

export function ReviewStage({
  intent,
  estimate,
  canEditExtras,
  primaryLabel,
  onEditServices,
  onEditExtras,
  onBack,
  onPrimaryAction,
  secondaryActions,
  onTopActionsChange,
}: {
  intent: GuidedFlowIntent;
  estimate: EstimateResult;
  canEditExtras?: boolean;
  primaryLabel: string;
  onEditServices: () => void;
  onEditExtras: () => void;
  onBack?: () => void;
  onPrimaryAction: () => void;
  secondaryActions?: Array<{ label: string; onClick: () => void }>;
  onTopActionsChange?: (
    stage: "review",
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("review", {
      back: onBack
        ? {
            label: "Back",
            onClick: onBack,
          }
        : undefined,
      primary: {
        label: primaryLabel,
        onClick: onPrimaryAction,
      },
    });
    return () => onTopActionsChange("review", null);
  }, [onTopActionsChange, onBack, onPrimaryAction, primaryLabel, secondaryActions]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <EstimateReviewBody
          intent={intent}
          estimate={estimate}
          canEditExtras={canEditExtras}
          onEditServices={onEditServices}
          onEditExtras={onEditExtras}
        />
      </div>
    </div>
  );
}
