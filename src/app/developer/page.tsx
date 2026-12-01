import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { DeckBar, DeckGlobe } from "@/components/deck";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Developers",
  description:
    "Ordino is API-first virtual queuing. It sits beside ticketing, the guest app, park operations, CRM, CDP and middleware.",
};

const neighbours = [
  { name: "Ecommerce", detail: "Where the day is sold" },
  { name: "Mobile app", detail: "Where the guest already is" },
  { name: "Kiosk and wearable", detail: "For parks that do not live in an app" },
  { name: "Park operations", detail: "Capacity, holds, the live floor" },
  { name: "CRM and CDP", detail: "The guest record you already keep" },
  { name: "Middleware", detail: "The bus between them" },
];

const crosses = [
  {
    title: "Reservations",
    body: "A guest reference, an experience, a mode, a party size and a return window. The guest keeps one identity. Ordino does not mint a second one.",
  },
  {
    title: "Capacity",
    body: "What the attraction can take, and the wait-time model that has to stay honest against the day-ticket promise.",
  },
  {
    title: "Modes",
    body: "Parallel, premium and ADApt are values on the reservation. Accessibility travels with the party, including when the party needs to stay together.",
  },
  {
    title: "The onward feed",
    body: "State changes leave Ordino in real time for the CRM, CDP or middleware that has to act on them.",
  },
];

const reservation = `{
  "guestRef": "guest_1842",
  "experience": "rapids",
  "mode": "parallel",
  "party": 4,
  "accessibility": {
    "profile": "adapt",
    "partyTogether": true
  },
  "returnWindow": {
    "from": "14:10",
    "to": "14:25"
  }
}`;

const webhook = `{
  "type": "reservation.return_window_open",
  "reservationId": "res_91f",
  "experience": "rapids",
  "at": "2026-07-18T14:10:00+01:00"
}`;

export default function DeveloperPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DeckGlobe size="sm" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold tracking-wide text-peach">Developers</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-normal text-foreground md:text-6xl">
            The queue, inside the stack you already run.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Ordino is API-first middleware for virtual queuing. Ticketing, the app
            and park operations stay where they are. The guest journey stays in
            one place, across the systems your team already knows.
          </p>
        </div>
        <DeckBar />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-medium text-foreground">Where Ordino sits</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Partnership is the architecture. The speciality stays narrow so the
          integration can stay clean.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_220px_1fr] lg:items-center">
          <ul className="grid gap-3">
            {neighbours.slice(0, 3).map((item) => (
              <li key={item.name} className="rounded-2xl border border-white/10 bg-card px-5 py-4">
                <p className="font-bold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
          <div className="brand-gradient rounded-3xl px-5 py-8 text-center text-white">
            <p className="text-sm font-bold text-white/80">Middleware</p>
            <p className="mt-1 text-2xl font-bold">Ordino</p>
            <p className="mt-2 text-sm text-white/85">Reservations, capacity, the live feed</p>
          </div>
          <ul className="grid gap-3">
            {neighbours.slice(3).map((item) => (
              <li key={item.name} className="rounded-2xl border border-white/10 bg-card px-5 py-4">
                <p className="font-bold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-medium text-foreground">What crosses the boundary</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {crosses.map((item) => (
              <li key={item.title} className="rounded-3xl border border-white/10 bg-card p-6">
                <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-medium text-foreground">The shape of the model</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Illustrative only. The live contract, sandbox and credentials are
              issued when we onboard your stack. Nothing on this page is a
              production endpoint.
            </p>
          </div>
          <span className="rounded-full bg-amber px-3 py-1 text-xs font-black tracking-wide text-ink uppercase">
            Illustrative
          </span>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl border border-white/10 bg-ink text-white">
            <figcaption className="border-b border-white/10 px-5 py-3 text-sm font-bold text-peach">
              A reservation, as partners model it
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 text-sm leading-relaxed">
              <code>{reservation}</code>
            </pre>
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-white/10 bg-ink text-white">
            <figcaption className="border-b border-white/10 px-5 py-3 text-sm font-bold text-peach">
              A state change on the feed
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 text-sm leading-relaxed">
              <code>{webhook}</code>
            </pre>
          </figure>
        </div>
        <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-muted-foreground md:grid-cols-3">
          <li className="rounded-2xl border border-white/10 bg-card p-5">
            <span className="font-bold text-foreground">Retries are safe.</span> A repeated
            write must not create a second reservation for the same guest and window.
          </li>
          <li className="rounded-2xl border border-white/10 bg-card p-5">
            <span className="font-bold text-foreground">The feed is live.</span> Return
            windows and capacity changes are for the moment they happen, not a
            nightly file.
          </li>
          <li className="rounded-2xl border border-white/10 bg-card p-5">
            <span className="font-bold text-foreground">Access is a field.</span> ADApt is
            on the reservation, so an accessible party is not a parallel process in
            another tool.
          </li>
        </ul>
        <Link
          href="/#demo"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-[#f0a428]",
          )}
        >
          Talk to us about your stack
        </Link>
      </section>
    </>
  );
}
