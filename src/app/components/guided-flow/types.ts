import type { PublicService, SelectedServiceItem } from "../booking/types";

export type GuidedFlowIntent = "booking" | "enquiry" | "estimate";

export type GuidedFlowMilestone =
  | "choose_intent"
  | "select_services"
  | "configure_extras"
  | "review_estimate"
  | "booking_schedule"
  | "booking_address"
  | "booking_contact"
  | "enquiry_contact"
  | "enquiry_message"
  | "done";

export type GuidedFlowProgressModel = {
  milestones: GuidedFlowMilestone[];
  completed: Set<GuidedFlowMilestone>;
};

export type EstimateVisibility = "full" | "partial" | "hidden";

export type EstimateLine = {
  service_id: string;
  service_name: string;
  base_quantity: number;
  base_price: number;
  base_total: number;
  tiers_total: number;
  selected_tiers: Array<{
    tier_id: string;
    label: string;
    unit_price: number;
    quantity: number;
    total: number;
  }>;
  extras_total: number;
  extras: Array<{
    line_item_index: number;
    description: string;
    unit_price: number;
    quantity: number;
    total: number;
  }>;
  total: number;
  show_price_to_customer: boolean;
};

export type EstimateResult = {
  visibility: EstimateVisibility;
  currency: string;
  subtotal: number;
  total: number;
  lines: EstimateLine[];
  hiddenServicesCount: number;
};

export type GuidedFlowState = {
  intent: GuidedFlowIntent | null;
  // The "lead" classification used when submitting to the backend/app.
  // For example: when the user starts with `estimate` but navigates through
  // the enquiry contact screens, we still want `intent: "estimate"` stored.
  lead_intent: GuidedFlowIntent | null;
  stage:
    | "intent"
    | "services"
    | "extras"
    | "review"
    | "booking_schedule"
    | "booking_address"
    | "booking_contact"
    | "enquiry_contact"
    | "enquiry_message"
    | "done";
  history: GuidedFlowState["stage"][];
  selected_services: SelectedServiceItem[];
  contact: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  attachments: string[];
  address: {
    line1: string;
    line2: string;
    postcode: string;
    city: string;
    country: string;
  };
  schedule: {
    confirmed_date?: string;
    confirmed_start_time?: string;
    confirmed_end_time?: string;
    requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
  };
  submit: {
    status: "idle" | "submitting" | "success" | "error";
    error: string | null;
    successMessage: string | null;
  };
};

export type GuidedFlowAction =
  | { type: "set_intent"; intent: GuidedFlowIntent }
  | { type: "set_intent_only"; intent: GuidedFlowIntent }
  | { type: "set_stage"; stage: GuidedFlowState["stage"] }
  | { type: "go_back" }
  | { type: "reset" }
  | { type: "set_selected_services"; selected_services: SelectedServiceItem[] }
  | { type: "set_contact"; key: keyof GuidedFlowState["contact"]; value: string }
  | { type: "set_attachments"; attachments: string[] }
  | { type: "set_address"; key: keyof GuidedFlowState["address"]; value: string }
  | { type: "set_schedule"; key: keyof GuidedFlowState["schedule"]; value: any }
  | { type: "submit_start" }
  | { type: "submit_success"; message: string }
  | { type: "submit_error"; error: string }
  | { type: "reset_submit" };

export function getDefaultGuidedFlowState(): GuidedFlowState {
  return {
    intent: null,
    lead_intent: null,
    stage: "intent",
    history: [],
    selected_services: [],
    contact: { name: "", email: "", phone: "", message: "" },
    attachments: [],
    address: {
      line1: "",
      line2: "",
      postcode: "",
      city: "",
      country: "UK",
    },
    schedule: {
      requested_slots: [],
    },
    submit: { status: "idle", error: null, successMessage: null },
  };
}

export function guidedFlowReducer(
  state: GuidedFlowState,
  action: GuidedFlowAction
): GuidedFlowState {
  switch (action.type) {
    case "set_stage":
      if (action.stage === state.stage) return state;
      return { ...state, stage: action.stage, history: [...state.history, state.stage] };
    case "go_back": {
      if (!state.history.length) return state;
      const nextHistory = state.history.slice(0, -1);
      const prevStage = state.history[state.history.length - 1];
      return { ...state, stage: prevStage, history: nextHistory };
    }
    case "reset":
      // Full reset: return to the reducer's initial model so derived progress becomes 0%.
      return getDefaultGuidedFlowState();
    case "set_intent_only":
      // Intent-only transition (used when jumping from "estimate done" into booking/enquiry)
      // so we don't force the stage back to services.
      return {
        ...state,
        intent: action.intent,
        submit: { status: "idle", error: null, successMessage: null },
      };
    case "set_intent":
      return {
        ...state,
        intent: action.intent,
        lead_intent: action.intent,
        stage: "services",
        history: ["intent"],
        submit: { status: "idle", error: null, successMessage: null },
      };
    case "set_selected_services":
      return { ...state, selected_services: action.selected_services };
    case "set_contact":
      return {
        ...state,
        contact: { ...state.contact, [action.key]: action.value },
      };
    case "set_attachments":
      return { ...state, attachments: action.attachments };
    case "set_address":
      return {
        ...state,
        address: { ...state.address, [action.key]: action.value },
      };
    case "set_schedule":
      return {
        ...state,
        schedule: { ...state.schedule, [action.key]: action.value },
      };
    case "submit_start":
      return {
        ...state,
        submit: { status: "submitting", error: null, successMessage: null },
      };
    case "submit_success":
      return {
        ...state,
        submit: { status: "success", error: null, successMessage: action.message },
      };
    case "submit_error":
      return {
        ...state,
        submit: { status: "error", error: action.error, successMessage: null },
      };
    case "reset_submit":
      return { ...state, submit: { status: "idle", error: null, successMessage: null } };
    default:
      return state;
  }
}

export function getServiceById(
  services: PublicService[],
  serviceId: string
): PublicService | undefined {
  return services.find((s) => s.id === serviceId);
}

