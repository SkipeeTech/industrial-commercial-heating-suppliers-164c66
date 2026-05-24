import React from "react";
import type { PublicService, SelectedServiceItem } from "../booking/types";
import { guidedFlowStepSubtitleClass, guidedFlowStepTitleClass } from "./layoutTokens";
import { ServiceMultiSelectDropdown } from "./ServiceMultiSelectDropdown";

export function ServicePicker({
  services,
  selected,
  onChange,
}: {
  services: PublicService[];
  selected: SelectedServiceItem[];
  onChange: (next: SelectedServiceItem[]) => void;
}) {
  return (
    <div className="w-full">
      <div className="mb-4 sm:mb-5">
        <div className={guidedFlowStepTitleClass}>Select service(s)</div>
        <div className={`${guidedFlowStepSubtitleClass} mt-2 max-w-2xl`}>
          Choose one or more services. You can adjust quantities and extras next.
        </div>
      </div>

      {services.length === 0 ? (
        <div className="text-sm font-[family-name:var(--font-family)] text-[var(--textMuted)]">No services are available.</div>
      ) : (
        <ServiceMultiSelectDropdown
          services={services}
          selected={selected}
          onChange={onChange}
        />
      )}
    </div>
  );
}

