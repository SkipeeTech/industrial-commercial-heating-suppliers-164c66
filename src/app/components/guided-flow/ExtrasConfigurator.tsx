import React, { useMemo } from "react";
import type { PublicService, SelectedServiceItem } from "../booking/types";
import {
  guidedFlowShadowSmClass,
  guidedFlowStepSubtitleClass,
  guidedFlowStepTitleClass,
} from "./layoutTokens";

function clampInt(n: number, min: number, max: number) {
  const x = Number.isFinite(n) ? Math.floor(n) : min;
  return Math.max(min, Math.min(max, x));
}

function updateAddOn(
  item: SelectedServiceItem,
  lineItemIndex: number,
  quantity: number
): SelectedServiceItem {
  const q = clampInt(quantity, 0, 999);
  const existing = item.add_ons || [];
  const idx = existing.findIndex((a) => a.line_item_index === lineItemIndex);

  if (q <= 0) {
    // remove
    return {
      ...item,
      add_ons: existing.filter((a) => a.line_item_index !== lineItemIndex),
    };
  }

  if (idx >= 0) {
    const next = [...existing];
    next[idx] = { ...next[idx], quantity: q };
    return { ...item, add_ons: next };
  }

  return { ...item, add_ons: [...existing, { line_item_index: lineItemIndex, quantity: q }] };
}

export function ExtrasConfigurator({
  services,
  selected,
  onChange,
}: {
  services: PublicService[];
  selected: SelectedServiceItem[];
  onChange: (next: SelectedServiceItem[]) => void;
}) {
  const selectedServices = useMemo(() => {
    return (selected || [])
      .map((sel) => ({
        sel,
        svc: services.find((s) => s.id === sel.service_id),
      }))
      .filter((x) => !!x.svc);
  }, [selected, services]);

  const setBaseQty = (serviceId: string, qty: number) => {
    const q = clampInt(qty, 0, 999);
    onChange(
      (selected || []).map((s) =>
        s.service_id === serviceId ? { ...s, base_quantity: q } : s
      )
    );
  };

  const setAddOnQty = (serviceId: string, lineItemIndex: number, qty: number) => {
    onChange(
      (selected || []).map((s) => {
        if (s.service_id !== serviceId) return s;
        return updateAddOn(s, lineItemIndex, qty);
      })
    );
  };

  return (
    <div className="w-full">
      <div className="mb-3 sm:mb-4">
        <div className={guidedFlowStepTitleClass}>Quantities & extras</div>
        <div className={`${guidedFlowStepSubtitleClass} mt-1 max-w-2xl`}>
          Adjust quantities. Extras are optional.
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {selectedServices.map(({ sel, svc }) => {
          const lineItems = Array.isArray(svc!.line_items) ? svc!.line_items : [];
          const addOnMap = new Map((sel.add_ons || []).map((a) => [a.line_item_index, a.quantity]));
          const extrasSelectedCount = (sel.add_ons || []).length;

          return (
            <div
              key={svc!.id}
              className={`rounded-xl border border-[color-mix(in_srgb,var(--stroke)_76%,transparent)] bg-[var(--surface)] ${guidedFlowShadowSmClass}`}
            >
              <div className="w-full px-3 py-3 text-left sm:px-4 sm:py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)] leading-snug break-words whitespace-normal sm:text-base">
                      {svc!.name}
                    </div>
                    {svc!.description && (
                      <div className="mt-0.5 text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)] leading-snug break-words whitespace-normal sm:text-sm">
                        {svc!.description}
                      </div>
                    )}

                    <div className="mt-2 flex flex-wrap gap-2 text-sm font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                      <span>
                        Qty: <span className="font-semibold text-[var(--text)]">{sel.base_quantity ?? 0}</span>
                      </span>
                      <span>
                        Extras:{" "}
                        <span className="font-semibold text-[var(--text)]">{extrasSelectedCount}</span>
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-2">
                    {svc!.show_price_to_customer !== false && (
                      <div className="text-sm font-[family-name:var(--font-family)] text-[var(--textMuted)] whitespace-nowrap">
                        Base: £{Number(svc!.base_price ?? 0).toFixed(2)}
                      </div>
                    )}
                    <div
                      className="rounded-full border border-[color-mix(in srgb,var(--accent)30%,var(--stroke))] bg-[color-mix(in srgb,var(--accent)8%,var(--surface))] px-3 py-1 text-xs font-semibold text-[var(--accent)]"
                    >
                      Configure
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                <div className="mt-3 grid grid-cols-1 gap-3">
                  <div>
                    <div className="text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)]">
                      Service quantity
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="h-10 w-10 cursor-pointer rounded-lg border-2 bg-[var(--surfaceAlt)] text-[var(--text)]"
                        style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                        onClick={() => setBaseQty(svc!.id, (sel.base_quantity ?? 0) - 1)}
                      >
                        -
                      </button>
                      <input
                        className="h-10 w-20 rounded-lg border-2 bg-[var(--surface)] px-3 text-[var(--text)] font-[family-name:var(--font-family)]"
                        style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                        type="number"
                        min={0}
                        max={999}
                        value={sel.base_quantity ?? 0}
                        onChange={(e) => setBaseQty(svc!.id, Number(e.target.value))}
                      />
                      <button
                        type="button"
                        className="h-10 w-10 cursor-pointer rounded-lg border-2 bg-[var(--surfaceAlt)] text-[var(--text)]"
                        style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                        onClick={() => setBaseQty(svc!.id, (sel.base_quantity ?? 0) + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold font-[family-name:var(--font-family)] text-[var(--text)]">
                      Extras
                    </div>
                    <div className="mt-2 flex flex-col gap-2">
                      {lineItems.length === 0 && (
                        <div className="text-sm font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                          There are no extras available for{" "}
                          {svc!.name?.trim() ? svc!.name : "this service"}.
                        </div>
                      )}
                      {lineItems.map((li: any, idx: number) => {
                        const qty = addOnMap.get(idx) ?? 0;
                        const show = svc!.show_price_to_customer !== false;
                        const isActive = qty > 0;
                        return (
                          <div
                            key={`${svc!.id}_extra_${idx}`}
                            className="flex items-center justify-between gap-3 rounded-lg border-2 bg-[var(--surfaceAlt)] px-3 py-2"
                            style={{
                              borderColor: isActive
                                ? "color-mix(in srgb, var(--accent) 55%, var(--stroke))"
                                : "color-mix(in srgb, var(--accent) 12%, var(--strokeSoft))",
                              background: isActive
                                ? "color-mix(in srgb, var(--accent) 6%, var(--surfaceAlt))"
                                : "var(--surfaceAlt)",
                            }}
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-[family-name:var(--font-family)] text-[var(--text)] font-semibold leading-snug break-words whitespace-normal">
                                {String(li?.description ?? "Extra")}
                              </div>
                              {show && typeof li?.unit_price === "number" && (
                                <div className="text-xs font-[family-name:var(--font-family)] text-[var(--textMuted)]">
                                  £{Number(li.unit_price).toFixed(2)} each
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                className="h-9 w-9 cursor-pointer rounded-lg border-2 bg-[var(--surface)] text-[var(--text)]"
                                style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                                onClick={() => setAddOnQty(svc!.id, idx, qty - 1)}
                              >
                                -
                              </button>
                              <input
                                className="h-9 w-16 rounded-lg border-2 bg-[var(--surface)] px-2 text-[var(--text)] font-[family-name:var(--font-family)]"
                                style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                                type="number"
                                min={0}
                                max={999}
                                value={qty}
                                onChange={(e) => setAddOnQty(svc!.id, idx, Number(e.target.value))}
                              />
                              <button
                                type="button"
                                className="h-9 w-9 cursor-pointer rounded-lg border-2 bg-[var(--surface)] text-[var(--text)]"
                                style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, var(--stroke))" }}
                                onClick={() => setAddOnQty(svc!.id, idx, qty + 1)}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

