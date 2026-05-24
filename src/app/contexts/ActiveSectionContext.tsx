/**
 * Scroll-spy context: tracks which section is in view so the nav can highlight the active link.
 * Used in single-page mode so the active nav item follows the current section without requiring hash changes.
 * Uses Intersection Observer to avoid getBoundingClientRect on every scroll frame (reduces layout thrash).
 */

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

const ActiveSectionContext = createContext<string | null | undefined>(undefined);

const SECTION_IDS = ["hero", "about", "services", "team", "contact"];

/** Default section IDs to observe for scroll-spy (single-page). */
export function getScrollSpySectionIds(): string[] {
  return SECTION_IDS;
}

interface ActiveSectionProviderProps {
  sectionIds?: string[];
  children: React.ReactNode;
}

export function ActiveSectionProvider({ sectionIds = SECTION_IDS, children }: ActiveSectionProviderProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const topsRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const ids = sectionIds.filter((id) => document.getElementById(id));
    if (ids.length === 0) return;

    const updateActive = () => {
      const viewportMid = window.scrollY + window.innerHeight * 0.35;
      let best: string | null = null;
      let bestTop = -Infinity;
      topsRef.current.forEach((top, id) => {
        if (top <= viewportMid && top > bestTop) {
          bestTop = top;
          best = id;
        }
      });
      const next = best ?? (window.scrollY < 150 ? "hero" : ids[0]);
      setActiveId((prev) => (prev !== next ? next : prev));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!id) continue;
          topsRef.current.set(id, entry.boundingClientRect.top + window.scrollY);
        }
        updateActive();
      },
      { root: null, rootMargin: "0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const t = window.setTimeout(() => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        topsRef.current.set(id, el.getBoundingClientRect().top + window.scrollY);
      });
      updateActive();
    }, 100);

    return () => {
      observer.disconnect();
      window.clearTimeout(t);
    };
  }, [sectionIds]);

  return (
    <ActiveSectionContext.Provider value={activeId}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection(): string | null | undefined {
  return useContext(ActiveSectionContext);
}
