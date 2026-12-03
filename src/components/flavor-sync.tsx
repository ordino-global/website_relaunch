"use client";

import { useLayoutEffect } from "react";
import {
  DEFAULT_FLAVOR,
  FLAVOR_LOCKED,
  FLAVOR_STORAGE_KEY,
  normalizeFlavor,
} from "@/lib/flavor";

/** Re-applies the stored flavor after hydration (React would otherwise reset the html attribute). */
export function FlavorSync() {
  useLayoutEffect(() => {
    try {
      const flavor = FLAVOR_LOCKED
        ? DEFAULT_FLAVOR
        : normalizeFlavor(localStorage.getItem(FLAVOR_STORAGE_KEY));
      document.documentElement.setAttribute("data-flavor", flavor);
    } catch {
      document.documentElement.setAttribute("data-flavor", DEFAULT_FLAVOR);
    }
  }, []);

  return null;
}
