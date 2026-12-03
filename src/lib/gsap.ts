"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP as useGSAPBase } from "@gsap/react";

gsap.registerPlugin(useGSAPBase, ScrollTrigger, ScrollToPlugin, SplitText);

// iOS Safari resizes the viewport while the address bar collapses; without this every
// scroll would trigger a full ScrollTrigger refresh and the pinned section would jump.
try {
  ScrollTrigger.config({ ignoreMobileResize: true });
  // After a long frame (tab switch, slow device) continue smoothly instead of jumping ahead.
  gsap.ticker.lagSmoothing(1000, 16);
} catch {
  /* optional tuning, never worth breaking the page */
}

/**
 * Same as GSAP's useGSAP, but an exception inside an animation setup is logged and swallowed.
 * Without this, one failure on an unusual browser (old WebView, missing API) would throw out of
 * a layout effect and React would unmount the whole page, leaving a blank screen.
 * The content is already in the HTML, so the worst case is "no animation", never "no site".
 */
export const useGSAP: typeof useGSAPBase = (func, deps) => {
  const safe =
    typeof func === "function"
      ? (...args: Parameters<typeof func>) => {
          try {
            return func(...args);
          } catch (err) {
            console.error("[tabtech] animation skipped:", err);
          }
        }
      : func;
  return useGSAPBase(safe, deps);
};

export { gsap, ScrollTrigger, SplitText };

export const NO_MOTION = "(prefers-reduced-motion: no-preference)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  gsap.to(window, {
    scrollTo: { y: target, autoKill: true },
    duration: 1.3,
    ease: "power3.inOut",
  });
}
