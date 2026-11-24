import Image from "next/image";
import Link from "next/link";
import { company, contactEmail, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/logo.png"
            alt="Ordino"
            width={606}
            height={169}
            className="h-8 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Virtual queuing for theme parks, water parks, sports venues and
            cultural attractions. Complex made simple.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm font-semibold">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink hover:text-plum-dark">
              {item.label}
            </Link>
          ))}
          <Link href="/privacy" className="text-ink hover:text-plum-dark">
            Privacy
          </Link>
        </nav>
        <div className="text-sm leading-relaxed text-muted-foreground">
          <p className="font-bold text-ink">{company.name}</p>
          <p className="mt-1">Company No. {company.number}</p>
          <p className="mt-2">{company.address}</p>
          <a className="mt-3 inline-block font-bold text-plum-dark" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
