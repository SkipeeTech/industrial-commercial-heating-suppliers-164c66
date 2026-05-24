/**
 * Footer Links Component - Navigation links column
 */

import React from "react";
import type { FooterLink } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";
import { NavLink } from "../../nav/NavLink";

interface FooterLinksProps {
  title: string;
  links: FooterLink[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  pageMode: "single" | "multi";
  variant?: "vertical" | "horizontal";
}

const linkClass =
  "typo-role-footer-link font-[family-name:var(--font-family)] text-[var(--textMuted)] no-underline break-words cursor-pointer transition-colors opacity-70 hover:opacity-100 hover:text-[var(--text)]";

export function FooterLinks({
  title,
  links,
  typography,
  pageMode,
  variant = "vertical",
}: FooterLinksProps) {
  const renderLink = (link: FooterLink, i: number) => {
    if (link.href?.startsWith("#") && pageMode === "single") {
      return (
        <NavLink key={i} to={link.href.slice(1)} pageMode="single" className={linkClass}>
          {link.label}
        </NavLink>
      );
    }
    return (
      <a key={i} href={link.href || "#"} className={linkClass}>
        {link.label}
      </a>
    );
  };

  if (variant === "horizontal") {
    return (
      <div className="flex min-w-0 flex-wrap gap-6">
        {links.map((link, i) => renderLink(link, i))}
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="mb-4 font-[family-name:var(--font-family)] text-sm font-semibold uppercase tracking-wide text-[var(--text)]">
        {title}
      </div>
      <div className="flex flex-col gap-2">
        {links.map((link, i) => renderLink(link, i))}
      </div>
    </div>
  );
}
