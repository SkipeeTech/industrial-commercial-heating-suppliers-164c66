/**
 * Types for booking flow: public services API and selected services
 */

export interface PublicServiceLineItem {
  type: "labour" | "material" | "equipment";
  description: string;
  quantity: number;
  unit_price: number;
  vat_applicable: boolean;
}

export interface PublicServicePriceTier {
  id: string;
  label: string;
  price: number;
  description?: string;
}

export interface PublicService {
  id: string;
  name: string;
  description: string | null;
  base_price: number | null;
  pricing_mode?: "single" | "tiered";
  price_tiers?: PublicServicePriceTier[];
  line_items: PublicServiceLineItem[];
  show_price_to_customer: boolean;
  // Controls whether this service is shown in visitor guidedFlow pickers
  // for each intent type. When false, the service is excluded.
  show_in_booking_flow?: boolean;
  show_in_enquiry_flow?: boolean;
  show_in_estimate_flow?: boolean;
  total?: number;
}

export interface SelectedServiceAddOn {
  line_item_index: number;
  quantity: number;
}

export interface SelectedServiceTier {
  tier_id: string;
  quantity: number;
}

export interface SelectedServiceItem {
  service_id: string;
  base_quantity: number;
  selected_tiers?: SelectedServiceTier[];
  add_ons: SelectedServiceAddOn[];
}
