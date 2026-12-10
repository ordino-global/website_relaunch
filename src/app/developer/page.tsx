import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { DeckBar, DeckGlobe } from "@/components/deck";
import { buttonVariants } from "@/components/ui/button";
import { developer } from "@/content/developer";

export const metadata: Metadata = {
  title: developer.metadata.title,
  description: developer.metadata.description,
};

export default function DeveloperPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DeckGlobe size="sm" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-bold tracking-wide text-eyebrow">{developer.hero.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-normal text-foreground md:text-6xl">
            {developer.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {developer.hero.body}
          </p>
        </div>
        <DeckBar />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-medium text-foreground">{developer.sits.title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {developer.sits.body}
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_220px_1fr] lg:items-center">
          <ul className="grid gap-3">
            {developer.sits.neighbours.slice(0, 3).map((item) => (
              <li key={item.name} className="rounded-2xl border border-border bg-card px-5 py-4">
                <p className="font-bold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
          <div className="brand-gradient rounded-3xl px-5 py-8 text-center text-white">
            <p className="text-sm font-bold text-white/80">{developer.sits.hubEyebrow}</p>
            <p className="mt-1 text-2xl font-bold">{developer.sits.hubTitle}</p>
            <p className="mt-2 text-sm text-white/85">{developer.sits.hubBody}</p>
          </div>
          <ul className="grid gap-3">
            {developer.sits.neighbours.slice(3).map((item) => (
              <li key={item.name} className="rounded-2xl border border-border bg-card px-5 py-4">
                <p className="font-bold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-band">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-medium text-foreground">{developer.crosses.title}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {developer.crosses.items.map((item) => (
              <li key={item.title} className="rounded-3xl border border-border bg-card p-6">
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
            <h2 className="text-2xl font-medium text-foreground">{developer.model.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {developer.model.body}
            </p>
          </div>
          <span className="rounded-full bg-amber px-3 py-1 text-xs font-black tracking-wide text-ink uppercase">
            {developer.model.badge}
          </span>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl border border-border bg-ink text-white">
            <figcaption className="border-b border-border px-5 py-3 text-sm font-bold text-eyebrow">
              {developer.model.reservationCaption}
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 text-sm leading-relaxed">
              <code>{developer.model.reservation}</code>
            </pre>
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-border bg-ink text-white">
            <figcaption className="border-b border-border px-5 py-3 text-sm font-bold text-eyebrow">
              {developer.model.webhookCaption}
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 text-sm leading-relaxed">
              <code>{developer.model.webhook}</code>
            </pre>
          </figure>
        </div>
        <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-muted-foreground md:grid-cols-3">
          {developer.model.notes.map((note) => (
            <li key={note.title} className="rounded-2xl border border-border bg-card p-5">
              <span className="font-bold text-foreground">{note.title}</span> {note.body}
            </li>
          ))}
        </ul>
        <Link
          href="/#demo"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
          )}
        >
          {developer.model.cta}
        </Link>
      </section>
    </>
  );
}
