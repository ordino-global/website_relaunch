"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import {
  DEFAULT_FLAVOR,
  FLAVOR_LOCKED,
  FLAVOR_STORAGE_KEY,
  type Flavor,
  normalizeFlavor,
} from "@/lib/flavor";

function readStoredFlavor(): Flavor {
  try {
    return normalizeFlavor(localStorage.getItem(FLAVOR_STORAGE_KEY));
  } catch {
    return DEFAULT_FLAVOR;
  }
}

function applyFlavor(flavor: Flavor) {
  document.documentElement.setAttribute("data-flavor", flavor);
  try {
    localStorage.setItem(FLAVOR_STORAGE_KEY, flavor);
  } catch {
    /* ignore quota / private mode */
  }
}

export function FlavorSwitcher({ className }: { className?: string }) {
  const [flavor, setFlavor] = useState<Flavor>(DEFAULT_FLAVOR);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStoredFlavor();
    applyFlavor(stored);
    setFlavor(stored);
    setReady(true);
  }, []);

  function select(next: Flavor) {
    setFlavor(next);
    applyFlavor(next);
  }

  if (FLAVOR_LOCKED || !ready) return null;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 text-[11px] font-bold tracking-wide uppercase backdrop-blur-md",
        className,
      )}
      role="group"
      aria-label="Design flavor"
    >
      {(["ordino", "flumina"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => select(option)}
          aria-pressed={flavor === option}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            flavor === option
              ? "bg-amber text-ink"
              : "text-nav hover:text-nav-hover",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
