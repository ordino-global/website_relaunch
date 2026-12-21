export const pricing = {
  metadata: {
    title: "Pricing",
    description:
      "Ordino is a SaaS agreement with no revenue share and no surprise extras. Proposals are built around the venue, the season and the stack.",
  },
  hero: {
    eyebrow: "Pricing",
    title: "No revenue share.",
    titleLine2: "No surprises.",
    body: "A modern SaaS agreement. You pay for the platform, you keep the guest spend, and the features you switch on are part of the model.",
  },
  shapes: {
    title: "Three shapes. One product.",
    body: "These are how we talk about a venue, not three locked packages. The platform is the same. The emphasis follows the operation.",
    items: [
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
    ],
  },
  table: {
    title: "What the agreement covers",
    headers: ["Capability", "Seasonal", "Estate", "Event"],
    rows: [
      ["Parallel queue", "Included", "Included", "Included"],
      ["Premium access", "Included", "Included", "Included"],
      ["ADApt", "Included", "Included", "Included"],
      ["Real-time data feed", "Included", "Included", "Included"],
      ["API into your stack", "Included", "Included", "Included"],
      ["Wearable and kiosk", "Built for this", "Available", "Available"],
      ["Low-touch onboarding", "Built for this", "Scoped with you", "Scoped with you"],
      ["Free at point of use", "Available", "Available", "Built for this"],
      ["Single line to complex venues", "Available", "Available", "Built for this"],
    ],
    highlight: "Built for this",
  },
  steps: {
    title: "How a proposal is built",
    items: [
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
    ],
  },
  faq: {
    title: "Questions we get first",
    body: "If the answer you need is a number for your venue, that belongs in a proposal, not on a public card.",
    cta: "Request a proposal",
    items: [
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
    ],
  },
} as const;
