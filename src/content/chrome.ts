export const nav = [
  { href: "/#day", label: "Platform" },
  { href: "/#venues", label: "Venues" },
  { href: "/#about", label: "About Ordino" },
  { href: "/pricing", label: "Pricing" },
  { href: "/developer", label: "Developers" },
] as const;

export const chrome = {
  brand: "Ordino",
  bookDemo: "See a live demo",
  openMenu: "Open menu",
  skipToContent: "Skip to content",
  privacyNav: "Privacy",
  footerBlurb:
    "Virtual Queueing for theme parks, water parks and cultural attractions. Complex made simple.",
  companyNoPrefix: "Company No.",
  notFound: {
    code: "404",
    title: "That page is not on the map.",
    body: "The address does not match a page on this site. The day, the commercial model and the integration notes are all still here.",
    home: "Back to Ordino",
    developers: "Developers",
  },
  demoForm: {
    labels: {
      name: "Name",
      email: "Email",
      venue: "Venue",
      role: "Role",
      topics: "What should we talk about?",
      message: "Note",
    },
    roles: [
      { value: "operator", label: "Operator" },
      { value: "commercial", label: "Commercial" },
      { value: "technology", label: "Technology" },
      { value: "other", label: "Something else" },
    ],
    topics: [
      ["revenue", "Premium revenue"],
      ["flow", "Guest flow"],
      ["access", "Accessibility"],
      ["integration", "Integration"],
    ] as const,
    placeholders: {
      message: "Season length, gates, or the system Ordino would sit beside.",
    },
    errors: {
      name: "Add your name.",
      email: "Use a work email we can reply to.",
      venue: "Tell us the venue.",
    },
    submit: "Email Ordino",
    opensEmail: (email: string) =>
      `Opens an email to ${email}. This page does not store the note.`,
    subject: (venue: string) => `Ordino demo — ${venue}`,
    noteReady: "Your note is ready.",
    noteHint: (email: string) =>
      `Your email app should open with this addressed to ${email}. If it does not, copy the note and send it yourself.`,
    copy: "Copy note",
    copied: "Copied",
    lineLabels: {
      name: "Name",
      email: "Email",
      venue: "Venue",
      role: "Role",
      topics: "Talk about",
    },
  },
  metadata: {
    title: {
      default: "Ordino | Virtual Queueing for theme parks and attractions",
      template: "%s · Ordino",
    },
    description:
      "Ordino delivers Virtual Queueing and capacity management for theme parks, water parks and cultural attractions. Complex made simple.",
    openGraph: {
      title: "Ordino | Virtual Queueing for theme parks and attractions",
      description:
        "Virtual Queueing and capacity management for attractions. Better flow, better engagement, better business.",
      siteName: "Ordino",
    },
  },
} as const;
