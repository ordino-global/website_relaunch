export const developer = {
  metadata: {
    title: "Developers",
    description:
      "Build with Ordino platform — OpenAPI-first APIs, clear guides, and a sandbox you can exercise before go-live.",
  },
  hero: {
    eyebrow: "Developers",
    title: "Virtual queueing that works with your existing stack\nComplex made simple",
    body: "Ordino is your API-first platform for virtual queuing. AWS-hosted and globally scalable. Designed to integrate with your eCommerce, Mobile app, CRM and park operations systems out-of-the-box.",
  },
  build: {
    title: "Build with Ordino platform",
    body: [
      "OpenAPI-first APIs, clear guides, and a sandbox you can exercise before go-live.",
      "Web tools that help you visualise and test API behavior to accelerate your development.",
    ],
  },
  architecture: {
    title: "Architecture",
    body: "The Ordino platform is built on modern AWS primitives for global reach, elastic scale, and true multi-tenant isolation — so each park’s data stays separated without the baggage of legacy, single-tenant queue platforms.",
  },
  integrate: {
    title: "Integrate in days, not months",
    body: "Ordino platform is designed around a small set of clear integration points. Each one is a focused API surface with documented flows — not a custom project for every park.",
    points: [
      {
        title: "Guest apps",
        body: "Power your mobile web or native app: browse attractions, join virtual queues, manage reservations, and keep guests informed with live wait and status.",
      },
      {
        title: "E-commerce & ticketing",
        body: "Connect entitlements from your ticketing or online store so guests arrive with the right access — then let Ordino platform handle the park-day experience.",
      },
      {
        title: "Entitlements & access",
        body: "Use the entitlement model (including the entitlement picker patterns in our docs) to decide who can queue, reserve, or enter — without inventing park-specific rules in every client.",
      },
      {
        title: "Park operations",
        body: "Staff and ops tools call the same platform: configure queues, monitor load, and complete reservations at the attraction — web apps and handheld flows included.",
      },
      {
        title: "Sensors & telemetry",
        body: "Feed queue observations from sensors or ops devices so wait times stay accurate without manual updates alone.",
      },
      {
        title: "Real-time data stream",
        body: "We configure our data stream to target your endpoint in Mulesoft or other middleware/CRM/CDP so you can utilise our feeds for operational or marketing decision making.",
      },
      {
        title: "Simulation and testing",
        body: "We will build a simulation environment based on your park for guest behavioral simulation, e2e testing and load testing to assist you and your tech partners in validating the integration.",
      },
      {
        title: "Development tools",
        body: "We will share android and web apps during integration to aid your dev team in visualising API call in relation to guest and operations actions. Our Android Scanner app includes an SDK that you can use with your existing Android tools to accelerate integration.",
      },
    ],
  },
  cta: "Explore our documentation",
} as const;
