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
import { pricing } from "@/content/pricing";

export const metadata: Metadata = {
  title: pricing.metadata.title,
  description: pricing.metadata.description,
};

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DeckGlobe size="sm" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold tracking-wide text-eyebrow">{pricing.hero.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-normal text-foreground md:text-6xl">
            {pricing.hero.title}
            <span className="mt-1 block">{pricing.hero.titleLine2}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {pricing.hero.body}
          </p>
        </div>
        <DeckBar />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-medium text-foreground">{pricing.shapes.title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {pricing.shapes.body}
        </p>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {pricing.shapes.items.map((shape) => (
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
          <h2 className="text-2xl font-medium text-foreground">{pricing.table.title}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr className="text-eyebrow">
                  {pricing.table.headers.map((header) => (
                    <th
                      key={header}
                      className={cn(
                        "border-b border-border bg-card py-3 font-bold",
                        header === "Capability" ? "pr-4" : "px-4",
                      )}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={cn(
                          "border-b border-border py-3 align-top",
                          index === 0 ? "pr-4 font-semibold text-foreground" : "px-4 text-muted-foreground",
                          cell === pricing.table.highlight && "font-bold text-eyebrow",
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
        <h2 className="text-2xl font-medium text-foreground">{pricing.steps.title}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {pricing.steps.items.map((step) => (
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
            <h2 className="text-2xl font-medium text-foreground">{pricing.faq.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {pricing.faq.body}
            </p>
            <Link
              href="/#demo"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
              )}
            >
              {pricing.faq.cta}
            </Link>
          </div>
          <Accordion className="divide-y divide-border">
            {pricing.faq.items.map((faq) => (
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
