import type { Metadata } from "next";
import { privacy } from "@/content/privacy";

export const metadata: Metadata = {
  title: privacy.metadata.title,
  description: privacy.metadata.description,
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="whitespace-pre-line text-sm font-bold text-eyebrow">{privacy.eyebrow}</p>
      <h1 className="mt-2 whitespace-pre-line text-4xl font-medium text-foreground">{privacy.title}</h1>
      <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{privacy.updated}</p>
      <div className="mt-10 space-y-8">
        {privacy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="whitespace-pre-line text-xl font-bold text-foreground">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
