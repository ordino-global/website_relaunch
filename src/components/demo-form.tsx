"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactEmail } from "@/lib/site";

const topics = [
  ["revenue", "Premium revenue"],
  ["flow", "Guest flow"],
  ["access", "Accessibility"],
  ["integration", "Integration"],
] as const;

type Field = "name" | "email" | "venue";
type Errors = Partial<Record<Field, string>>;

const fieldClass =
  "h-11 rounded-xl border-white/15 bg-white/5 px-3 text-base text-foreground md:text-sm";

export function DemoForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const venue = String(data.get("venue") || "").trim();
    const role = String(data.get("role") || "").trim();
    const message = String(data.get("message") || "").trim();
    const chosen = topics
      .filter(([value]) => data.getAll("topic").includes(value))
      .map(([, label]) => label);

    const next: Errors = {};
    if (name.length < 2) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Use a work email we can reply to.";
    }
    if (venue.length < 2) next.venue = "Tell us the venue.";
    setErrors(next);
    setCopied(false);

    if (Object.keys(next).length > 0) {
      setNote(null);
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Venue: ${venue}`,
      role ? `Role: ${role}` : "",
      chosen.length ? `Talk about: ${chosen.join(", ")}` : "",
      message ? `\n${message}` : "",
    ].filter(Boolean);
    const body = lines.join("\n");
    setNote(body);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Ordino demo — ${venue}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  async function copyNote() {
    if (!note) return;
    try {
      await navigator.clipboard.writeText(`To: ${contactEmail}\n\n${note}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="name-error" className="text-sm text-signal">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-signal">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="venue">Venue</Label>
          <Input
            id="venue"
            name="venue"
            autoComplete="organization"
            aria-invalid={errors.venue ? true : undefined}
            aria-describedby={errors.venue ? "venue-error" : undefined}
            className={fieldClass}
          />
          {errors.venue ? (
            <p id="venue-error" className="text-sm text-signal">
              {errors.venue}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="role">Role</Label>
          <select
            id="role"
            name="role"
            defaultValue="operator"
            className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="operator">Operator</option>
            <option value="commercial">Commercial</option>
            <option value="technology">Technology</option>
            <option value="other">Something else</option>
          </select>
        </div>
      </div>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">What should we talk about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map(([value, label]) => (
            <label
              key={value}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold has-checked:border-peach has-checked:bg-white/10"
            >
              <input type="checkbox" name="topic" value={value} className="accent-plum" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="message">Note</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Season length, gates, or the system Ordino would sit beside."
          className="min-h-28 rounded-xl border-white/15 bg-white/5 px-3 py-2 text-base text-foreground md:text-sm"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          className="h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-[#f0a428]"
        >
          Email Ordino
        </Button>
        <p className="text-sm text-muted-foreground">
          Opens an email to {contactEmail}. This page does not store the note.
        </p>
      </div>
      {note ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4" role="status">
          <p className="font-bold text-foreground">Your note is ready.</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Your email app should open with this addressed to {contactEmail}. If it
            does not, copy the note and send it yourself.
          </p>
          <pre className="mt-3 whitespace-pre-wrap text-sm text-foreground">{note}</pre>
          <Button type="button" variant="outline" className="mt-3 rounded-full" onClick={copyNote}>
            {copied ? "Copied" : "Copy note"}
          </Button>
        </div>
      ) : null}
    </form>
  );
}
