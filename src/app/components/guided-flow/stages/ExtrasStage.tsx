import React from "react";
import { ExtrasConfigurator } from "../ExtrasConfigurator";
import type { PublicService, SelectedServiceItem } from "../../booking/types";
import type { GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import {
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
} from "../layoutTokens";

export function ExtrasStage({
  services,
  selected,
  canContinue,
  onGoto,
  onChangeSelected,
  onTopActionsChange,
}: {
  services: PublicService[];
  selected: SelectedServiceItem[];
  canContinue: boolean;
  onGoto: (stage: GuidedFlowState["stage"]) => void;
  onChangeSelected: (next: SelectedServiceItem[]) => void;
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  React.useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("extras", {
      back: {
        label: "Back",
        onClick: () => onGoto("services"),
      },
      primary: {
        label: "Review",
        onClick: () => onGoto("review"),
        disabled: !canContinue,
      },
    });
    return () => onTopActionsChange("extras", null);
  }, [onTopActionsChange, onGoto, canContinue]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        <ExtrasConfigurator
          services={services}
          selected={selected}
          onChange={onChangeSelected}
        />
      </div>
    </div>
  );
}

