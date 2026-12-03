/**
 * Small helpers to keep animations cheap on phones and older machines.
 * Everything here is feature-detected, so it behaves the same on Safari (macOS / iOS),
 * Chrome and Firefox: unsupported hints (e.g. deviceMemory on Safari) are simply ignored.
 */

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

let cachedLow: boolean | undefined;

/** True for devices where decorative effects should be switched off: few cores, little RAM or data saver. */
export function isLowPower(): boolean {
  if (typeof navigator === "undefined") return false;
  if (cachedLow !== undefined) return cachedLow;
  const n = navigator as NavigatorHints;
  cachedLow =
    n.connection?.saveData === true ||
    (n.deviceMemory !== undefined && n.deviceMemory <= 4) ||
    (n.hardwareConcurrency !== undefined && n.hardwareConcurrency <= 4);
  return cachedLow;
}

/** True when a real mouse is the primary pointer (no hover effects on touch screens). */
export function hasFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Reports when `el` enters or leaves the viewport, so infinite animations can pause off-screen.
 * Returns a cleanup function.
 */
export function whenVisible(el: Element, onChange: (visible: boolean) => void, margin = "120px"): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onChange(true);
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      const last = entries[entries.length - 1];
      if (last) onChange(last.isIntersecting);
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => io.disconnect();
}
