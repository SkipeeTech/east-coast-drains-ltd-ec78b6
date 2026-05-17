import { useSyncExternalStore } from "react";

/** Scroll down past this → compact; scroll back above other → expanded (prevents edge flicker). */
const SCROLL_DOWN_PX = 28;
const SCROLL_UP_PX = 8;

function scrollY(): number {
  if (typeof window === "undefined") return 0;
  return window.scrollY || document.documentElement.scrollTop || 0;
}

function createNavScrolledStore() {
  let compact = false;
  const listeners = new Set<() => void>();

  const evaluate = (): boolean => {
    const y = scrollY();
    let next = compact;
    if (!compact && y > SCROLL_DOWN_PX) next = true;
    else if (compact && y < SCROLL_UP_PX) next = false;
    if (next === compact) return false;
    compact = next;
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
      const onResize = () => {
        if (evaluate()) notify();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      evaluate();
      return () => {
        listeners.delete(listener);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
      };
    },
    getSnapshot: () => compact,
    getServerSnapshot: () => false,
  };
}

const navScrolledStore = createNavScrolledStore();

/**
 * True when the page is scrolled into compact-nav territory.
 * Uses hysteresis so the bar does not flicker at the threshold.
 */
export function useNavScrolled(): boolean {
  return useSyncExternalStore(
    navScrolledStore.subscribe,
    navScrolledStore.getSnapshot,
    navScrolledStore.getServerSnapshot
  );
}
