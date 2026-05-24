import React, { useEffect, useRef, useState } from "react";

type DeferredMountProps = {
  children: React.ReactNode;
  /** When false, children render immediately (no IO gate). */
  defer: boolean;
  rootMargin?: string;
  /** Reserve space before content mounts to limit CLS. */
  minHeight?: string;
};

/**
 * Mounts children only after the placeholder enters the viewport (or defer=false).
 * Use for heavy below-the-fold sections so their JS chunk is not requested until needed.
 *
 * Placeholder uses `minHeight` + page background so layout and color stay stable
 * (no “white flash” against themed `--bg`).
 */
export function DeferredMount({
  children,
  defer,
  rootMargin = "280px 0px",
  minHeight = "240px",
}: DeferredMountProps) {
  const [visible, setVisible] = useState(!defer);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!defer || visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [defer, rootMargin, visible]);

  if (!visible) {
    return (
      <div
        ref={ref}
        className="w-full overflow-hidden"
        style={{
          minHeight,
          background: "var(--bg)",
        }}
        aria-hidden
      />
    );
  }

  return <div className="w-full">{children}</div>;
}
