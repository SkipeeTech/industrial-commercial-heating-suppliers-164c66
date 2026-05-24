import type { GuidedFlowIntent, GuidedFlowMilestone } from "./types";
import { getDefaultGuidedFlowState } from "./types";
import {
  validateEmail,
  validatePostcode,
  validateUKPhone,
} from "../booking/utils/booking-utils";

export function getMilestones(intent: GuidedFlowIntent | null): GuidedFlowMilestone[] {
  const base: GuidedFlowMilestone[] = [
    "choose_intent",
    "select_services",
    "configure_extras",
    "review_estimate",
  ];
  if (!intent) return base;
  if (intent === "booking") {
    return [...base, "booking_schedule", "booking_contact", "booking_address", "done"];
  }
  if (intent === "enquiry" || intent === "estimate") {
    return [...base, "enquiry_contact", "enquiry_message", "done"];
  }
  return [...base, "done"];
}

export function computeCompleted(
  state: ReturnType<typeof getDefaultGuidedFlowState>,
  intent: GuidedFlowIntent | null
): Set<GuidedFlowMilestone> {
  const c = new Set<GuidedFlowMilestone>();
  if (state.intent) c.add("choose_intent");
  if (Array.isArray(state.selected_services) && state.selected_services.length > 0) {
    c.add("select_services");
    // Configure extras milestone: at least one service has quantity or any add-on qty
    const hasQty = state.selected_services.some((s) => (s.base_quantity ?? 0) > 0);
    if (hasQty) c.add("configure_extras");
  }
  // Review is reached when stage >= review
  if (
    ["review", "booking_schedule", "booking_contact", "booking_address", "enquiry_contact", "enquiry_message", "done"].includes(
      state.stage
    )
  ) {
    c.add("review_estimate");
  }

  if (intent === "booking") {
    const hasSlot =
      (state.schedule.confirmed_date &&
        state.schedule.confirmed_start_time &&
        state.schedule.confirmed_end_time) ||
      (Array.isArray(state.schedule.requested_slots) && state.schedule.requested_slots.length > 0);
    if (hasSlot) c.add("booking_schedule");

    if (
      state.contact.name.trim() &&
      validateEmail(state.contact.email) &&
      validateUKPhone(state.contact.phone)
    ) {
      c.add("booking_contact");
    }

    if (state.address.line1.trim() && state.address.city.trim() && validatePostcode(state.address.postcode)) {
      c.add("booking_address");
    }
  }

  if (intent === "enquiry" || intent === "estimate") {
    if (
      state.contact.name.trim() &&
      validateEmail(state.contact.email) &&
      (state.contact.phone.trim() ? validateUKPhone(state.contact.phone) : true)
    ) {
      c.add("enquiry_contact");
    }

    // Note: this keeps behavior identical to the existing implementation in GuidedFlow.tsx.
    if (state.contact.message.trim().length >= 0) {
      c.add("enquiry_message");
    }
  }

  if (state.submit.status === "success") c.add("done");
  if (state.stage === "done") c.add("done");
  return c;
}

export function formatGBP(n: number): string {
  return `£${Number(n || 0).toFixed(2)}`;
}

