export const FLAVORS = ["ordino", "flumina"] as const;

export type Flavor = (typeof FLAVORS)[number];

export const DEFAULT_FLAVOR: Flavor = "ordino";
export const FLAVOR_STORAGE_KEY = "ordino-flavor";

/** Production stays on Ordino unless explicitly unlocked for preview. */
export const FLAVOR_LOCKED =
  process.env.NEXT_PUBLIC_FLAVOR_LOCK === "ordino" ||
  (process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_SHOW_FLAVOR_SWITCHER !== "true");

export function isFlavor(value: unknown): value is Flavor {
  return value === "ordino" || value === "flumina";
}

export function normalizeFlavor(value: unknown): Flavor {
  if (FLAVOR_LOCKED) return DEFAULT_FLAVOR;
  return isFlavor(value) ? value : DEFAULT_FLAVOR;
}
