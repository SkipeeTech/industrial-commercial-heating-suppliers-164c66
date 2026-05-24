import type { PublicService, SelectedServiceItem } from "../booking/types";

/** True if any selected service exposes line items used as optional extras in the guided flow. */
export function selectedServicesHaveExtrasLineItems(
  selected: SelectedServiceItem[],
  services: PublicService[]
): boolean {
  if (!Array.isArray(selected) || selected.length === 0) return false;
  for (const sel of selected) {
    const svc = services.find((s) => s.id === sel.service_id);
    const len = Array.isArray(svc?.line_items) ? svc.line_items.length : 0;
    if (len > 0) return true;
  }
  return false;
}