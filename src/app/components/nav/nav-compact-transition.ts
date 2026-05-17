import { useEffect, useState, type CSSProperties } from "react";
import {
  NAV_ELEMENT_SCALE,
  NAV_LOGO_COMPACT_SCALE,
  navScaledPx,
} from "./constants";
import { useNavScrolled } from "./hooks/useNavScrolled";

export const NAV_COMPACT_DURATION_MS = 380;
export const NAV_COMPACT_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

const dur = `${NAV_COMPACT_DURATION_MS}ms`;
const ease = NAV_COMPACT_EASING;

/** Layout-affecting transition only (padding). Visual shrink uses transform (no reflow). */
export function getNavHeaderCompactStyle(
  scrolled: boolean,
  transitionsReady: boolean
): CSSProperties {
  return {
    ["--nav-scale" as string]: NAV_ELEMENT_SCALE,
    paddingTop: scrolled ? "0.15rem" : "1.25rem",
    paddingBottom: scrolled ? "0.15rem" : "1.25rem",
    transition: transitionsReady
      ? [
          `padding-top ${dur} ${ease}`,
          `padding-bottom ${dur} ${ease}`,
          `border-color 240ms ease-out`,
          `box-shadow 240ms ease-out`,
        ].join(", ")
      : "none",
    contain: "layout style",
    overflowX: "clip",
  };
}

export function getNavLogoWrapperStyle(
  scrolled: boolean,
  transitionsReady: boolean,
  transformOrigin = "center"
): CSSProperties {
  return {
    transform: scrolled ? `scale(${NAV_LOGO_COMPACT_SCALE})` : "scale(1)",
    transformOrigin,
    transition: transitionsReady
      ? `transform ${dur} ${ease}`
      : "none",
    willChange: transitionsReady ? "transform" : undefined,
  };
}

/** Delay transitions until after first paint to avoid mount flash. */
export function useNavCompactTransition() {
  const isScrolled = useNavScrolled();
  const [transitionsReady, setTransitionsReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setTransitionsReady(true), 350);
    return () => window.clearTimeout(id);
  }, []);

  /** Fixed full-scale px — avoids layout + icon size fighting the padding animation. */
  const navRuntimeScaledPx = (basePx: number) => navScaledPx(basePx);

  return {
    isScrolled,
    transitionsReady,
    navRuntimeScaledPx,
    headerCompactStyle: getNavHeaderCompactStyle(isScrolled, transitionsReady),
    logoWrapperStyle: (transformOrigin?: string) =>
      getNavLogoWrapperStyle(isScrolled, transitionsReady, transformOrigin),
    logoDimensions: {
      containerHeight: navScaledPx(60),
      imageWidth: navScaledPx(220),
      size: navScaledPx(47),
    },
  };
}
