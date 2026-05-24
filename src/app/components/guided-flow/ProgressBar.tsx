import React, { useEffect, useMemo, useRef, useState } from "react";

export type ProgressBarVariant = "default" | "editorial";

export function ProgressBar({
  value,
  label,
  variant = "default",
  className,
}: {
  value: number; // 0..1
  label?: string;
  variant?: ProgressBarVariant;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const pct = Math.round(clamped * 100);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  const [animatedPct, setAnimatedPct] = useState<number>(() => pct);
  const prevPctRef = useRef<number>(pct);

  useEffect(() => {
    if (prefersReducedMotion) {
      setAnimatedPct(pct);
      prevPctRef.current = pct;
      return;
    }

    const prev = prevPctRef.current;
    prevPctRef.current = pct;

    setAnimatedPct(prev);
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => setAnimatedPct(pct));
      return raf2 as unknown as number;
    });

    return () => {
      cancelAnimationFrame(raf1);
    };
  }, [pct, prefersReducedMotion]);

  const isEditorial = variant === "editorial";

  return (
    <div className={["w-full", className].filter(Boolean).join(" ")}>
      <div
        className={[
          "flex items-end justify-between gap-1.5 sm:gap-2",
          isEditorial ? "mb-3 sm:mb-4" : "mb-1",
        ].join(" ")}
      >
        <div
          className={[
            "min-w-0 font-medium font-[family-name:var(--font-family)] uppercase tracking-[0.05em] text-[color-mix(in_srgb,var(--text)_62%,var(--bg))]",
            isEditorial
              ? "text-[0.625rem] font-bold leading-tight sm:text-xs"
              : "text-[0.65rem] tracking-wide sm:text-xs",
          ].join(" ")}
        >
          {label ?? "Progress"}
        </div>
        <div
          className={[
            "shrink-0 font-bold font-[family-name:var(--font-family)] tabular-nums text-[var(--accent)]",
            isEditorial
              ? "text-xl font-extrabold sm:text-2xl md:text-3xl"
              : "text-xs font-semibold text-[var(--text)] sm:text-sm",
          ].join(" ")}
        >
          {pct}%
        </div>
      </div>
      <div
        className={[
          "w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,var(--bg))]",
          isEditorial ? "h-2.5 sm:h-3" : "h-2",
        ].join(" ")}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${animatedPct}%`,
            background: isEditorial
              ? "linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 75%, var(--surface)))"
              : "linear-gradient(90deg, color-mix(in srgb, var(--accent) 92%, transparent), var(--accent))",
            transition: prefersReducedMotion
              ? undefined
              : "width 520ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>
    </div>
  );
}
