import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { DemoForm } from "@/components/demo-form";

const outcomes = [
  {
    title: "Flexible premium packages",
    body: "Enhance and fine-tune premium revenue with a package model that can move with the day.",
    bar: "bg-plum",
    span: "md:col-span-3",
  },
  {
    title: "Guests, out of line",
    body: "Virtual queue options that maximise per-cap spend and take pressure off the operation.",
    bar: "bg-coral",
    span: "md:col-span-3",
  },
  {
    title: "Wait times you can stand behind",
    body: "Unique wait-time modelling that balances premium revenue with NPS and the day-ticket promise.",
    bar: "bg-amber",
    span: "md:col-span-2",
  },
  {
    title: "The stack you already run",
    body: "A partner-first approach, so the guest experience uses the investment you have already made.",
    bar: "bg-magenta",
    span: "md:col-span-2",
  },
  {
    title: "ADApt, equity by design",
    body: "Disabled guests and the families with them get the day they deserve. Equity is designed in.",
    bar: "bg-signal",
    span: "md:col-span-2",
  },
];

const pillars = [
  {
    index: "01",
    title: "Knowledge",
    body: "Ordino was founded by industry experts with four decades of experience in virtual queuing. The platform is built around your business, your guests, and the pain points that show up across the industry — including what every demographic in the park actually needs.",
  },
  {
    index: "02",
    title: "Value",
    body: "Value shows up as incremental revenue, guest satisfaction and loyalty, and as operational benefit from the tools and integrations. The commercial model is modern SaaS: the features you use, without hidden extras.",
  },
  {
    index: "03",
    title: "Partnership",
    body: "Ordino stays focused on virtual queuing. An API-first model sits inside your operational ecosystem instead of duplicating it, and a real-time data feed is there when the decision cannot wait.",
  },
];

const modes = [
  {
    name: "Parallel",
    aside: "Wait out of line",
    color: "bg-plum-deep",
    body: "Guests reserve a return window and leave the physical queue. The day stays theirs. The line stops being the itinerary.",
  },
  {
    name: "Premium",
    aside: "Front of line",
    color: "bg-amber text-ink",
    ink: true,
    body: "A flexible package model for premium access. Incremental revenue and the day-ticket value proposition are modelled together, not traded off in the dark.",
  },
  {
    name: "ADApt",
    aside: "Equity by design",
    color: "bg-magenta",
    body: "Accessibility is part of the reservation, for the guest and the family with them. It is not a side door added after the product was finished.",
  },
];

const venues = [
  {
    name: "Theme parks",
    summary: "Scalable, robust options for every operator and every guest.",
    points: ["API-first", "Parallel queuing", "Premium options", "Disabled-friendly", "Real-time data stream"],
    panel: "bg-plum-deep text-white",
  },
  {
    name: "Water parks",
    summary: "Short seasons and tight margins need focused, high-value tools.",
    points: ["Low-touch onboarding", "Wearable-first", "Kiosk", "Parallel queuing", "Premium options"],
    panel: "bg-signal text-white",
  },
  {
    name: "Sports and cultural",
    summary: "Precision capacity management, from a single line to a complex venue.",
    points: ["Self-service", "Free at point of use", "Premium options", "Single lines to complex venues"],
    panel: "bg-amber text-ink",
  },
];

const day = [
  {
    n: "01",
    title: "Reserve",
    body: "The guest chooses the experience and a return window. Parallel, premium or ADApt — the mode fits the person, not the other way round.",
  },
  {
    n: "02",
    title: "Roam",
    body: "They leave the line. Retail, food and the rest of the park get the time a physical queue used to take.",
  },
  {
    n: "03",
    title: "Return",
    body: "They come back inside the window. The promise of the day ticket stays intact, including for guests who need ADApt.",
  },
  {
    n: "04",
    title: "See it live",
    body: "Capacity and the data feed update in real time, into the CRM, CDP or middleware you already use.",
  },
];

const amberLink = cn(
  buttonVariants({ size: "lg" }),
  "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-[#f0a428]",
);
const ghostLink = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-11 rounded-full border-ink/15 bg-white px-5 text-[15px] font-bold text-ink hover:bg-white",
);

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="brand-gradient absolute inset-x-0 top-0 h-1.5" aria-hidden />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 md:grid-cols-[1.15fr_0.85fr] md:pt-20">
          <div>
            <p className="text-sm font-bold tracking-wide text-plum">
              Virtual queuing for attractions
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-medium leading-[1.05] text-ink sm:text-6xl">
              We built virtual queuing. Now we have reimagined it.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#333]">
              Decades of technical know-how, taken back to first principles, after
              listening to guests and operators. Proprietary algorithms, a current
              stack, and integration treated as part of the design from the start.
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-plum-dark">
              Complex made simple
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#demo" className={amberLink}>
                Book a demo
              </Link>
              <Link href="/pricing" className={ghostLink}>
                The commercial model
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div
              className="absolute inset-8 rounded-full bg-[radial-gradient(circle,#ffbc7d_0%,#dc237c55_42%,transparent_70%)] blur-2xl"
              aria-hidden
            />
            <Image
              src="/brand/orb.png"
              alt=""
              width={192}
              height={192}
              className="orb-float relative mx-auto h-56 w-56 sm:h-72 sm:w-72"
            />
            <ul className="relative mt-6 flex flex-wrap justify-center gap-2">
              {["Parallel", "Premium", "ADApt"].map((mode) => (
                <li
                  key={mode}
                  className="rounded-full border border-white bg-white/90 px-4 py-2 text-sm font-bold text-ink shadow-sm"
                >
                  {mode}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="day" className="scroll-mt-20 px-5 pb-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-border bg-white">
          <div className="flex flex-col gap-2 border-b border-border px-6 py-6 md:flex-row md:items-end md:justify-between md:px-8">
            <div>
              <p className="text-sm font-bold text-plum">The guest day</p>
              <h2 className="mt-1 text-3xl font-medium text-ink">
                Better flow. Better engagement. Better business.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Guests in charge of their own itinerary. Operators with a day they can
              actually run.
            </p>
          </div>
          <ol className="grid md:grid-cols-4">
            {day.map((step, index) => (
              <li
                key={step.n}
                className={cn(
                  "px-6 py-6 md:px-7",
                  index > 0 && "border-t border-border md:border-t-0 md:border-l",
                )}
              >
                <span className="text-sm font-black text-amber">{step.n}</span>
                <h3 className="mt-2 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#333]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-plum">What changes</p>
          <h2 className="mt-2 text-3xl font-medium text-ink md:text-4xl">
            Five outcomes operators can point at.
          </h2>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-6">
          {outcomes.map((item) => (
            <li
              key={item.title}
              className={cn(
                "overflow-hidden rounded-3xl border border-border bg-white",
                item.span,
              )}
            >
              <div className={cn("h-1.5", item.bar)} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#333]">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="why" className="scroll-mt-20 border-y border-border bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
          <div>
            <p className="text-sm font-bold text-plum">Why Ordino</p>
            <h2 className="mt-2 text-3xl font-medium leading-tight text-ink md:text-4xl">
              Four decades in the queue. One speciality.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#333]">
              Ordino. Moving experiences. We know how queues work, and we stayed
              with that problem until the product was simple enough to live inside
              the operation you already run.
            </p>
          </div>
          <ol className="grid gap-8">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="pt-1 text-sm font-black text-plum">{pillar.index}</span>
                <div>
                  <h3 className="text-2xl font-bold text-plum-deep">{pillar.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#333]">
                    {pillar.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="modes" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-plum">Modes</p>
          <h2 className="mt-2 text-3xl font-medium text-ink md:text-4xl">
            One reservation system. Three ways through the day.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#333]">
            Parallel, premium and disabled-friendly access sit in the same product,
            so each guest can be offered a day that fits them.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {modes.map((mode) => (
            <li key={mode.name} className="overflow-hidden rounded-3xl border border-border bg-white">
              <div className={cn("px-6 py-5", mode.color, !mode.ink && "text-white")}>
                <h3 className="text-2xl font-bold">{mode.name}</h3>
                <p className={cn("text-sm font-semibold", mode.ink ? "text-ink/80" : "text-white/85")}>
                  {mode.aside}
                </p>
              </div>
              <p className="p-6 text-sm leading-relaxed text-[#333]">{mode.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="venues" className="scroll-mt-20 border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-plum">Venues</p>
            <h2 className="mt-2 text-3xl font-medium text-ink md:text-4xl">
              Theme parks, water parks, sports and culture.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#333]">
              Ordino stays laser-focused on virtual queuing, and that is what keeps
              the ecosystem simpler. Ecommerce, the mobile app and park operations
              connect out of the box. Data streams into your CRM, CDP or middleware
              in real time.
            </p>
          </div>
          <div className="mt-8 grid gap-4">
            {venues.map((venue) => (
              <article
                key={venue.name}
                className="grid overflow-hidden rounded-3xl border border-border md:grid-cols-[240px_1fr]"
              >
                <div className={cn("flex items-end px-6 py-8", venue.panel)}>
                  <h3 className="text-2xl font-bold">{venue.name}</h3>
                </div>
                <div className="bg-paper px-6 py-6">
                  <p className="text-base text-[#333]">{venue.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {venue.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-2">
        <Link
          href="/pricing"
          className="group rounded-[28px] border border-border bg-white p-7 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <p className="text-sm font-bold text-plum">Pricing</p>
          <h2 className="mt-2 text-3xl font-medium text-ink">
            No revenue share. No surprises.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#333]">
            A SaaS agreement sized to the venue. Every feature you switch on is part
            of the model, not a line item you discover later.
          </p>
          <span className="mt-6 inline-block text-sm font-bold text-plum-dark group-hover:underline">
            See how a proposal is built
          </span>
        </Link>
        <Link
          href="/developer"
          className="group rounded-[28px] border border-border bg-ink p-7 text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-amber/70"
        >
          <p className="text-sm font-bold text-peach">Developers</p>
          <h2 className="mt-2 text-3xl font-medium">
            API-first, beside the stack you have.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
            Ticketing, the app, kiosks, wearables, operations, CRM and CDP. Ordino
            is the queue, not a second guest system.
          </p>
          <span className="mt-6 inline-block text-sm font-bold text-amber group-hover:underline">
            Read the integration model
          </span>
        </Link>
      </section>

      <section id="demo" className="scroll-mt-20 brand-gradient">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
          <div className="text-white">
            <p className="text-sm font-bold text-white/80">Get in touch</p>
            <h2 className="mt-2 text-4xl font-medium leading-tight">
              Ordino. Moving experiences.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">
              Tell us the venue and what you want from the day — premium revenue,
              smoother flow, a fairer accessible experience, or a cleaner fit with
              the stack. We will reply from the same address.
            </p>
          </div>
          <div className="rounded-[28px] bg-paper p-5 sm:p-7">
            <DemoForm />
          </div>
        </div>
      </section>
    </>
  );
}
