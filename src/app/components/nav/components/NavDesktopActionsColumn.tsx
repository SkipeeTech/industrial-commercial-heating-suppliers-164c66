/**
 * Shared desktop actions row — FIXED
 *
 * Fixes:
 *  - CTAs were stacking vertically because the outer wrapper used flex-col and the
 *    inner row's items had !w-full forcing full width. The outer wrapper is intentionally
 *    flex-col (theme toggle sits above the CTA+phone row), but the inner row must be
 *    flex-row with auto-width buttons. Callers must NOT pass !w-full in ctaButtonClassName.
 *  - Phone link no longer has a white/surface background pill or ring — just clean text.
 */

import React from "react";
import { Phone } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import type { NavVariantProps } from "../types";

export interface NavDesktopActionsColumnProps {
  siteData: { showThemeSwitch?: boolean };
  Button: NavVariantProps["Button"];
  onCtaClick: () => void;
  ctaLabel: string;
  phoneNumber?: string;
  phoneNumbers?: string[];
  navScaledPx: (n: number) => number;
  ctaButtonClassName: string;
  ctaButtonStyle?: React.CSSProperties;
  phoneLinkClassName: string;
  /**
   * Controls whether the CTA button + phone link are laid out side-by-side ("row")
   * or stacked vertically ("col", default).
   * VAR 0: "row" — CTA and phone sit next to each other.
   * VAR 1: "col" (default) — CTA on top, phone below, column nudged right.
   */
  innerLayout?: "row" | "col";
}

export function NavDesktopActionsColumn({
  siteData,
  Button,
  onCtaClick,
  ctaLabel,
  phoneNumber,
  phoneNumbers = [],
  navScaledPx,
  ctaButtonClassName,
  ctaButtonStyle,
  phoneLinkClassName,
  innerLayout = "col",
}: NavDesktopActionsColumnProps) {
  const isRow = innerLayout === "row";
  return (
    <div className="hidden min-w-max shrink-0 flex-col items-end justify-center gap-1.5 md:flex">
      {siteData.showThemeSwitch ? (
        <div className="flex w-full justify-end">
          <ThemeToggle />
        </div>
      ) : null}

      {/* Inner wrapper: row (side-by-side) or col (stacked) depending on variant */}
      <div
        className={`flex self-end gap-2 ${
          isRow ? "flex-row items-center" : "flex-col items-end"
        }`}
      >
        <Button
          variant="primary"
          size="sm"
          onClick={onCtaClick}
          className={ctaButtonClassName}
          style={{ borderRadius: "0.375rem", ...ctaButtonStyle }}
        >
          {ctaLabel}
        </Button>

        {(phoneNumbers.length > 0 ? phoneNumbers : phoneNumber ? [phoneNumber] : []).map(
          (num) => (
            <a
              key={num}
              href={`tel:${num.replace(/\s/g, "")}`}
              className={`min-w-max shrink-0 ${phoneLinkClassName}`}
              aria-label={`Call ${num}`}
              title={num}
            >
              <Phone
                strokeWidth={2}
                className="size-[calc(15px*var(--nav-scale)/1.3)] shrink-0 opacity-90"
              />
              <span className="min-w-0 text-center tabular-nums whitespace-nowrap">
                {num}
              </span>
            </a>
          )
        )}
      </div>
    </div>
  );
}