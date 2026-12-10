"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { chrome, nav } from "@/content/chrome";

function current(pathname: string, href: string) {
  return href.startsWith("/") && !href.includes("#") && pathname.startsWith(href);
}

const demoClass = cn(
  buttonVariants({ size: "lg" }),
  "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-header/80 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2">
        <Link href="/" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Logo priority />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(pathname, item.href) ? "page" : undefined}
              className={cn(
                "text-sm font-bold text-nav hover:text-nav-hover",
                current(pathname, item.href) && "text-nav-active",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#demo" className={cn(demoClass, "hidden sm:inline-flex")}>
            {chrome.bookDemo}
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label={chrome.openMenu}
              className="inline-flex size-11 items-center justify-center rounded-full border border-hairline bg-chip text-foreground lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="border-border bg-card">
              <SheetHeader>
                <SheetTitle className="font-sans text-lg font-bold">{chrome.brand}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-4" aria-label="Mobile">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 text-lg font-bold text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/#demo"
                  onClick={() => setOpen(false)}
                  className={cn(demoClass, "mt-6")}
                >
                  {chrome.bookDemo}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
