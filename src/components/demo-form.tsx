"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { chrome } from "@/content/chrome";
import { contactEmail } from "@/lib/site";

const { demoForm } = chrome;
const topics = demoForm.topics;

type Field = "name" | "email" | "venue";
type Errors = Partial<Record<Field, string>>;

const fieldClass =
  "h-11 rounded-xl border-hairline bg-chip px-3 text-base text-foreground md:text-sm";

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
    if (name.length < 2) next.name = demoForm.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = demoForm.errors.email;
    }
    if (venue.length < 2) next.venue = demoForm.errors.venue;
    setErrors(next);
    setCopied(false);

    if (Object.keys(next).length > 0) {
      setNote(null);
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const lines = [
      `${demoForm.lineLabels.name}: ${name}`,
      `${demoForm.lineLabels.email}: ${email}`,
      `${demoForm.lineLabels.venue}: ${venue}`,
      role ? `${demoForm.lineLabels.role}: ${role}` : "",
      chosen.length ? `${demoForm.lineLabels.topics}: ${chosen.join(", ")}` : "",
      message ? `\n${message}` : "",
    ].filter(Boolean);
    const body = lines.join("\n");
    setNote(body);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      demoForm.subject(venue),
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
          <Label htmlFor="name">{demoForm.labels.name}</Label>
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
          <Label htmlFor="email">{demoForm.labels.email}</Label>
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
          <Label htmlFor="venue">{demoForm.labels.venue}</Label>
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
          <Label htmlFor="role">{demoForm.labels.role}</Label>
          <select
            id="role"
            name="role"
            defaultValue="operator"
            className="h-11 w-full rounded-xl border border-hairline bg-chip px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {demoForm.roles.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">{demoForm.labels.topics}</legend>
        <div className="flex flex-wrap gap-2 md:flex-nowrap">
          {topics.map(([value, label]) => (
            <label
              key={value}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-chip px-3 py-2 text-sm font-semibold has-checked:border-link has-checked:bg-raised"
            >
              <input type="checkbox" name="topic" value={value} className="accent-link" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="message">{demoForm.labels.message}</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder={demoForm.placeholders.message}
          className="min-h-28 rounded-xl border-hairline bg-chip px-3 py-2 text-base text-foreground md:text-sm"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          className="h-11 rounded-full bg-amber px-5 text-[15px] font-bold text-ink hover:bg-amber-hover"
        >
          {demoForm.submit}
        </Button>
        <p className="whitespace-pre-line text-sm text-muted-foreground">
          {demoForm.opensEmail(contactEmail)}
        </p>
      </div>
      {note ? (
        <div className="rounded-2xl border border-border bg-chip p-4" role="status">
          <p className="whitespace-pre-line font-bold text-foreground">{demoForm.noteReady}</p>
          <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {demoForm.noteHint(contactEmail)}
          </p>
          <pre className="mt-3 whitespace-pre-wrap text-sm text-foreground">{note}</pre>
          <Button type="button" variant="outline" className="mt-3 rounded-full" onClick={copyNote}>
            {copied ? demoForm.copied : demoForm.copy}
          </Button>
        </div>
      ) : null}
    </form>
  );
}
