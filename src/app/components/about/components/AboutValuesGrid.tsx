import React from "react";
import type { ValueItem } from "../types";
import type { TypographyTokens, SpacingTokens } from "../../hero/types";

interface AboutValuesGridProps {
  values: ValueItem[];
  iconNames: {
    primary: any[];
    badge: any;
    trust: any;
    service: any;
  };
  typography: TypographyTokens;
  spacing: SpacingTokens;
  columns?: 2 | 3 | 4;
  variant?: "default" | "card" | "minimal";
}

export function AboutValuesGrid({
  values,
  iconNames,
  columns = 4,
  variant = "default",
}: AboutValuesGridProps) {
  if (values.length === 0) return null;

  const gridCols =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : columns === 3
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";

  if (variant === "minimal") {
    return (
      <div className={`grid gap-4 md:gap-6 ${gridCols}`}>
        {values.map((value, i) => {
          const IconComponent = iconNames.primary[i % iconNames.primary.length];
          return (
            <div key={i} className="text-center">
              {value.number && (
                <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] mb-1">
                  {value.number}
                </div>
              )}
              <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-1">
                {value.title}
              </h3>
              <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)]">
                {value.desc}
              </p>
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className={`grid gap-6 md:gap-8 ${gridCols}`}>
        {values.map((value, i) => {
          const IconComponent = iconNames.primary[i % iconNames.primary.length];
          return (
            <div
              key={i}
              className="group rounded-lg border border-[var(--stroke)] bg-[var(--surfaceAlt)] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-110">
                {React.createElement(IconComponent, {
                  size: 28,
                  className: "text-[var(--surface)]",
                })}
              </div>
              <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-2">
                {value.title}
              </h3>
              <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)]">
                {value.desc}
              </p>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`grid gap-6 md:gap-8 ${gridCols}`}>
      {values.map((value, i) => {
        const IconComponent = iconNames.primary[i % iconNames.primary.length];
        return (
          <div key={i}>
            {value.number && (
              <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] mb-1">
                {value.number}
              </div>
            )}
            <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-2">
              {value.title}
            </h3>
            <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)] leading-relaxed">
              {value.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
}
