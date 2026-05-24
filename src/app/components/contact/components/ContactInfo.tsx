import React from "react";
import { Phone, Mail, MessageCircle } from "lucide-react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { formatPhoneNumber } from "../utils/contact-utils";

interface ContactInfoProps {
  phoneNumber?: string;
  email?: string;
  whatsappNumber?: string;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "horizontal" | "vertical" | "icons-only";
  iconSize?: number;
}

export function ContactInfo({
  phoneNumber,
  email,
  whatsappNumber,
  variant = "horizontal",
  iconSize = 20,
}: ContactInfoProps) {
  const items: { icon: typeof Phone; label: string; href: string }[] = [];

  if (phoneNumber) {
    items.push({
      icon: Phone,
      label: formatPhoneNumber(phoneNumber),
      href: `tel:${phoneNumber}`,
    });
  }
  if (email) {
    items.push({
      icon: Mail,
      label: email,
      href: `mailto:${email}`,
    });
  }
  if (whatsappNumber) {
    items.push({
      icon: MessageCircle,
      label: formatPhoneNumber(whatsappNumber),
      href: `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`,
    });
  }

  if (items.length === 0) return null;

  if (variant === "vertical") {
    return (
      <div className="flex flex-col gap-4">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href}
            className="flex items-center gap-3 no-underline text-[var(--text)]"
          >
            <item.icon size={iconSize} className="shrink-0 text-[var(--accent)]" />
            <span className="font-[family-name:var(--font-family)] text-base">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    );
  }

  if (variant === "icons-only") {
    return (
      <div className="flex gap-4">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--surface)] no-underline"
          >
            <item.icon size={iconSize} className="text-[var(--surface)]" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6">
      {items.map((item, i) => (
        <a
          key={i}
          href={item.href}
          className="flex items-center gap-3 no-underline text-[var(--text)]"
        >
          <item.icon size={iconSize} className="shrink-0 text-[var(--accent)]" />
          <span className="font-[family-name:var(--font-family)] text-base">
            {item.label}
          </span>
        </a>
      ))}
    </div>
  );
}
