import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <p className="text-sm font-bold text-eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-medium text-foreground">That page is not on the map.</h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        The address does not match a page on this site. The day, the commercial
        model and the integration notes are all still here.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
          )}
        >
          Back to Ordino
        </Link>
        <Link
          href="/developer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-full border-hairline bg-transparent px-5 text-[15px] font-bold text-foreground hover:bg-chip",
          )}
        >
          Developers
        </Link>
      </div>
    </section>
  );
}
