import React, { useMemo, useState } from "react";
import { CheckCircle2, Delete, Search, Wrench } from "lucide-react";
import type { PublicService, SelectedServiceItem } from "../booking/types";
import { Button } from "../Button";
import {
  guidedFlowShadowMdClass,
  guidedFlowShadowSmClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "./layoutTokens";

function formatDisplayGBP(amount: number | null | undefined): string {
  const n = Number(amount);
  if (!Number.isFinite(n)) return "";
  return Number.isInteger(n) ? `£${n}` : `£${n.toFixed(2)}`;
}

function getOrCreateSelectedItem(
  selected: SelectedServiceItem[],
  serviceId: string
): SelectedServiceItem {
  const existing = selected.find((s) => s.service_id === serviceId);
  return (
    existing ?? {
      service_id: serviceId,
      base_quantity: 1,
      selected_tiers: [],
      add_ons: [],
    }
  );
}

export function ServiceMultiSelectDropdown({
  services,
  selected,
  onChange,
}: {
  services: PublicService[];
  selected: SelectedServiceItem[];
  onChange: (next: SelectedServiceItem[]) => void;
}) {
  const [query, setQuery] = useState("");

  const selectedIds = useMemo(
    () => new Set((selected || []).map((s) => s.service_id)),
    [selected]
  );

  const selectedServices = useMemo(() => {
    const byId = new Map<string, PublicService>();
    for (const s of services || []) byId.set(s.id, s);
    return (selected || [])
      .map((sel) => byId.get(sel.service_id))
      .filter((s): s is PublicService => !!s);
  }, [selected, services]);

  const toggleService = (serviceId: string) => {
    const isSelected = selectedIds.has(serviceId);
    if (isSelected) {
      onChange((selected || []).filter((s) => s.service_id !== serviceId));
      return;
    }
    const item = getOrCreateSelectedItem(selected || [], serviceId);
    onChange([...(selected || []), item]);
  };

  const updateSelectedForService = (
    serviceId: string,
    updater: (item: SelectedServiceItem) => SelectedServiceItem
  ) => {
    const next = (selected || []).map((s) => {
      if (s.service_id !== serviceId) return s;
      return updater(s);
    });
    onChange(next);
  };

  const toggleTier = (serviceId: string, tierId: string) => {
    updateSelectedForService(serviceId, (item) => {
      const tiers = Array.isArray(item.selected_tiers) ? item.selected_tiers : [];
      const exists = tiers.some((t) => t.tier_id === tierId);
      if (exists) {
        return { ...item, selected_tiers: tiers.filter((t) => t.tier_id !== tierId) };
      }
      return { ...item, selected_tiers: [...tiers, { tier_id: tierId, quantity: 1 }] };
    });
  };

  const updateTierQuantity = (serviceId: string, tierId: string, quantity: number) => {
    updateSelectedForService(serviceId, (item) => {
      const tiers = Array.isArray(item.selected_tiers) ? item.selected_tiers : [];
      return {
        ...item,
        selected_tiers: tiers.map((t) =>
          t.tier_id === tierId ? { ...t, quantity: Math.max(0, quantity) } : t
        ),
      };
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services || [];
    return (services || []).filter((svc) => {
      const name = svc.name?.toLowerCase() ?? "";
      const desc = svc.description?.toLowerCase() ?? "";
      return name.includes(q) || desc.includes(q);
    });
  }, [services, query]);

  const initialLimit = 8;
  const queryTrimmed = query.trim();
  const visible = useMemo(() => {
    if (queryTrimmed.length > 0) return filtered;
    return filtered.slice(0, initialLimit);
  }, [filtered, queryTrimmed]);

  const clearAll = () => {
    onChange([]);
    setQuery("");
  };

  const chips = selectedServices.slice(0, 3);
  const extraCount = Math.max(0, selectedServices.length - 3);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[color-mix(in_srgb,var(--text)_48%,var(--bg))]"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              (services?.length ?? 0) > initialLimit
                ? "Search services… (showing first 8; type to see more)"
                : "Search services…"
            }
            className={`w-full rounded-lg border-0 bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] py-3.5 pl-12 pr-4 text-sm font-[family-name:var(--font-family)] text-[var(--text)] outline-none ring-0 placeholder:text-[color-mix(in_srgb,var(--text)_48%,var(--bg))] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_40%,transparent)] ${guidedFlowShadowMdClass}`}
          />
        </div>
        <Button
          variant="ghost"
          type="button"
          onClick={clearAll}
          disabled={!selected || selected.length === 0}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 !border-0 px-4 py-3.5 text-sm font-bold font-[family-name:var(--font-family)] !text-[color-mix(in_srgb,var(--text)_55%,var(--bg))] shadow-none hover:!text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Delete className="h-5 w-5 shrink-0" aria-hidden />
          Clear all
        </Button>
      </div>

      {selectedServices.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {chips.map((svc) => (
            <span
              key={svc.id}
              className={`rounded-full border border-[color-mix(in_srgb,var(--accent)_22%,var(--stroke))] bg-[color-mix(in_srgb,var(--accent)_8%,var(--surface))] px-3.5 py-1.5 text-sm font-medium font-[family-name:var(--font-family)] text-[var(--text)] ${guidedFlowShadowSmClass}`}
            >
              {svc.name}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-full border border-[color-mix(in_srgb,var(--stroke)_78%,transparent)] bg-[var(--surfaceAlt)] px-3.5 py-1.5 text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)]">
              +{extraCount} more
            </span>
          )}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[color-mix(in_srgb,var(--stroke)_80%,transparent)] bg-[color-mix(in_srgb,var(--text)_2%,var(--surface))] py-6 text-center text-xs font-[family-name:var(--font-family)] text-[color-mix(in_srgb,var(--text)_65%,var(--bg))] sm:text-sm">
          No services match your search.
        </div>
      ) : (
        <div className="max-h-[min(19rem,50vh)] overflow-y-auto pr-1 [-webkit-overflow-scrolling:touch] sm:max-h-[min(22rem,52vh)]">
          <div className="flex flex-col gap-3 pb-0.5">
            {visible.map((svc) => {
              const isSelected = selectedIds.has(svc.id);
              const showBasePrice =
                svc.show_price_to_customer !== false && svc.base_price != null;
              const selectedItem = (selected || []).find((s) => s.service_id === svc.id);
              const selectedTierIds = new Set(
                (selectedItem?.selected_tiers || []).map((t) => t.tier_id)
              );
              const hasTiers =
                svc.pricing_mode === "tiered" &&
                Array.isArray(svc.price_tiers) &&
                svc.price_tiers.length > 0;

              const pricingMeta =
                svc.pricing_mode && (svc.pricing_mode === "tiered" || svc.pricing_mode === "single")
                  ? svc.pricing_mode
                  : null;

              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => toggleService(svc.id)}
                  className={[
                    "group w-full cursor-pointer rounded-lg text-left font-[family-name:var(--font-family)] transition-[box-shadow,border-color] duration-200",
                    isSelected
                      ? "bg-[color-mix(in_srgb,var(--accent)_42%,var(--surface))] p-1 hover:shadow-[0_12px_32px_color-mix(in_srgb,var(--text)_12%,transparent),0_0_0_1px_color-mix(in_srgb,var(--accent)_22%,transparent)]"
                      : "border border-transparent p-0 hover:border-[color-mix(in_srgb,var(--stroke)_28%,transparent)] hover:shadow-[0_6px_20px_color-mix(in_srgb,var(--text)_8%,transparent)]",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "rounded-lg",
                      isSelected
                        ? "bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] p-4 sm:p-6"
                        : "bg-[color-mix(in_srgb,var(--text)_3.5%,var(--surface))] p-4 sm:p-6",
                    ].join(" ")}
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <div
                        className={[
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg sm:h-14 sm:w-14",
                          isSelected
                            ? "bg-[color-mix(in_srgb,var(--accent)_55%,var(--accent))] text-[var(--surface)]"
                            : "bg-[color-mix(in_srgb,var(--text)_6%,var(--surface))] text-[color-mix(in_srgb,var(--text)_45%,var(--bg))]",
                        ].join(" ")}
                        aria-hidden
                      >
                        {isSelected ? (
                          <CheckCircle2 className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2} />
                        ) : (
                          <Wrench className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className={`${guidedFlowStepTitleClass} leading-snug`}>{svc.name}</h3>
                            {svc.description && (
                              <p className={`${guidedFlowStepSubtitleClass} mt-1 max-w-xl leading-relaxed`}>
                                {svc.description}
                              </p>
                            )}
                            {hasTiers && (
                              <p className="mt-2 text-[0.65rem] leading-snug text-[color-mix(in_srgb,var(--text)_58%,var(--bg))] sm:text-xs">
                                This service has package tiers. Select one or more packages below.
                              </p>
                            )}
                          </div>
                          {showBasePrice && !hasTiers && (
                            <div className="shrink-0 text-right">
                              <span
                                className={[
                                  "block font-[family-name:var(--font-family)] text-xl font-black tabular-nums tracking-tight sm:text-[1.35rem]",
                                  isSelected ? "text-[var(--accent)]" : "text-[var(--text)]",
                                ].join(" ")}
                              >
                                {formatDisplayGBP(svc.base_price)}
                              </span>
                              {pricingMeta && (
                                <span className="mt-0.5 block text-[0.625rem] font-bold font-[family-name:var(--font-family)] uppercase tracking-widest text-[color-mix(in_srgb,var(--text)_45%,var(--bg))]">
                                  {pricingMeta}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {isSelected && hasTiers && (
                      <div
                        className="mt-4 border-t border-[color-mix(in_srgb,var(--stroke)_70%,transparent)] pt-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex flex-col gap-1.5">
                          {svc.price_tiers!.map((tier) => {
                            const isTierSelected = selectedTierIds.has(tier.id);
                            const selectedTier = (selectedItem?.selected_tiers || []).find(
                              (t) => t.tier_id === tier.id
                            );
                            return (
                              <div
                                key={tier.id}
                                className="rounded-lg border border-[color-mix(in_srgb,var(--stroke)_85%,transparent)] bg-[color-mix(in_srgb,var(--text)_2.5%,var(--surface))] p-2 sm:p-2.5"
                              >
                                <label className="flex cursor-pointer items-center justify-between gap-3">
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={isTierSelected}
                                      onChange={() => toggleTier(svc.id, tier.id)}
                                    />
                                    <span className="text-sm text-[var(--text)]">
                                      {tier.label} - £{Number(tier.price).toFixed(2)}
                                    </span>
                                  </div>
                                  {isTierSelected && (
                                    <input
                                      type="number"
                                      min={0}
                                      value={selectedTier?.quantity ?? 1}
                                      onChange={(e) =>
                                        updateTierQuantity(
                                          svc.id,
                                          tier.id,
                                          Number(e.target.value) || 0
                                        )
                                      }
                                      className="w-24 rounded-lg border border-[color-mix(in_srgb,var(--stroke)_80%,transparent)] bg-[var(--surface)] px-2 py-1.5 text-sm text-[var(--text)]"
                                    />
                                  )}
                                </label>
                                {tier.description && (
                                  <div className="mt-1 text-xs text-[color-mix(in_srgb,var(--text)_65%,var(--bg))]">
                                    {tier.description}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

