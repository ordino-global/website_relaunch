import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DeckBar, DeckGlobe } from "@/components/deck";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Ordino is a SaaS agreement with no revenue share and no surprise extras. Proposals are built around the venue, the season and the stack.",
};

const shapes = [
  {
    name: "Seasonal",
    fit: "Water parks",
    body: "A short season and a tight margin. Onboarding stays low-touch, with wearable-first and kiosk access beside parallel and premium modes.",
    accent: "bg-signal",
  },
  {
    name: "Estate",
    fit: "Theme parks",
    body: "A full guest day across a larger estate. Parallel, premium and ADApt run together, with a real-time feed into the systems that already run the park.",
    accent: "bg-plum-deep",
  },
  {
    name: "Event",
    fit: "Sports and cultural venues",
    body: "From a single line to a complex venue. Self-service access, free at the point of use where that is the offer, and premium where it earns its place.",
    accent: "bg-amber",
  },
];

const rows = [
  ["Parallel queue", "Included", "Included", "Included"],
  ["Premium access", "Included", "Included", "Included"],
  ["ADApt", "Included", "Included", "Included"],
  ["Real-time data feed", "Included", "Included", "Included"],
  ["API into your stack", "Included", "Included", "Included"],
  ["Wearable and kiosk", "Built for this", "Available", "Available"],
  ["Low-touch onboarding", "Built for this", "Scoped with you", "Scoped with you"],
  ["Free at point of use", "Available", "Available", "Built for this"],
  ["Single line to complex venues", "Available", "Available", "Built for this"],
];

const steps = [
  {
    n: "01",
    title: "The venue",
    body: "Gates, attractions, season length and the mix of day tickets. A ninety-day water park and a multi-gate estate are not priced as if they were the same place.",
  },
  {
    n: "02",
    title: "The channels",
    body: "App, kiosk, wearable, ecommerce. Ordino uses the guest surfaces you already have.",
  },
  {
    n: "03",
    title: "The modes",
    body: "Parallel, premium, ADApt, or the combination the day actually needs. Switching one on is not a surprise extra.",
  },
  {
    n: "04",
    title: "The neighbours",
    body: "Ticketing, park operations, CRM, CDP, middleware. The proposal names the systems Ordino has to sit beside.",
  },
];

const faqs = [
  {
    q: "Do you take a revenue share?",
    a: "No. Ordino is a SaaS agreement. We do not take a cut of ticket, retail or premium spend.",
  },
  {
    q: "Why is there no rate card?",
    a: "A public price would pretend every venue is the same size. We agree a fee for the estate in front of us, and we say what is included before you sign.",
  },
  {
    q: "Are features sold as add-ons?",
    a: "The commercial model is built so you can use the features and functions without hidden extras. ADApt, parallel and premium are part of the platform, not a menu you discover after go-live.",
  },
  {
    q: "What do we need in place first?",
    a: "A way to sell or recognise the guest — ecommerce, an app, a kiosk or a wearable — and an operations view you trust. We fit that stack. We do not ask you to replace it.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DeckGlobe size="sm" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold tracking-wide text-eyebrow">Pricing</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-normal text-foreground md:text-6xl">
            No revenue share. No surprises.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A modern SaaS agreement. You pay for the platform, you keep the guest
            spend, and the features you switch on are part of the model.
          </p>
        </div>
        <DeckBar />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-medium text-foreground">Three shapes. One product.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          These are how we talk about a venue, not three locked packages. The
          platform is the same. The emphasis follows the operation.
        </p>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {shapes.map((shape) => (
            <li key={shape.name} className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className={cn("h-2", shape.accent)} />
              <div className="p-6">
                <p className="text-sm font-bold text-eyebrow">{shape.fit}</p>
                <h3 className="mt-1 text-2xl font-bold text-foreground">{shape.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{shape.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-medium text-foreground">What the agreement covers</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr className="text-eyebrow">
                  <th className="border-b border-border bg-card py-3 pr-4 font-bold">Capability</th>
                  <th className="border-b border-border bg-card px-4 py-3 font-bold">Seasonal</th>
                  <th className="border-b border-border bg-card px-4 py-3 font-bold">Estate</th>
                  <th className="border-b border-border bg-card px-4 py-3 font-bold">Event</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={cn(
                          "border-b border-border py-3 align-top",
                          index === 0 ? "pr-4 font-semibold text-foreground" : "px-4 text-muted-foreground",
                          cell === "Built for this" && "font-bold text-eyebrow",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-medium text-foreground">How a proposal is built</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {steps.map((step) => (
            <li key={step.n} className="rounded-3xl border border-border bg-card p-6">
              <span className="text-sm font-black text-amber">{step.n}</span>
              <h3 className="mt-2 text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-medium text-foreground">Questions we get first</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              If the answer you need is a number for your venue, that belongs in a
              proposal, not on a public card.
            </p>
            <Link
              href="/#demo"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
              )}
            >
              Request a proposal
            </Link>
          </div>
          <Accordion className="divide-y divide-border">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="py-4 text-base font-bold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
