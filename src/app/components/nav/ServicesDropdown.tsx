import React from "react";
import { ChevronDown } from "lucide-react";
import { NavLink } from "./NavLink";
import type { NavLinkItem } from "./types";
import { navScaledPx } from "./constants";

export interface ServicesDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface ServicesDropdownProps {
  triggerLink: NavLinkItem;
  items: ServicesDropdownItem[];
  pageMode: "single" | "multi";
  align?: "center" | "left";
  /** Optional override for trigger link styling (e.g. white text in accent bar) */
  triggerClassName?: string;
  /** Optional active state classes for trigger (e.g. underline when on services page) */
  triggerActiveClassName?: string;
  /** Inline color/style for trigger (Duda classic white nav text) */
  triggerStyle?: React.CSSProperties;
}

export function ServicesDropdown({
  triggerLink,
  items,
  pageMode,
  align = "center",
  triggerClassName,
  triggerActiveClassName,
  triggerStyle,
}: ServicesDropdownProps) {
  const defaultTriggerClass =
    "whitespace-nowrap leading-none text-[calc(0.875rem*var(--nav-scale))] text-[var(--text)] opacity-90 no-underline transition-colors hover:text-[var(--text)] [font-family:var(--font-family)] min-w-max shrink-0";
  const triggerClass = triggerClassName ?? defaultTriggerClass;

  if (!items || items.length === 0) {
    return (
      <NavLink
        key={triggerLink.to}
        to={triggerLink.to}
        pageMode={pageMode}
        className={`block p-0 ${triggerClass}`}
        activeClassName={triggerActiveClassName}
        style={triggerStyle}
      >
        {triggerLink.label}
      </NavLink>
    );
  }

  const alignmentClasses =
    align === "left" ? "left-0 -translate-x-0" : "left-1/2 -translate-x-1/2";

  const chevronSize = navScaledPx(14);
  const useSingleColumn = items.length >= 5 || items.some((i) => i.label.length > 22);

  return (
    <div className="relative inline-flex items-center group">
      <NavLink
        key={triggerLink.to}
        to={triggerLink.to}
        pageMode={pageMode}
        className={`inline-flex items-center gap-[calc(0.25rem*var(--nav-scale))] p-0 ${triggerClass}`}
        activeClassName={triggerActiveClassName}
        style={triggerStyle}
      >
        {triggerLink.label}
        <ChevronDown
          size={chevronSize}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-200 ease-out group-hover:rotate-180"
        />
      </NavLink>

      <div
        className={`pointer-events-none absolute top-full z-30 w-[min(520px,90vw)] pt-[calc(0.375rem*var(--nav-scale))] opacity-0 transition-opacity duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 ${alignmentClasses}`}
      >
        <div
          className={`rounded-xl border border-[var(--stroke)] bg-[var(--bg)]/98 shadow-2xl backdrop-blur-sm grid gap-[calc(0.75rem*var(--nav-scale))] p-[calc(1rem*var(--nav-scale))] ${
            useSingleColumn ? "grid-cols-1" : "md:grid-cols-2"
          }`}
        >
          {items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              pageMode={pageMode}
              className="block min-w-0 rounded-lg px-[calc(0.75rem*var(--nav-scale))] py-[calc(0.5rem*var(--nav-scale))] text-left no-underline transition-colors hover:bg-[var(--surface)]"
            >
              <div className="font-[family-name:var(--font-family)] text-[calc(0.875rem*var(--nav-scale))] font-semibold text-[var(--text)] leading-snug whitespace-normal break-words">
                {item.label}
              </div>
              {item.description &&
              item.description.trim().toLowerCase() !== item.label.trim().toLowerCase() ? (
                <div className="mt-[calc(0.25rem*var(--nav-scale))] font-[family-name:var(--font-family)] text-[calc(13px*var(--nav-scale))] text-[var(--text)] opacity-80 leading-snug whitespace-normal break-words">
                  {item.description}
                </div>
              ) : null}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

