/**
 * Booking Stepper Component
 * Based on Figma design - shows progress through booking steps
 */

import React from 'react';
import { Check } from 'lucide-react';
import { useIsMobile } from '../ui/use-mobile';
import type { TypographyTokens, SpacingTokens } from '../hero/types';

export interface BookingStep {
  id: number;
  label: string;
  status: 'completed' | 'active' | 'pending';
}

interface BookingStepperProps {
  steps: BookingStep[];
  currentStep: number;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
}

export function BookingStepper({
  steps,
  currentStep,
  typography,
  spacing,
  primaryColor,
}: BookingStepperProps) {
  const isMobile = useIsMobile();

  // Mobile: Horizontal row, compact steps with labels underneath
  if (isMobile) {
    const circleSize = 40;
    const checkSize = 18;
    const labelFontSize = '12px';

    return (
      <div className="w-full overflow-x-auto">
        <div
          className="flex min-w-min flex-row items-start justify-between gap-2 px-4 py-3"
          style={{
            paddingTop: spacing.sm,
            paddingBottom: spacing.sm,
          }}
        >
          {steps.map((step) => {
            const isCompleted = step.status === 'completed';
            const isActive = step.status === 'active';

            return (
              <div
                key={step.id}
                className="flex min-w-0 flex-1 flex-col items-center"
              >
                {/* Circle/Checkmark */}
                <div
                  className="flex shrink-0 items-center justify-center rounded-full shadow-sm transition-all duration-200"
                  style={{
                    width: circleSize,
                    height: circleSize,
                    border: `2px solid ${
                      isCompleted || isActive ? primaryColor : 'var(--stroke)'
                    }`,
                    background: isCompleted
                      ? primaryColor
                      : isActive
                      ? 'var(--surfaceAlt)'
                      : 'var(--surface)',
                    color: isCompleted ? '#ffffff' : isActive ? primaryColor : 'var(--textMuted)',
                    boxShadow: isActive ? `0 0 0 4px ${primaryColor}33` : 'none',
                  }}
                >
                  {isCompleted ? (
                    <Check size={checkSize} />
                  ) : (
                    <span
                      className="font-[family-name:var(--font-family)] font-semibold"
                      style={{
                        fontSize: labelFontSize,
                      }}
                    >
                      {step.id}
                    </span>
                  )}
                </div>

                {/* Label underneath */}
                <p
                  className="mt-1.5 line-clamp-2 text-center font-[family-name:var(--font-family)] transition-all"
                  style={{
                    fontSize: labelFontSize,
                    fontWeight: isActive ? 700 : isCompleted ? 500 : 400,
                    color: isActive
                      ? 'var(--text)'
                      : isCompleted
                      ? 'var(--text)'
                      : 'var(--textMuted)',
                    lineHeight: 1.25,
                  }}
                >
                  {step.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Desktop: Horizontal Layout
  return (
    <div className="w-full">
      <div
        className="relative flex w-full items-start justify-between px-8 py-6"
        style={{
          paddingTop: spacing.lg,
          paddingBottom: spacing.lg,
        }}
      >
        {steps.map((step) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';

          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-1 flex-col items-center"
            >
              {/* Circle/Checkmark */}
              <div
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm transition-all duration-200"
                style={{
                  border: `2px solid ${
                    isCompleted || isActive ? primaryColor : 'var(--stroke)'
                  }`,
                  background: isCompleted
                    ? primaryColor
                    : isActive
                    ? 'var(--surfaceAlt)'
                    : 'var(--surface)',
                  color: isCompleted ? '#ffffff' : isActive ? primaryColor : 'var(--textMuted)',
                  boxShadow: isActive ? `0 0 0 4px ${primaryColor}33` : 'none',
                }}
              >
                {isCompleted ? (
                  <Check size={20} />
                ) : (
                  <span
                    className="font-[family-name:var(--font-family)] font-semibold"
                    style={{
                      fontSize: typography.label.size,
                    }}
                  >
                    {step.id}
                  </span>
                )}
              </div>

              {/* Label */}
              <p
                className="mt-3 w-full text-center font-[family-name:var(--font-family)] transition-all"
                style={{
                  fontSize: typography.body.size,
                  fontWeight: isActive ? 700 : isCompleted ? 500 : 400,
                  color: isActive
                    ? 'var(--text)'
                    : isCompleted
                    ? 'var(--text)'
                    : 'var(--textMuted)',
                  whiteSpace: 'nowrap',
                }}
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
