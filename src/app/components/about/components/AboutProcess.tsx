import React from 'react';
import type { ProcessStep } from '../types';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';

interface AboutProcessProps {
  steps: ProcessStep[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: 'horizontal' | 'vertical' | 'grid';
  iconNames?: {
    primary: any[];
  };
}

export function AboutProcess({
  steps,
  variant = "horizontal",
  iconNames,
}: AboutProcessProps) {
  if (steps.length === 0) return null;

  if (variant === "vertical") {
    return (
      <div className="flex flex-col gap-6">
        {steps.map((step, i) => (
          <div key={i} className="flex gap-4 items-start">
            {step.number && (
              <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] min-w-[60px]">
                {step.number}
              </div>
            )}
            <div>
              <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-1">
                {step.title}
              </h3>
              <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)]">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "grid") {
    const cols = Math.min(steps.length, 4);
    const gridCols =
      cols === 1 ? "grid-cols-1" : cols === 2 ? "md:grid-cols-2" : cols === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
    return (
      <div className={`grid gap-6 ${gridCols}`}>
        {steps.map((step, i) => {
          const IconComponent = iconNames?.primary[i % (iconNames?.primary.length || 1)];
          return (
            <div key={i} className="text-center">
              {IconComponent && (
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]">
                  {React.createElement(IconComponent, { size: 32, className: "text-[var(--surface)]" })}
                </div>
              )}
              <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-2">
                {step.title}
              </h3>
              <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)]">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 justify-between">
      {steps.map((step, i) => (
        <div key={i} className="flex-1 min-w-0 text-center">
          {step.number && (
            <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] mb-2">
              {step.number}
            </div>
          )}
          <h3 className="font-[family-name:var(--font-family)] font-semibold text-lg text-[var(--text)] mb-2">
            {step.title}
          </h3>
          <p className="font-[family-name:var(--font-family)] text-base text-[var(--textMuted)]">
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

