import React from "react";
import { ServiceRichText } from "./ServiceRichText";

interface ServiceDescriptionProps {
  description: string;
  maxLength?: number;
  typography: { size?: string; lineHeight?: number | string };
  spacing?: string;
  color?: string;
  lineHeight?: number | string;
  className?: string;
}

export function ServiceDescription({
  description,
  maxLength = 0,
  spacing,
  className = "",
}: ServiceDescriptionProps) {
  const baseClass = `font-[family-name:var(--font-family)] text-base text-[var(--textMuted)] leading-relaxed ${spacing ? "mb-4" : ""} ${className}`;

  return (
    <ServiceRichText
      value={description}
      maxLength={maxLength || undefined}
      paragraphClassName={baseClass}
      className={`${baseClass} [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1`}
      preserveLegacyCommaLists
      listClassName={`${baseClass} list-disc list-outside space-y-1 pl-5`}
    />
  );
}
