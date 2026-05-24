/**
 * Sticky contact rail — Duda-style Call / Email / Find us on the right edge.
 */

import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

/** Somerscales / Duda sticky-widgets — phone/map green, email orange when collapsed. */
const DUDA_RAIL_GREEN = "#016d2a";
const DUDA_RAIL_EMAIL = "#e87502";

export type StickyContactRailItem = {
  type: "tel" | "email" | "map";
  label: string;
  href: string;
  backgroundColor?: string;
};

export type StickyContactRailConfig = {
  enabled?: boolean;
  items?: StickyContactRailItem[];
};

function RailIcon({ type }: { type: StickyContactRailItem["type"] }) {
  const size = 22;
  if (type === "email") return <Mail size={size} strokeWidth={2} aria-hidden />;
  if (type === "map") return <MapPin size={size} strokeWidth={2} aria-hidden />;
  return <Phone size={size} strokeWidth={2} aria-hidden />;
}

export function StickyContactRail({ config }: { config: StickyContactRailConfig }) {
  const items = (config.items ?? []).filter((i) => i.href?.trim());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const t = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(t);
  }, []);

  if (!config.enabled || items.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed right-0 top-1/2 z-[60] flex -translate-y-1/2 flex-col items-end"
      aria-label="Quick contact"
    >
      {items.map((item, index) => {
        const isEmail = item.type === "email";
        const bg = isEmail ? DUDA_RAIL_EMAIL : DUDA_RAIL_GREEN;

        return (
          <a
            key={`${item.type}-${item.href}`}
            href={item.href}
            target={item.type === "map" ? "_blank" : undefined}
            rel={item.type === "map" ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            className={[
              "sticky-contact-rail__btn group pointer-events-auto flex h-[52px] w-[52px] min-h-[52px] items-center justify-center overflow-hidden no-underline text-white transition-[width,padding] duration-300 ease-out",
              "[@media(hover:hover)]:hover:w-[132px] [@media(hover:hover)]:hover:justify-start [@media(hover:hover)]:hover:gap-2 [@media(hover:hover)]:hover:px-3",
              visible ? "sticky-contact-rail__btn--visible" : "",
            ].join(" ")}
            style={{
              backgroundColor: bg,
              transitionDelay: visible ? `${index * 90}ms` : "0ms",
            }}
          >
            <span className="flex shrink-0 items-center justify-center">
              <RailIcon type={item.type} />
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-semibold opacity-0 transition-all duration-300 [@media(hover:hover)]:group-hover:max-w-[96px] [@media(hover:hover)]:group-hover:pl-2 [@media(hover:hover)]:group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
