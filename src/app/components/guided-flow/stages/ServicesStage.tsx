import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { ServicePicker } from "../ServicePicker";
import type { PublicService, SelectedServiceItem } from "../../booking/types";
import type { GuidedFlowState } from "../types";
import type { GuidedFlowTopActions } from "../GuidedFlowShell";
import { formatGBP } from "../progress";
import {
  guidedFlowStageScrollPanelClass,
  guidedFlowStageShellClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "../layoutTokens";

export function ServicesStage({
  services,
  selected,
  canContinue,
  onGoto,
  onChangeSelected,
  intent,
  estimateTotal,
  estimateVisibility,
  nextStageAfterServices = "extras",
  onTopActionsChange,
}: {
  services: PublicService[];
  selected: SelectedServiceItem[];
  canContinue: boolean;
  onGoto: (stage: GuidedFlowState["stage"]) => void;
  onChangeSelected: (next: SelectedServiceItem[]) => void;
  intent: GuidedFlowState["intent"];
  estimateTotal: number;
  estimateVisibility: "full" | "partial" | "hidden";
  /** When there are no extra line items on any selected service, use `"review"` to skip the extras step. */
  nextStageAfterServices?: GuidedFlowState["stage"];
  onTopActionsChange?: (
    stage: GuidedFlowState["stage"],
    actions: GuidedFlowTopActions | null
  ) => void;
}) {
  const isEstimate = intent === "estimate";
  const isBooking = intent === "booking";
  const [searchQuery, setSearchQuery] = useState("");
  const [shake, setShake] = useState(false);
  const [showShakeHint, setShowShakeHint] = useState(false);
  const shakeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const shouldShowSearch = (isEstimate || isBooking) && services.length > 5;
  const filteredServices = useMemo(() => {
    if (!normalizedSearchQuery) return services;
    return services.filter((service) => {
      const name = service.name?.toLowerCase() ?? "";
      const description = service.description?.toLowerCase() ?? "";
      return name.includes(normalizedSearchQuery) || description.includes(normalizedSearchQuery);
    });
  }, [normalizedSearchQuery, services]);
  const hasNoSearchResults =
    (isEstimate || isBooking) &&
    normalizedSearchQuery.length > 0 &&
    filteredServices.length === 0;

  useEffect(() => {
    if (shake) {
      setShowShakeHint(true);
      if (hintTimeoutRef.current) {
        clearTimeout(hintTimeoutRef.current);
        hintTimeoutRef.current = null;
      }
      return;
    }
    if (!showShakeHint) return;
    hintTimeoutRef.current = setTimeout(() => {
      setShowShakeHint(false);
      hintTimeoutRef.current = null;
    }, 220);
  }, [shake, showShakeHint]);

  useEffect(() => {
    return () => {
      if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    };
  }, []);

  const selectedById = useMemo(
    () => new Map(selected.map((item) => [item.service_id, item])),
    [selected]
  );

  const toggleService = (serviceId: string) => {
    const exists = selected.some((s) => s.service_id === serviceId);
    if (exists) {
      onChangeSelected(selected.filter((s) => s.service_id !== serviceId));
      return;
    }
    onChangeSelected([
      ...selected,
      {
        service_id: serviceId,
        base_quantity: 1,
        selected_tiers: [],
        add_ons: [],
      },
    ]);
  };

  const updateService = (
    serviceId: string,
    updater: (item: SelectedServiceItem) => SelectedServiceItem
  ) => {
    onChangeSelected(
      selected.map((item) => (item.service_id === serviceId ? updater(item) : item))
    );
  };

  const setBaseQty = (serviceId: string, qty: number) => {
    const next = Math.max(0, Math.min(999, Math.floor(qty)));
    updateService(serviceId, (item) => ({ ...item, base_quantity: next }));
  };

  const setTierQty = (serviceId: string, tierId: string, qty: number) => {
    const next = Math.max(0, Math.min(999, Math.floor(qty)));
    updateService(serviceId, (item) => {
      const tiers = Array.isArray(item.selected_tiers) ? [...item.selected_tiers] : [];
      const idx = tiers.findIndex((t) => t.tier_id === tierId);
      if (next <= 0) {
        return { ...item, selected_tiers: tiers.filter((t) => t.tier_id !== tierId) };
      }
      if (idx >= 0) {
        tiers[idx] = { ...tiers[idx], quantity: next };
      } else {
        tiers.push({ tier_id: tierId, quantity: next });
      }
      return { ...item, selected_tiers: tiers };
    });
  };

  const setAddOnQty = (serviceId: string, lineItemIndex: number, qty: number) => {
    const next = Math.max(0, Math.min(999, Math.floor(qty)));
    updateService(serviceId, (item) => {
      const addOns = Array.isArray(item.add_ons) ? [...item.add_ons] : [];
      const idx = addOns.findIndex((a) => a.line_item_index === lineItemIndex);
      if (next <= 0) {
        return {
          ...item,
          add_ons: addOns.filter((a) => a.line_item_index !== lineItemIndex),
        };
      }
      if (idx >= 0) {
        addOns[idx] = { ...addOns[idx], quantity: next };
      } else {
        addOns.push({ line_item_index: lineItemIndex, quantity: next });
      }
      return { ...item, add_ons: addOns };
    });
  };

  const renderStepper = (
    value: number,
    onDecrement: () => void,
    onIncrement: () => void
  ) => (
    <div className="inline-flex items-center gap-2 rounded-lg border border-[color-mix(in_srgb,var(--stroke)_75%,transparent)] bg-[var(--surface)] px-2 py-1">
      <button
        type="button"
        onClick={onDecrement}
        className="h-7 w-7 cursor-pointer rounded-md border border-[var(--stroke)] text-sm font-semibold text-[var(--text)]"
      >
        -
      </button>
      <span className="min-w-6 text-center text-sm font-semibold text-[var(--text)]">{value}</span>
      <button
        type="button"
        onClick={onIncrement}
        className="h-7 w-7 cursor-pointer rounded-md border border-[var(--stroke)] text-sm font-semibold text-[var(--text)]"
      >
        +
      </button>
    </div>
  );

  const handleContinueClick = React.useCallback(() => {
    if (!canContinue) {
      if (isEstimate || isBooking) {
        setShake(true);
        if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
        shakeTimeoutRef.current = setTimeout(() => {
          setShake(false);
          shakeTimeoutRef.current = null;
        }, 500);
      }
      return;
    }
    onGoto(nextStageAfterServices);
  }, [canContinue, isEstimate, isBooking, onGoto, nextStageAfterServices]);

  useEffect(() => {
    if (!onTopActionsChange) return;
    onTopActionsChange("services", {
      back: {
        label: "Back",
        onClick: () => onGoto("intent"),
      },
      primary: {
        label: isEstimate ? "Next" : "Continue",
        onClick: handleContinueClick,
      },
    });
    return () => onTopActionsChange("services", null);
  }, [onTopActionsChange, onGoto, isEstimate, handleContinueClick]);

  return (
    <div className={guidedFlowStageShellClass}>
      <div className={guidedFlowStageScrollPanelClass}>
        {isEstimate || isBooking ? (
          <div className="w-full">
            <div className="mb-4 sm:mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                What do you need done?
              </h2>
              <p className={`${guidedFlowStepSubtitleClass} mt-2`}>
                Pick one or more - we'll work out the rest.
              </p>
            </div>

            {shouldShowSearch && (
              <div className="relative mb-3">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color-mix(in_srgb,var(--text)_48%,var(--bg))]"
                  aria-hidden
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search services"
                  className="w-full rounded-lg bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] py-3 pl-11 pr-4 text-sm font-[family-name:var(--font-family)] text-[var(--text)] placeholder:text-[color-mix(in_srgb,var(--text)_48%,var(--bg))] outline-none ring-0 focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_40%,transparent)]"
                />
              </div>
            )}

            <div
              className={[
                "space-y-3",
                shake ? "guided-flow-shake" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {hasNoSearchResults && (
                <div className="rounded-xl bg-[color-mix(in_srgb,var(--text)_2%,var(--surface))] px-4 py-3 text-sm font-[family-name:var(--font-family)] text-[color-mix(in_srgb,var(--text)_68%,var(--bg))]">
                  No services match your search.
                </div>
              )}
              {filteredServices.map((svc) => {
                const selectedItem = selectedById.get(svc.id);
                const isSelected = Boolean(selectedItem);
                const selectedTiers = new Map(
                  (selectedItem?.selected_tiers || []).map((t) => [t.tier_id, t.quantity])
                );
                const selectedAddOns = new Map(
                  (selectedItem?.add_ons || []).map((a) => [a.line_item_index, a.quantity])
                );
                const hasTiers =
                  svc.pricing_mode === "tiered" &&
                  Array.isArray(svc.price_tiers) &&
                  svc.price_tiers.length > 0;
                const hasExtras = Array.isArray(svc.line_items) && svc.line_items.length > 0;
                return (
                  <div
                    key={svc.id}
                    className={[
                      "overflow-hidden rounded-xl transition-all duration-200 ease-out",
                      isSelected
                        ? "border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_8%,var(--surface))]"
                        : "border border-[color-mix(in_srgb,var(--stroke)_74%,transparent)] bg-[color-mix(in_srgb,var(--text)_2%,var(--surface))]",
                    ].join(" ")}
                  >
                    <button
                      type="button"
                      onClick={() => toggleService(svc.id)}
                      className="w-full cursor-pointer px-4 py-3 text-left sm:px-5 sm:py-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className={`${guidedFlowStepTitleClass} text-base sm:text-lg`}>
                            {svc.name}
                          </div>
                          {svc.description && (
                            <div className={`${guidedFlowStepSubtitleClass} mt-1`}>
                              {svc.description}
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-start gap-2">
                          {isSelected && (
                            <CheckCircle2
                              className="h-4 w-4 text-[var(--accent)]"
                              aria-hidden
                            />
                          )}
                          {svc.show_price_to_customer !== false && svc.base_price != null && (
                            <div className="text-sm font-semibold tabular-nums text-[var(--text)]">
                              {formatGBP(svc.base_price)}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>

                    <div
                      className={[
                        "overflow-hidden transition-all duration-300 ease-out",
                        isSelected ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
                      ].join(" ")}
                    >
                      <div className="border-t border-[color-mix(in_srgb,var(--stroke)_68%,transparent)] bg-[var(--surface)] px-4 py-3 sm:px-5 sm:py-4">
                        {!hasTiers && (
                          <div className="mb-4">
                            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]">
                              Quantity
                            </div>
                            {renderStepper(
                              selectedItem?.base_quantity ?? 1,
                              () => setBaseQty(svc.id, (selectedItem?.base_quantity ?? 1) - 1),
                              () => setBaseQty(svc.id, (selectedItem?.base_quantity ?? 1) + 1)
                            )}
                          </div>
                        )}

                        {hasTiers && (
                          <div className="mb-4 space-y-2">
                            <div className="text-xs font-semibold uppercase tracking-wide text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]">
                              Packages
                            </div>
                            {svc.price_tiers!.map((tier) => {
                              const qty = selectedTiers.get(tier.id) ?? 0;
                              return (
                                <div
                                  key={tier.id}
                                  className="flex items-center justify-between gap-3 rounded-lg border border-[color-mix(in_srgb,var(--stroke)_72%,transparent)] bg-[color-mix(in_srgb,var(--text)_1.5%,var(--surface))] px-3 py-2"
                                >
                                  <div className="min-w-0">
                                    <div className="text-sm font-semibold text-[var(--text)]">
                                      {tier.label}
                                    </div>
                                    <div className="text-xs text-[var(--textMuted)]">
                                      {formatGBP(tier.price)}
                                    </div>
                                  </div>
                                  {renderStepper(
                                    qty,
                                    () => setTierQty(svc.id, tier.id, qty - 1),
                                    () => setTierQty(svc.id, tier.id, qty + 1)
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {hasExtras && (
                          <div className="space-y-2">
                            <div className="text-xs font-semibold uppercase tracking-wide text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]">
                              Extras
                            </div>
                            {svc.line_items.map((li, idx) => {
                              const qty = selectedAddOns.get(idx) ?? 0;
                              return (
                                <div
                                  key={`${svc.id}_addon_${idx}`}
                                  className="flex items-center justify-between gap-3 rounded-lg border border-[color-mix(in_srgb,var(--stroke)_72%,transparent)] bg-[color-mix(in_srgb,var(--text)_1.5%,var(--surface))] px-3 py-2"
                                >
                                  <div className="min-w-0">
                                    <div className="text-sm text-[var(--text)]">{li.description}</div>
                                    {svc.show_price_to_customer !== false && (
                                      <div className="text-xs text-[var(--textMuted)]">
                                        {formatGBP(li.unit_price)} each
                                      </div>
                                    )}
                                  </div>
                                  {renderStepper(
                                    qty,
                                    () => setAddOnQty(svc.id, idx, qty - 1),
                                    () => setAddOnQty(svc.id, idx, qty + 1)
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {showShakeHint && (
              <p
                className={[
                  "mt-2 text-xs font-[family-name:var(--font-family)] text-[color-mix(in_srgb,var(--accent)_85%,var(--text))] transition-opacity duration-200",
                  shake ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                Please select at least one service to continue.
              </p>
            )}
          </div>
        ) : (
          <div className="w-full">
            <ServicePicker services={services} selected={selected} onChange={onChangeSelected} />
          </div>
        )}
      </div>
      {isEstimate && (
        <div className="mt-2 w-full">
          <div className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_32%,var(--stroke))] bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-3 py-1 text-xs font-semibold text-[var(--text)]">
            Estimated total:{" "}
            <span className="ml-1 tabular-nums text-[var(--accent)]">
              {estimateVisibility === "hidden" ? "TBC" : formatGBP(estimateTotal)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

