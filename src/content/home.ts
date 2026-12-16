export const home = {
  hero: {
    imageAlt:
      "Guests on a theme park balcony watch a roller coaster, two of them holding up their phones.",
    eyebrow: "Ordino Park Platform",
    title: "We built virtual queuing.",
    titleLine2: "Now we have reimagined it.",
    body: [
      "Nobody came to spend the day in line...",
      "Game-changing virtual queuing from the people who built the industry standard, priced so you are never charged more for using it more.",
    ],
    commercialCta: "The commercial model",
  },
  day: {
    eyebrow: "Why Ordino Park Platform",
    title: "Complex made simple",
    points: [
      {
        n: "01",
        body: "Enhance and fine tune your premium revenue with Ordino’s flexible package model",
      },
      {
        n: "02",
        body: "Balance premium revenue with NPS and day ticket value prop with Ordino’s unique wait time modelling"
      },
      {
        n: "03",
        body: "Take guests out of line to maximise per cap spend and fix operational challenges with Ordino’s virtual queue options",
      },
      {
        n: "04",
        body: "Give your disabled guests and families the experience they deserve with Ordino’s ADApt – equity by design",
      },
      {
        n: "05",
        body: "Leverage investment in your existing tech stack for a seamless guest experience with Ordino’s partner-first approach",
      },
    ],
  },
  modes: {
    eyebrow: "Guest Experience",
    title: ["One day, three experiences"],
    image: "/photos/guest-experience.jpg",
    imageAlt:
      "A hand holds a phone up to photograph a Ferris wheel at sunset.",
    items: [
      {
        n: "01",
        name: "Parallel",
        aside: "Wait out of line",
        body: "Guests reserve and wait while they explore the park. Maybe wait physically for another ride, take in a show, shop and eat or just hang out.",
      },
      {
        n: "02",
        name: "Premium",
        aside: "Front of line",
        body: "A flexible package model for premium access enables us to create experiences that your guests will value, from single access, though bundles to all-you-can-ride passes.  Tailored offerings to match your guest demographics and behaviors. ",
      },
      {
        n: "03",
        name: "ADApt",
        aside: "Equity by design",
        body: "Disabled guests and their carers get a da that was designed for them through our parnerships with industry leading accesibility credentialling and advisory goups.  More equity and more fun, leaving your team to help those that need it most.",
      },
    ],
  },
  venues: {
    eyebrow: "Who we work with",
    title: "Theme parks, water parks and cultural attractions",
    body: [
      "Ordino stays laser-focussed on virtual queuing, and works side-by-side with your existing tech providers. Your Ecommerce, mobile app and operations tooling connect out of the box. Data streams into your CRM, CDP or middleware in real time.",
      "Your guests get the experience they expect, and get the time back to explore, spend and make memories.",
    ],
    items:[
      {
        name: "Theme parks",
        summary: "Scalable options for every operator and every guest.",
        image: "/photos/venue-theme-parks.jpg",
        imageAlt:
          "An older couple laugh together on a theme park ride at dusk, with carnival lights behind them.",
        points: ["API-first", "Parallel queuing", "Premium", "ADApt", "Real-time feed"],
      },
      {
        name: "Water parks",
        summary: "Short seasons and tight margins, with a light touch.",
        image: "/photos/venue-water-parks.jpg",
        imageAlt:
          "A guest rides a yellow inflatable tube down an open flume water slide among palm trees.",
        points: ["Low-touch onboarding", "Wearable-first", "Kiosk", "Parallel", "Premium"],
      },
      {
        name: "Cultural attractions",
        summary: "From a single line to a complex venue.",
        image: "/photos/venue-sports-cultural.jpg",
        imageAlt:
          "Visitors fill a grand museum hall beneath a suspended whale skeleton and vaulted arches.",
        points: ["Self-service", "Free at point of use", "Premium", "Simple to complex"],
      },
    ],
  },
  about: {
    eyebrow: "About Ordino",
    title: "What makes us tick",
    items: [
      {
        icon: "atom",
        title: "Knowledge",
        body: "Ordino was founded by industry experts with four decades of experience in Virtual Queuing technology.\n\nOur solutions are created with a deep understanding of your business, your treasured guests and industry-wide pain points.\n\nWe understand the needs and wants of every demographic in your park so together we can make queuing products more widely accessible.",
      },
      {
        icon: "dollar",
        title: "Value",
        body: "We create value in your business through incremental revenue, increased guest satisfaction and loyalty.\n\nWe understand the operational benefits that you gain from our advanced tools and integrations.\n\nOur modern SAAS commercial models empower you to maximise the benefit from every feature and function without hidden extras.",
      },
      {
        icon: "handshake",
        title: "Partnership",
        body: "Our partnership approach allows Ordino to be hyper-focused on our speciality - Virtual Queuing.\n\nOur API-first model ensures interoperability with your operational ecosystem eradicating duplication in your tech stack and guest journey, reducing friction and overhead.\n\nOur real time data feed enables you to make better decisions when it matters most.",
      },
    ],
  },
  cards: {
    pricing: {
      eyebrow: "Pricing",
      title: "No revenue share. No surprises.",
      body: "A SaaS agreement sized to the venue. The features you switch on are part of the model.",
      cta: "See how a proposal is built",
    },
  },
  demo: {
    eyebrow: "Get in touch",
    title: "Ordino. Moving experiences.",
    body: "Tell us the venue and what you want from the day — premium revenue, smoother flow, a fairer accessible experience, or a cleaner fit with the stack. We reply from the same address.",
  },
} as const;
