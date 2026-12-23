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
          <p className="whitespace-pre-line text-sm font-bold tracking-[0.16em] text-eyebrow uppercase">
            {home.hero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl leading-[1.05] font-bold text-white sm:text-5xl md:text-6xl">
            {home.hero.title.split("\n").map((line, index) => (
              <span
                key={`${index}-${line}`}
                className={
                  index === 0
                    ? "block whitespace-pre-line"
                    : "mt-[0.5em] block whitespace-pre-line"
                }
              >
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-white/85 md:text-[1.05rem]">
            {home.hero.body.map((paragraph) => (
              <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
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
          <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{home.day.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl whitespace-pre-line text-3xl font-normal text-foreground md:text-5xl">
            {home.day.title}
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground">
            {home.day.body.map((paragraph) => (
              <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {home.day.points.map((point) => (
              <li key={point.n} className="bg-card px-5 py-7">
                <p className="text-xs font-bold tracking-[0.14em] text-eyebrow uppercase">
                  {point.n}
                </p>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground">{point.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="modes" className="scroll-mt-20 border-y border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{home.modes.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl whitespace-pre-line text-3xl font-normal text-foreground md:text-5xl">
            {home.modes.title}
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground">
            {home.modes.body.map((paragraph) => (
              <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-12">
            <ol className="divide-y divide-border border-y border-border">
              {home.modes.items.map((mode) => (
                <li key={mode.name} className="py-8">
                  <p className="text-sm font-bold tracking-[0.14em] text-amber">{mode.n}</p>
                  <h3 className="mt-2 whitespace-pre-line text-2xl font-normal text-foreground">{mode.name}</h3>
                  <p className="whitespace-pre-line text-sm font-semibold text-muted-foreground">{mode.aside}</p>
                  <p className="mt-3 max-w-[36rem] whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                    {mode.body}
                  </p>
                </li>
              ))}
            </ol>
            <figure className="relative min-h-[22rem] overflow-hidden rounded-r-3xl lg:min-h-full">
              <Image
                src={home.modes.image}
                alt={home.modes.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 22rem"
                className="object-cover object-[center_42%] [mask-image:linear-gradient(to_right,transparent_0%,black_42%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_42%)]"
              />
            </figure>
          </div>
        </div>
      </section>

      <section id="venues" className="surface-light scroll-mt-20 border-y border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="whitespace-pre-line text-sm font-bold text-amber">{home.venues.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl whitespace-pre-line text-3xl font-normal text-ink md:text-5xl">
            {home.venues.title}
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-ink/75">
            {home.venues.body.map((paragraph) => (
              <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>
          <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
            {home.venues.items.map((venue) => (
              <li
                key={venue.name}
                className="relative flex min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-ink/12 p-6 md:min-h-[32rem]"
              >
                <Image
                  src={venue.image}
                  alt={venue.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover brightness-[1.08]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-paper/78 via-ink/12 to-ink/62"
                />
                <div className="relative z-10 flex flex-1 flex-col">
                  <h3 className="whitespace-pre-line text-2xl font-normal text-white">{venue.name}</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/90">{venue.summary}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {venue.points.map((point) => (
                      <li
                        key={point}
                        className="whitespace-pre-line rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm"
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

      <section id="pricing" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{home.cards.pricing.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl whitespace-pre-line text-3xl font-normal text-foreground md:text-5xl">
            {home.cards.pricing.title}
            <span className="mt-1 block whitespace-pre-line">{home.cards.pricing.titleLine2}</span>
          </h2>
          <p className="mt-4 max-w-2xl whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {home.cards.pricing.body}
          </p>
          <Link
            href="/pricing"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 inline-flex h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
            )}
          >
            {home.cards.pricing.cta}
          </Link>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{home.about.eyebrow}</p>
          <h2 className="mt-2 max-w-xl whitespace-pre-line text-3xl font-normal text-foreground md:text-5xl">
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
                  <h3 className="mt-4 whitespace-pre-line text-2xl font-normal text-pretty text-foreground">{item.title}</h3>
                  <p className="mt-2 flex-1 text-pretty hyphens-auto whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] md:py-20">
          <div>
            <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{home.demo.eyebrow}</p>
            <h2 className="mt-2 whitespace-pre-line text-4xl font-normal leading-tight text-foreground">
              {home.demo.title}
            </h2>
            <p className="mt-4 max-w-md whitespace-pre-line text-base leading-relaxed text-muted-foreground">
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
