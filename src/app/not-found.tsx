import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { chrome } from "@/content/chrome";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{chrome.notFound.code}</p>
      <h1 className="mt-3 whitespace-pre-line text-4xl font-medium text-foreground">{chrome.notFound.title}</h1>
      <p className="mt-4 max-w-md whitespace-pre-line text-base leading-relaxed text-muted-foreground">
        {chrome.notFound.body}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
          )}
        >
          {chrome.notFound.home}
        </Link>
        <Link
          href="/developer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-full border-hairline bg-transparent px-5 text-[15px] font-bold text-foreground hover:bg-chip",
          )}
        >
          {chrome.notFound.developers}
        </Link>
      </div>
    </section>
  );
}
