import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { DeckGlobe } from "@/components/deck";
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
          <p className="whitespace-pre-line text-sm font-bold tracking-wide text-eyebrow">{developer.hero.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl whitespace-pre-line text-4xl leading-[1.05] font-normal text-foreground md:text-6xl">
            {developer.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
            {developer.hero.body}
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-band">
        <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 md:py-16">
          <div>
            <h2 className="whitespace-pre-line text-2xl font-medium text-amber md:text-3xl">{developer.build.title}</h2>
            <div className="mt-3 max-w-3xl space-y-3 text-base leading-relaxed text-muted-foreground">
              {developer.build.body.map((paragraph) => (
                <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="whitespace-pre-line text-2xl font-medium text-amber md:text-3xl">
              {developer.architecture.title}
            </h2>
            <p className="mt-3 max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted-foreground">
              {developer.architecture.body}
            </p>
          </div>

          <div>
            <h2 className="whitespace-pre-line text-2xl font-medium text-amber md:text-3xl">{developer.integrate.title}</h2>
            <p className="mt-3 max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted-foreground">
              {developer.integrate.body}
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {developer.integrate.points.map((point) => (
                <li key={point.title} className="rounded-3xl border border-border bg-card p-6">
                  <h3 className="whitespace-pre-line text-xl font-bold text-amber">{point.title}</h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/#demo"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover",
            )}
          >
            {developer.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
