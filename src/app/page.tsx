import Image from "next/image";
import Link from "next/link";
import { Atom, DollarSign, Handshake } from "lucide-react";
import { cn } from "cn";
import { DeckBar } from "@/components/deck";
import { DemoForm } from "@/components/demo-form";
import { buttonVariants } from "@/components/ui/button";
import { chrome } from "@/content/chrome";
import { home } from "@/content/home";

const aboutIcons = {
  atom: Atom,
  dollar: DollarSign,
  handshake: Handshake,
} as const;

const amberLink = cn(
  buttonVariants({ size: "lg" }),
  "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
);
const photoLink = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-11 rounded-full border-white/70 bg-white/10 px-5 text-[15px] font-bold text-white backdrop-blur-sm hover:bg-white/20",
);

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-4.75rem)] flex-col overflow-hidden bg-ink">
        <Image
          src="/photos/guest-day.jpg"
          alt={home.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_48%]"
        />
        <div aria-hidden className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-10 md:py-12">
          <p className="text-sm font-bold tracking-[0.16em] text-eyebrow uppercase">
            {home.hero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl leading-[1.05] font-normal text-white sm:text-5xl md:text-6xl">
            {home.hero.title}
            <span className="mt-1 block md:whitespace-nowrap">{home.hero.titleLine2}</span>
          </h1>
          <div className="mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-white/85 md:text-[1.05rem]">
            {home.hero.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#demo" className={amberLink}>
              {chrome.bookDemo}
            </Link>
            <Link href="/pricing" className={photoLink}>
              {home.hero.commercialCta}
            </Link>
          </div>
        </div>
        <DeckBar />
      </section>

      <section id="day" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{home.day.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            {home.day.title}
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {home.day.points.map((point) => (
              <li key={point.n} className="bg-card px-5 py-7">
                <p className="text-xs font-bold tracking-[0.14em] text-eyebrow uppercase">
                  {point.n}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{point.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="modes" className="scroll-mt-20 border-y border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{home.modes.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            {home.modes.title}
          </h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {home.modes.items.map((mode) => (
              <li key={mode.name} className="grid gap-3 py-7 md:grid-cols-[8rem_14rem_1fr] md:items-baseline md:gap-8">
                <span className="text-sm font-bold tracking-[0.14em] text-amber">{mode.n}</span>
                <div>
                  <h3 className="text-2xl font-normal text-foreground">{mode.name}</h3>
                  <p className="text-sm font-semibold text-muted-foreground">{mode.aside}</p>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{mode.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="venues" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{home.venues.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            {home.venues.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {home.venues.body}
          </p>
          <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
            {home.venues.items.map((venue) => (
              <li
                key={venue.name}
                className="relative flex min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-border p-6 md:min-h-[32rem]"
              >
                <Image
                  src={venue.image}
                  alt={venue.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/72 to-ink/45"
                />
                <div className="relative z-10 flex flex-1 flex-col">
                  <h3 className="text-2xl font-normal text-white">{venue.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{venue.summary}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {venue.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{home.about.eyebrow}</p>
          <h2 className="mt-2 max-w-xl text-3xl font-normal text-foreground md:text-5xl">
            {home.about.title}
          </h2>
          <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
            {home.about.items.map((item) => {
              const Icon = aboutIcons[item.icon];
              return (
                <li
                  key={item.title}
                  className="flex min-h-[28rem] flex-col rounded-3xl border border-border bg-card p-6 md:min-h-[32rem]"
                >
                  <Icon aria-hidden className="size-8 text-amber" strokeWidth={1.75} />
                  <h3 className="mt-4 text-2xl font-normal text-foreground">{item.title}</h3>
                  <p className="mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
          <Link
            href="/pricing"
            className="group rounded-[28px] border border-border bg-card p-7 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <p className="text-sm font-bold text-eyebrow">{home.cards.pricing.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-normal text-foreground">
              {home.cards.pricing.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {home.cards.pricing.body}
            </p>
            <span className="mt-6 inline-block text-sm font-bold text-link group-hover:underline">
              {home.cards.pricing.cta}
            </span>
          </Link>
          <Link
            href="/developer"
            className="group rounded-[28px] border border-border bg-ink p-7 text-paper focus-visible:ring-3 focus-visible:ring-amber/70 focus-visible:outline-none"
          >
            <p className="text-sm font-bold text-eyebrow">{home.cards.developer.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-normal">
              {home.cards.developer.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/80">
              {home.cards.developer.body}
            </p>
            <span className="mt-6 inline-block text-sm font-bold text-amber group-hover:underline">
              {home.cards.developer.cta}
            </span>
          </Link>
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 border-t border-border bg-band">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-20">
          <div>
            <p className="text-sm font-bold text-eyebrow">{home.demo.eyebrow}</p>
            <h2 className="mt-2 text-4xl font-normal leading-tight text-foreground">
              {home.demo.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {home.demo.body}
            </p>
          </div>
          <div className="rounded-[28px] border border-border bg-card p-5 sm:p-7">
            <DemoForm />
          </div>
        </div>
      </section>
    </>
  );
}
