import { cn } from "cn";

export function DeckGlobe({
  size = "lg",
}: {
  size?: "lg" | "sm";
}) {
  return (
    <div
      aria-hidden
      className={cn("deck-globe", size === "sm" && "deck-globe-sm")}
    />
  );
}

export function DeckBar() {
  return <div aria-hidden className="deck-bar" />;
}
