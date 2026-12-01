import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { DeckBar } from "@/components/deck";
import { DemoForm } from "@/components/demo-form";
import { buttonVariants } from "@/components/ui/button";

const beats = [
  { time: "09:12", label: "Reserve" },
  { time: "11:40", label: "Roam" },
  { time: "14:10", label: "Return" },
  { time: "Live", label: "Capacity" },
];

const day = [
  {
    n: "01",
    when: "Before the line",
    title: "Reserve",
    body: "The guest chooses the experience and a return window. Parallel, premium or ADApt — the mode fits the person.",
  },
  {
    n: "02",
    when: "During the day",
    title: "Roam",
    body: "They leave the queue. Retail, food and the rest of the park get the time a physical line used to take.",
  },
  {
    n: "03",
    when: "Back at the ride",
    title: "Return",
    body: "They come back inside the window. The day-ticket promise stays intact, including for guests on ADApt.",
  },
  {
    n: "04",
    when: "In the operation",
    title: "See it live",
    body: "Capacity and the data feed update in real time, into the CRM, CDP or middleware you already use.",
  },
];

const contrast = [
  {
    today: "The queue is the itinerary. The day happens around it.",
    ordino: "A return window sets the ride. The rest of the day is theirs.",
  },
  {
    today: "Premium revenue and the day-ticket promise pull in different directions.",
    ordino: "Wait-time modelling holds premium revenue, NPS and the day ticket in one picture.",
  },
  {
    today: "Accessibility is arranged beside the product.",
    ordino: "ADApt is on the reservation, for the guest and the family with them.",
  },
  {
    today: "A new queue product asks you to rebuild the guest journey.",
    ordino: "Ordino sits beside ecommerce, the app, kiosks and park operations.",
  },
];

const modes = [
  {
    n: "01",
    name: "Parallel",
    aside: "Wait out of line",
    body: "Guests reserve a return window and leave the physical queue. The line stops being the plan for the day.",
  },
  {
    n: "02",
    name: "Premium",
    aside: "Front of line",
    body: "A flexible package model for premium access, modelled with the day-ticket value proposition rather than against it.",
  },
  {
    n: "03",
    name: "ADApt",
    aside: "Equity by design",
    body: "Disabled guests and the families with them get a day that was designed in. Equity travels with the party.",
  },
];

const venues = [
  {
    name: "Theme parks",
    summary: "Scalable options for every operator and every guest.",
    points: ["API-first", "Parallel queuing", "Premium", "ADApt", "Real-time feed"],
  },
  {
    name: "Water parks",
    summary: "Short seasons and tight margins, with a light touch.",
    points: ["Low-touch onboarding", "Wearable-first", "Kiosk", "Parallel", "Premium"],
  },
  {
    name: "Sports and cultural",
    summary: "From a single line to a complex venue.",
    points: ["Self-service", "Free at point of use", "Premium", "Simple to complex"],
  },
];

const pillars = [
  {
    index: "01",
    title: "Knowledge",
    body: "Founded by people with four decades in virtual queuing, around your business, your guests, and the pain that shows up across the industry.",
  },
  {
    index: "02",
    title: "Value",
    body: "Incremental revenue, satisfaction and loyalty, plus the operational benefit of the tools. SaaS, with the features you use and without hidden extras.",
  },
  {
    index: "03",
    title: "Partnership",
    body: "One speciality. An API-first fit inside the ecosystem you already run, and a real-time feed when the decision cannot wait.",
  },
];

const amberLink = cn(
  buttonVariants({ size: "lg" }),
  "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-[#f0a428]",
);
const photoLink = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-11 rounded-full border-white/70 bg-white/10 px-5 text-[15px] font-bold text-white backdrop-blur-sm hover:bg-white/20",
);

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[calc(100svh-4.75rem)] overflow-hidden bg-ink">
        <Image
          src="/photos/guest-day.jpg"
          alt="Guests on a theme park balcony watch a roller coaster, two of them holding up their phones."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_48%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(28,36,75,0.88)_0%,rgba(28,36,75,0.62)_38%,rgba(28,36,75,0.18)_72%,rgba(28,36,75,0.28)_100%)]"
        />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.75rem)] max-w-6xl flex-col justify-end px-5 pt-16 pb-8 md:justify-center md:pb-16">
          <p className="text-sm font-bold tracking-[0.16em] text-peach uppercase">
            Ordino Park Platform
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.02] font-normal text-white sm:text-6xl md:text-7xl">
            We built virtual queuing.
            <span className="mt-1 block">Now we have reimagined it.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            Guests leave the line and keep the day. Operators keep the revenue,
            the promise of the ticket, and the stack they already run. Complex
            made simple.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#demo" className={amberLink}>
              Book a demo
            </Link>
            <Link href="/pricing" className={photoLink}>
              The commercial model
            </Link>
          </div>
          <ol className="mt-10 flex gap-2 overflow-x-auto pb-1 md:mt-14">
            {beats.map((beat) => (
              <li
                key={beat.label}
                className="shrink-0 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
              >
                <span className="font-bold">{beat.time}</span>
                <span className="mx-2 text-white/50">·</span>
                {beat.label}
              </li>
            ))}
          </ol>
        </div>
        <DeckBar />
      </section>

      <section id="day" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-bold text-peach">The guest day</p>
              <h2 className="mt-2 text-3xl font-normal text-foreground md:text-5xl">
                One continuous day. The queue used to break it.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Better flow. Better engagement. Better business. Guests in charge of
              their own itinerary.
            </p>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
            {day.map((step) => (
              <li key={step.n} className="bg-card px-6 py-7">
                <p className="text-xs font-bold tracking-[0.14em] text-peach uppercase">
                  {step.n} — {step.when}
                </p>
                <h3 className="mt-3 text-2xl font-normal text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            The same day, with the line taken out of the middle.
          </h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-card">
            <div className="grid grid-cols-2 border-b border-border text-sm font-bold">
              <p className="px-5 py-4 text-muted-foreground md:px-7">Today</p>
              <p className="border-l border-border px-5 py-4 text-peach md:px-7">
                With Ordino
              </p>
            </div>
            {contrast.map((row) => (
              <div
                key={row.today}
                className="grid grid-cols-1 border-b border-border last:border-b-0 md:grid-cols-2"
              >
                <p className="px-5 py-5 text-sm leading-relaxed text-muted-foreground md:px-7">
                  {row.today}
                </p>
                <p className="border-t border-border px-5 py-5 text-sm leading-relaxed text-foreground md:border-t-0 md:border-l md:px-7">
                  {row.ordino}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="modes" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-peach">Modes</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            One reservation. Three ways through the day.
          </h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {modes.map((mode) => (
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

      <section id="venues" className="scroll-mt-20 border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-peach">Venues</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            Theme parks, water parks, sports and culture.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Ordino stays with virtual queuing, which is what keeps the ecosystem
            simpler. Ecommerce, the mobile app and park operations connect out of
            the box. Data streams into your CRM, CDP or middleware in real time.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {venues.map((venue) => (
              <li key={venue.name} className="rounded-3xl border border-white/10 bg-card p-6">
                <h3 className="text-2xl font-normal text-foreground">{venue.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{venue.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {venue.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full bg-white/8 px-3 py-1 text-xs font-semibold text-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-peach">Why Ordino</p>
          <h2 className="mt-2 max-w-xl text-3xl font-normal text-foreground md:text-5xl">
            Four decades in the queue. One speciality.
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <li key={pillar.title}>
                <p className="text-sm font-bold tracking-[0.14em] text-peach">{pillar.index}</p>
                <h3 className="mt-2 text-2xl font-normal text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
          <Link
            href="/pricing"
            className="group rounded-[28px] border border-white/10 bg-card p-7 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <p className="text-sm font-bold text-peach">01 — Pricing</p>
            <h2 className="mt-3 text-3xl font-normal text-foreground">
              No revenue share. No surprises.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              A SaaS agreement sized to the venue. The features you switch on are
              part of the model.
            </p>
            <span className="mt-6 inline-block text-sm font-bold text-peach group-hover:underline">
              See how a proposal is built
            </span>
          </Link>
          <Link
            href="/developer"
            className="group rounded-[28px] border border-white/10 bg-ink p-7 text-white focus-visible:ring-3 focus-visible:ring-amber/70 focus-visible:outline-none"
          >
            <p className="text-sm font-bold text-peach">02 — Developers</p>
            <h2 className="mt-3 text-3xl font-normal">
              Beside the stack you already run.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
              Ticketing, the app, kiosks, wearables, operations, CRM and CDP.
              Ordino is the queue.
            </p>
            <span className="mt-6 inline-block text-sm font-bold text-amber group-hover:underline">
              Read the integration model
            </span>
          </Link>
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-20">
          <div>
            <p className="text-sm font-bold text-peach">Get in touch</p>
            <h2 className="mt-2 text-4xl font-normal leading-tight text-foreground">
              Ordino. Moving experiences.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Tell us the venue and what you want from the day — premium revenue,
              smoother flow, a fairer accessible experience, or a cleaner fit with
              the stack. We reply from the same address.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-card p-5 sm:p-7">
            <DemoForm />
          </div>
        </div>
      </section>
    </>
  );
}
