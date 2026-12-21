import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DeckGlobe } from "@/components/deck";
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
      </section>

      <section className="border-y border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{pricing.table.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            {pricing.table.title}
          </h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card">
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

      <section className="border-y border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold text-eyebrow">{pricing.shapes.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-normal text-foreground md:text-5xl">
            {pricing.shapes.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {pricing.shapes.body}
          </p>
          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-12">
            <ol className="divide-y divide-border border-y border-border">
              {pricing.shapes.items.map((shape) => (
                <li key={shape.name} className="py-8">
                  <p className="text-sm font-bold tracking-[0.14em] text-amber">{shape.n}</p>
                  <h3 className="mt-2 text-2xl font-normal text-foreground">{shape.name}</h3>
                  <p className="text-sm font-semibold text-muted-foreground">{shape.aside}</p>
                  <p className="mt-3 max-w-[36rem] text-sm leading-relaxed text-muted-foreground">
                    {shape.body}
                  </p>
                </li>
              ))}
            </ol>
            <figure className="relative min-h-[22rem] overflow-hidden rounded-r-3xl lg:min-h-full">
              <Image
                src={pricing.shapes.image}
                alt={pricing.shapes.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 22rem"
                className="object-cover object-[center_42%] [mask-image:linear-gradient(to_right,transparent_0%,black_42%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_42%)]"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-band">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
          <div>
            <p className="text-sm font-bold text-eyebrow">{pricing.faq.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-normal text-foreground md:text-5xl">
              {pricing.faq.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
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
