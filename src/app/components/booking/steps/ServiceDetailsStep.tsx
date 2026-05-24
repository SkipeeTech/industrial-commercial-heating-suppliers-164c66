import React, { useMemo } from "react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import type { PublicService, SelectedServiceItem } from "../types";

interface ServiceDetailsStepProps {
  data: {
    selected_services: SelectedServiceItem[];
    service_description: string;
  };
  onChange: (field: string, value: any) => void;
  errors: Record<string, string>;
  services: PublicService[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
  /** When true, show "Other" textarea for custom requests; default true. */
  showOtherService?: boolean;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2 }).format(value);
}

export function ServiceDetailsStep({
  data,
  onChange,
  errors,
  services,
  typography,
  spacing,
  primaryColor,
  showOtherService = true,
}: ServiceDetailsStepProps) {
  const selectedSet = useMemo(
    () => new Set(data.selected_services.map((s) => s.service_id)),
    [data.selected_services]
  );

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: `${spacing.sm} ${spacing.md}`,
    fontSize: typography.body.size,
    fontFamily: "var(--font-family)",
    borderRadius: "var(--radius-md)",
    background: "var(--surface)",
    color: "var(--text)",
    border: "1px solid var(--stroke)",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: typography.body.size,
    fontFamily: "var(--font-family)",
    fontWeight: 600,
    color: "var(--text)",
    marginBottom: spacing.xs || "6px",
    display: "block",
  };

  const requiredAsteriskColor = "#dc2626";
  const errorStyle: React.CSSProperties = {
    color: requiredAsteriskColor,
    fontSize: typography.body.size,
    fontFamily: "var(--font-family)",
    marginTop: spacing.xs || "6px",
  };

  const toggleService = (service: PublicService, checked: boolean) => {
    let next = [...data.selected_services];
    if (checked) {
      next = next.filter((s) => s.service_id !== service.id);
      next.push({
        service_id: service.id,
        base_quantity: 1,
        add_ons: (service.line_items || []).map((_, i) => ({ line_item_index: i, quantity: 0 })),
      });
    } else {
      next = next.filter((s) => s.service_id !== service.id);
    }
    onChange("selected_services", next);
  };

  const updateBaseQuantity = (serviceId: string, value: number) => {
    const qty = Math.max(0, Math.floor(Number(value)) || 0);
    const next = data.selected_services.map((s) =>
      s.service_id === serviceId ? { ...s, base_quantity: qty } : s
    );
    onChange("selected_services", next);
  };

  const updateAddOnQuantity = (serviceId: string, lineItemIndex: number, value: number) => {
    const qty = Math.max(0, Math.floor(Number(value)) || 0);
    const next = data.selected_services.map((s) => {
      if (s.service_id !== serviceId) return s;
      const add_ons = s.add_ons.map((a) =>
        a.line_item_index === lineItemIndex ? { ...a, quantity: qty } : a
      );
      return { ...s, add_ons };
    });
    onChange("selected_services", next);
  };

  const getSelection = (serviceId: string): SelectedServiceItem | undefined =>
    data.selected_services.find((s) => s.service_id === serviceId);

  const estimateTotal = useMemo(() => {
    let total = 0;
    for (const sel of data.selected_services) {
      const svc = services.find((s) => s.id === sel.service_id);
      if (!svc) continue;
      const base = (svc.base_price ?? 0) * (sel.base_quantity ?? 1);
      let addOns = 0;
      for (const a of sel.add_ons) {
        const line = svc.line_items?.[a.line_item_index];
        if (line && typeof line.unit_price === "number") {
          addOns += line.unit_price * (a.quantity || 0);
        }
      }
      total += base + addOns;
    }
    return Math.round(total * 100) / 100;
  }, [data.selected_services, services]);

  const anyShowPrice = services.some((s) => s.show_price_to_customer);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: spacing.lg }}>
      {services.length > 0 ? (
        <>
          <p style={{ ...labelStyle, fontWeight: 400, marginBottom: spacing.sm }}>
            Select one or more services and set quantities. Add-ons are optional.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: spacing.md }}>
            {services.map((service) => {
              const selected = getSelection(service.id);
              const isChecked = !!selected;
              const showPrice = service.show_price_to_customer && anyShowPrice;

              return (
                <div
                  key={service.id}
                  style={{
                    border: `1px solid var(--stroke)`,
                    borderRadius: "var(--radius-md)",
                    padding: spacing.md,
                    background: isChecked ? "color-mix(in srgb, var(--accent) 6%, var(--surface))" : "var(--surface)",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: spacing.sm,
                      cursor: "pointer",
                      marginBottom: isChecked ? spacing.md : 0,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => toggleService(service, e.target.checked)}
                      style={{ width: "18px", height: "18px", accentColor: primaryColor }}
                    />
                    <span style={{ fontWeight: 600, color: "var(--text)" }}>{service.name}</span>
                    {showPrice && service.base_price != null && (
                      <span style={{ color: "var(--textMuted)", fontSize: typography.body.size }}>
                        {formatPrice(service.base_price)} each
                      </span>
                    )}
                  </label>

                  {isChecked && selected && (
                    <div style={{ marginLeft: "26px", display: "flex", flexDirection: "column", gap: spacing.sm }}>
                      <div style={{ display: "flex", alignItems: "center", gap: spacing.sm }}>
                        <label style={{ ...labelStyle, marginBottom: 0 }}>Base quantity</label>
                        <input
                          type="number"
                          min={0}
                          value={selected.base_quantity ?? 1}
                          onChange={(e) => updateBaseQuantity(service.id, Number(e.target.value))}
                          style={{ ...inputStyle, width: "80px", padding: `${spacing.xs} ${spacing.sm}` }}
                        />
                      </div>
                      {service.line_items && service.line_items.length > 0 && (
                        <div style={{ marginTop: spacing.xs }}>
                          <span style={{ ...labelStyle, marginBottom: spacing.xs }}>Add-ons</span>
                          {service.line_items.map((line, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: spacing.sm,
                                marginBottom: spacing.xs,
                              }}
                            >
                              <span style={{ flex: 1, color: "var(--text)", fontSize: typography.body.size }}>
                                {line.description}
                                {showPrice && (
                                  <span style={{ color: "var(--textMuted)", marginLeft: spacing.xs }}>
                                    {formatPrice(line.unit_price)} each
                                  </span>
                                )}
                              </span>
                              <input
                                type="number"
                                min={0}
                                value={selected.add_ons.find((a) => a.line_item_index === idx)?.quantity ?? 0}
                                onChange={(e) =>
                                  updateAddOnQuantity(service.id, idx, Number(e.target.value))
                                }
                                style={{ ...inputStyle, width: "72px", padding: `${spacing.xs} ${spacing.sm}` }}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {anyShowPrice && data.selected_services.length > 0 && (
            <div
              style={{
                padding: spacing.md,
                background: "var(--surface)",
                border: "1px solid var(--stroke)",
                borderRadius: "var(--radius-md)",
                fontWeight: 600,
                color: "var(--text)",
                fontSize: typography.h4.size,
              }}
            >
              Estimate total: {formatPrice(estimateTotal)}
            </div>
          )}
        </>
      ) : null}

      {showOtherService && (
        <div>
          <label htmlFor="service_description" style={labelStyle}>
            Additional notes or custom request
          </label>
          <textarea
            id="service_description"
            value={data.service_description}
            onChange={(e) => onChange("service_description", e.target.value)}
            className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
            style={{
              ...inputStyle,
              minHeight: "80px",
              resize: "vertical",
              borderColor: errors.service_description ? requiredAsteriskColor : "var(--stroke)",
            }}
            placeholder="Anything else you'd like us to know..."
            rows={3}
          />
          {errors.service_description && <div style={errorStyle}>{errors.service_description}</div>}
        </div>
      )}

      {errors.service_step && <div style={errorStyle}>{errors.service_step}</div>}
    </div>
  );
}
