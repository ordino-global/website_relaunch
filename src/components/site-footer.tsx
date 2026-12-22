import Link from "next/link";
import { DeckBar } from "@/components/deck";
import { Logo } from "@/components/logo";
import { chrome, nav } from "@/content/chrome";
import { company, contactEmail } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <DeckBar />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {chrome.footerBlurb}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm font-semibold">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-foreground/80 hover:text-link">
              {item.label}
            </Link>
          ))}
          <Link href="/privacy" className="text-foreground/80 hover:text-link">
            {chrome.privacyNav}
          </Link>
        </nav>
        <div className="text-sm leading-relaxed text-muted-foreground">
          <p className="whitespace-pre-line font-bold text-foreground">{company.name}</p>
          <p className="mt-1">
            {chrome.companyNoPrefix} {company.number}
          </p>
          <p className="mt-2 whitespace-pre-line">{company.address}</p>
          <a className="text-link hover:text-link-hover mt-3 inline-block font-bold" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
