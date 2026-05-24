import { useSyncExternalStore } from "react";
import { NAV_COMPACT_DURATION_MS } from "../nav-compact-constants";

/** Scroll down past this → compact; scroll back above other → expanded. */
const SCROLL_DOWN_PX = 40;
const SCROLL_UP_PX = 6;

/** Ignore threshold churn while nav height / surface animates (matches compact duration). */
const TRANSITION_LOCK_MS = NAV_COMPACT_DURATION_MS + 80;

function scrollY(): number {
  if (typeof window === "undefined") return 0;
  return window.scrollY || document.documentElement.scrollTop || 0;
}

function createNavScrolledStore() {
  let compact = false;
  let lockedUntil = 0;
  const listeners = new Set<() => void>();

  const evaluate = (): boolean => {
    if (Date.now() < lockedUntil) return false;

    const y = scrollY();
    let next = compact;
    if (!compact && y > SCROLL_DOWN_PX) next = true;
    else if (compact && y < SCROLL_UP_PX) next = false;
    if (next === compact) return false;

    compact = next;
    lockedUntil = Date.now() + TRANSITION_LOCK_MS;
    return true;
  };

  const notify = () => {
    for (const listener of listeners) listener();
  };

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      const onScroll = () => {
        if (evaluate()) notify();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      evaluate();
      return () => {
        listeners.delete(listener);
        window.removeEventListener("scroll", onScroll);
      };
    },
    getSnapshot: () => compact,
    getServerSnapshot: () => false,
  };
}

const navScrolledStore = createNavScrolledStore();

/**
 * True when the page is scrolled into compact-nav territory.
 * Hysteresis + post-toggle lock prevents shrink/expand loops from scroll anchoring.
 */
export function useNavScrolled(): boolean {
  return useSyncExternalStore(
    navScrolledStore.subscribe,
    navScrolledStore.getSnapshot,
    navScrolledStore.getServerSnapshot,
  );
}
