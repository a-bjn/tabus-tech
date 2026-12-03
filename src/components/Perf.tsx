"use client";

import { useEffect } from "react";
import { isLowPower } from "@/lib/perf";

/** Flags weak devices on <html data-perf="low"> so CSS can drop decorative effects. Renders nothing. */
export default function Perf() {
  useEffect(() => {
    if (isLowPower()) document.documentElement.dataset.perf = "low";
  }, []);
  return null;
}
