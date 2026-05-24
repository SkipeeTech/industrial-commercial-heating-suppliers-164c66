/**
 * Footer Social Component - Social media links
 */

import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Music2,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface FooterSocialProps {
  /** Omitted or empty: no icons (callers often gate with hasAnySocialLink). */
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
  };
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: "horizontal" | "vertical" | "icons-only";
}

export function FooterSocial({
  socialLinks = {},
  variant = "horizontal",
}: FooterSocialProps) {
  const socialItems: { platform: string; url?: string; icon: LucideIcon }[] = [];

  const u = (v?: string) => (typeof v === "string" && v.trim() ? v.trim() : "");

  if (u(socialLinks.facebook)) socialItems.push({ platform: "Facebook", url: u(socialLinks.facebook), icon: Facebook });
  if (u(socialLinks.instagram)) socialItems.push({ platform: "Instagram", url: u(socialLinks.instagram), icon: Instagram });
  if (u(socialLinks.twitter)) socialItems.push({ platform: "Twitter", url: u(socialLinks.twitter), icon: Twitter });
  if (u(socialLinks.linkedin)) socialItems.push({ platform: "LinkedIn", url: u(socialLinks.linkedin), icon: Linkedin });
  if (u(socialLinks.youtube)) socialItems.push({ platform: "YouTube", url: u(socialLinks.youtube), icon: Youtube });
  if (u(socialLinks.tiktok))
    socialItems.push({
      platform: "TikTok",
      url: u(socialLinks.tiktok),
      icon: Music2,
    });

  if (socialItems.length === 0) {
    return null;
  }

  const iconWrapperClass =
    "flex items-center justify-center no-underline cursor-pointer w-8 h-8 border border-[var(--stroke)] rounded-[var(--radius-sm)] transition-all duration-200 hover:scale-110 hover:border-[var(--accent)] hover:bg-[var(--accent)] [&_svg]:text-[var(--textMuted)] hover:[&_svg]:text-[var(--surface)]";
  const iconWrapperClassLarge =
    variant === "icons-only"
      ? "w-10 h-10"
      : "";

  const linkEl = (item: (typeof socialItems)[0], i: number) => {
    const Icon = item.icon;
    return (
      <a
        key={i}
        href={item.url || "#"}
        target={item.url ? "_blank" : undefined}
        rel={item.url ? "noopener noreferrer" : undefined}
        className={`${iconWrapperClass} ${iconWrapperClassLarge}`}
      >
        <Icon size={variant === "icons-only" ? 18 : 14} />
      </a>
    );
  };

  if (variant === "vertical") {
    return (
      <div className="flex flex-col gap-2">
        {socialItems.map((item, i) => linkEl(item, i))}
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      {socialItems.map((item, i) => linkEl(item, i))}
    </div>
  );
}
