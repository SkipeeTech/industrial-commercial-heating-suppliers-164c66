/**
 * Footer Contact Component - Contact information display
 */

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { getTelUrl } from "../utils/footer-utils";

interface FooterContactProps {
  phoneNumber?: string;
  email?: string;
  address?: string;
  whatsappNumber?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "vertical" | "horizontal" | "compact";
}

export function FooterContact({
  phoneNumber,
  email,
  address,
  typography,
  variant = "vertical",
}: FooterContactProps) {
  const items: React.ReactNode[] = [];
  const iconSize = variant === "compact" ? 14 : 18;

  if (phoneNumber) {
    items.push(
      <a
        key="phone"
        href={getTelUrl(phoneNumber)}
        className="flex items-center gap-2 no-underline text-[var(--text)] cursor-pointer hover:opacity-90"
      >
        <Phone size={iconSize} className="shrink-0 text-[var(--accent)]" />
        <div
          className={
            variant === "compact"
              ? "font-[family-name:var(--font-family)] text-base text-[var(--text)]"
              : "font-[family-name:var(--font-family)] font-semibold text-base text-[var(--text)]"
          }
        >
          {phoneNumber}
        </div>
      </a>
    );
  }

  if (email) {
    items.push(
      <div key="email" className="flex items-center gap-2">
        <Mail size={iconSize} className="shrink-0 text-[var(--accent)]" />
        <div
          className={
            variant === "compact"
              ? "font-[family-name:var(--font-family)] text-base text-[var(--text)]"
              : "font-[family-name:var(--font-family)] text-lg text-[var(--text)]"
          }
        >
          {email}
        </div>
      </div>
    );
  }

  if (address) {
    items.push(
      <div key="address" className="flex items-start gap-2">
        <MapPin size={iconSize} className="mt-1 shrink-0 text-[var(--accent)]" />
        <div className="font-[family-name:var(--font-family)] text-base text-[var(--text)] break-words">
          {address}
        </div>
      </div>
    );
  }

  if (items.length === 0) return null;

  if (variant === "horizontal") {
    return <div className="flex flex-wrap gap-6">{items}</div>;
  }

  if (variant === "compact") {
    return <div className="flex flex-col gap-2">{items}</div>;
  }

  return <div className="flex flex-col gap-4">{items}</div>;
}
