import type { PublicService, SelectedServiceItem } from "../booking/types";
import type { EstimateLine, EstimateResult, EstimateVisibility } from "./types";

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function safeNumber(n: unknown): number {
  const x = typeof n === "number" && Number.isFinite(n) ? n : 0;
  return x;
}

export function buildServiceDescription(
  selected: SelectedServiceItem[],
  services: PublicService[]
): string {
  if (!Array.isArray(selected) || selected.length === 0) return "";
  const parts = selected
    .map((sel) => {
      const svc = services.find((s) => s.id === sel.service_id);
      const name = svc?.name ?? sel.service_id;
      const selectedTiers = Array.isArray(sel.selected_tiers) ? sel.selected_tiers : [];
      const tierNames =
        svc?.pricing_mode === "tiered" && Array.isArray(svc.price_tiers)
          ? selectedTiers
              .map((t) => {
                const tier = svc.price_tiers?.find((x) => x.id === t.tier_id);
                if (!tier || (t.quantity ?? 0) <= 0) return null;
                return `${tier.label} (×${t.quantity})`;
              })
              .filter((v): v is string => Boolean(v))
          : [];
      const q = typeof sel.base_quantity === "number" ? sel.base_quantity : 1;
      const basePart =
        tierNames.length > 0 ? `${name} [${tierNames.join(", ")}]` : q > 0 ? `${name} (×${q})` : name;
      const addOnCount = Array.isArray(sel.add_ons)
        ? sel.add_ons.reduce((acc, a) => acc + (a.quantity ?? 0), 0)
        : 0;
      return addOnCount > 0 ? `${basePart} + extras` : basePart;
    })
    .filter(Boolean);
  return parts.join(", ");
}

export function calculateEstimate(
  selected: SelectedServiceItem[],
  services: PublicService[],
  options?: { currency?: string }
): EstimateResult {
  const currency = options?.currency ?? "gbp";
  const lines: EstimateLine[] = [];

  let total = 0;
  let hiddenServicesCount = 0;
  let visibility: EstimateVisibility = "full";

  for (const sel of selected || []) {
    const svc = services.find((s) => s.id === sel.service_id);
    if (!svc) continue;

    const show = svc.show_price_to_customer !== false;
    if (!show) {
      hiddenServicesCount += 1;
      visibility = visibility === "full" ? "partial" : visibility;
    }

    const baseQty = typeof sel.base_quantity === "number" ? sel.base_quantity : 1;
    const isTiered = svc.pricing_mode === "tiered" && Array.isArray(svc.price_tiers);
    const basePrice = safeNumber(svc.base_price);
    const baseTotal = isTiered ? 0 : round2(basePrice * Math.max(0, baseQty));
    const selectedTiers: EstimateLine["selected_tiers"] = [];
    let tiersTotal = 0;
    if (isTiered) {
      const tierMap = new Map((svc.price_tiers || []).map((t) => [t.id, t]));
      for (const selTier of sel.selected_tiers || []) {
        const tier = tierMap.get(selTier.tier_id);
        if (!tier) continue;
        const qty = Math.max(0, Number(selTier.quantity) || 0);
        if (qty <= 0) continue;
        const price = safeNumber(tier.price);
        const total = round2(price * qty);
        tiersTotal += total;
        selectedTiers.push({
          tier_id: tier.id,
          label: tier.label,
          unit_price: price,
          quantity: qty,
          total,
        });
      }
      tiersTotal = round2(tiersTotal);
    }

    const extras: EstimateLine["extras"] = [];
    let extrasTotal = 0;

    for (const a of sel.add_ons || []) {
      const idx = a.line_item_index;
      const qty = typeof a.quantity === "number" ? a.quantity : 0;
      if (qty <= 0) continue;
      const line = Array.isArray(svc.line_items) ? svc.line_items[idx] : undefined;
      if (!line) continue;
      const unitPrice = safeNumber((line as any).unit_price);
      const lineTotal = round2(unitPrice * qty);
      extrasTotal += lineTotal;
      extras.push({
        line_item_index: idx,
        description: String((line as any).description ?? "Extra"),
        unit_price: unitPrice,
        quantity: qty,
        total: lineTotal,
      });
    }

    extrasTotal = round2(extrasTotal);
    const lineTotal = round2(baseTotal + tiersTotal + extrasTotal);
    if (show) total += lineTotal;

    lines.push({
      service_id: svc.id,
      service_name: svc.name,
      base_quantity: baseQty,
      base_price: basePrice,
      base_total: baseTotal,
      tiers_total: tiersTotal,
      selected_tiers: selectedTiers,
      extras_total: extrasTotal,
      extras,
      total: lineTotal,
      show_price_to_customer: show,
    });
  }

  total = round2(total);

  if (lines.length === 0) {
    visibility = "hidden";
  }
  if (hiddenServicesCount > 0 && total === 0) {
    visibility = "hidden";
  }

  return {
    visibility,
    currency,
    subtotal: total,
    total,
    lines,
    hiddenServicesCount,
  };
}

