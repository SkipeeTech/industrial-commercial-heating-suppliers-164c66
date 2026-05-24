import React from 'react';
import type { StatItem } from '../types';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';

interface AboutStatsProps {
  stats: StatItem[];
  typography: TypographyTokens;
  spacing: SpacingTokens;
  variant?: 'grid' | 'horizontal' | 'vertical' | 'banner';
  textColor?: string;
  valueColor?: string;
  backgroundColor?: string;
}

export function AboutStats({
  stats,
  variant = "grid",
}: AboutStatsProps) {
  if (stats.length === 0) return null;

  if (variant === "banner") {
    return (
      <div className="flex flex-wrap justify-around items-center gap-6 rounded-xl bg-[var(--accent)] p-6">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="font-[family-name:var(--font-family)] text-2xl font-bold text-[var(--surface)] mb-1">
              {stat.value}
            </div>
            <div className="font-[family-name:var(--font-family)] text-base text-[var(--surface)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "vertical") {
    return (
      <div className="flex flex-col gap-4">
        {stats.map((stat, i) => (
          <div key={i}>
            <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] mb-1">
              {stat.value}
            </div>
            <div className="font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className="flex flex-wrap gap-8 justify-center">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="font-[family-name:var(--font-family)] text-2xl font-bold text-[var(--accent)] mb-1">
              {stat.value}
            </div>
            <div className="font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const cols = Math.min(stats.length, 3);
  const gridClass =
    cols === 1 ? "grid-cols-1" : cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-4 ${gridClass}`}>
      {stats.map((stat, i) => (
        <div key={i}>
          <div className="font-[family-name:var(--font-family)] text-xl font-bold text-[var(--accent)] mb-1">
            {stat.value}
          </div>
          <div className="font-[family-name:var(--font-family)] text-sm text-[var(--textMuted)]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

