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
    body: [
      "Ordino balances the competing demands of maximising premium revenue with the need to preserve and build NPS and repeat business. We account for every guest persona to manage your venue capacity holistically with our unique proprietary capabilities.",
    ],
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
    eyebrow: "Guest experience",
    title: ["One day, three experiences"],
    body: [
      "Ordino is designed to provide an intuitive and compelling digital experience that enhances the guest day, whether they want to explore while they wait out of line, maximise their thrill levels or benefit from an equitable family day out.",
    ],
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
        body: "Disabled guests and their carers get a day that was designed for them through our parnerships with industry leading accesibility credentialling and advisory groups.  More equity and more fun, leaving your team to help those that need it most.",
      },
    ],
  },
  venues: {
    eyebrow: "Who we work with",
    title: "Theme parks, water parks and cultural attractions",
    body: [
      "Your guests get the experience they expect, and get the time back to explore, spend and make memories. Ordino scales effortlessly from a single tightly managed Gallery exhibition to a multi-million guest Theme Park.",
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
        summary: "From venues with a single line to complex capacity management solutions.",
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
        body: "Our partnership approach allows Ordino to be laser-focused on our speciality - Virtual Queuing.\n\nOur API-first model ensures interoperability with your operational ecosystem eradicating duplication in your tech stack and guest journey, reducing friction and overhead.\n\nOur real time data feed enables you to make better decisions when it matters most.",
      },
    ],
  },
  cards: {
    pricing: {
      eyebrow: "Pricing",
      title: "No revenue share",
      titleLine2: "No surprises",
      body: "Ordino works best when you use everything in the toolkit so we don't charge feature by feature. Our modern SaaS agreement is built to scale with your venue. You know the costs up front and we don't charge you more for succeeding.",
      cta: "See how a proposal is built",
    },
  },
  demo: {
    eyebrow: "Get in touch",
    title: "Let's talk",
    body: "Let's talk about your venue and what you want from the day - more accurate wait time modelling, premium revenue, smoother operations, equitable accessibility.\n\nWe reply from the same address.",
  },
} as const;
