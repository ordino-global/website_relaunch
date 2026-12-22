export const pricing = {
  metadata: {
    title: "Pricing",
    description:
      "Ordino is a SaaS agreement with no revenue share and no surprise extras. Proposals are built around the venue, the season and the stack.",
  },
  hero: {
    eyebrow: "Pricing",
    title: "No revenue share",
    titleLine2: "No surprises",
    body: "Ordino works best when you use everything in the toolkit so we don't charge feature by feature. Our modern SaaS agreement is built to scale with your venue. You know the costs up front and we don't charge you more for succeeding.",
  },
  shapes: {
    eyebrow: "How we price a venue",
    title: "One product, many shapes",
    body: "We consier a range of metrics, not locked-down packages. The platform is the same. The emphasis follows the operation and we always want you to get the most out of Ordino.\n\nWe will build a detailed simulation of your venue so we can agree the best mix of packages and configurations so as many guests as possible can benefit and there are no unwelcome surprises.",
    image: "/photos/venue-theme-parks.jpg",
    imageAlt:
      "An older couple laugh together on a theme park ride at dusk, with carnival lights behind them.",
    items: [
      {
        n: "01",
        name: "Theme parks",
        aside: "High volume and longer seasons",
        body: "A full guest day across a larger estate. A full range of integrations with eCommerce, Mobile, CRM, Operations systems.  Parallel, premium and ADApt run together for a full range of experience options. Expect pricing to scale with venue attendance so you aren't penalised for maximising your usage.",
      },
      {
        n: "02",
        name: "Water parks",
        aside: "Shorter seasons and wearable options",
        body: "A short season and a tight margin demand focussed solutions at a realistic price point. A full range of integrations included as required.  Onboarding stays low-touch, with wearable-first and kiosk access to deliver parallel and premium packages.",
      },
      {
        n: "03",
        name: "Cultural venues",
        aside: "Continuous or seasonal high value events and exhibits",
        body: "From a single line for a seasonal event or exhibit to a complex year-round venue. Integrations specific to your operation. Specific queueing behavior to suit your operation.  Our pricing scales down as well as up to meet your circumstances.",
      },
    ],
  },
  table: {
    eyebrow: "The Ordino difference",
    title: "How we think about pricing",
    body: "We understand the competition, whether that be established providers, or your own home grown offering.  We understand the sensitivites around sharing your revenue and we are agile enough to move with the market.",
    items: [
      {
        header: "Widening access",
      body: "Our vision is to be able to provide virtual queueing to literally every venue and attraction; our tech is designed specifically to do this and it works best when we manage all capacity for every guest persona in your venue.\n\nLets build a setup that reflects your values and your guests. ",
      },
      {
        header: "Scalability",
        body: "Ordino is built on the most modern and scalable AWS stack which enables us to scale pricing to suit any venue size.\n\nFrom a small scale pilot to an enterprise deal, commercials will scale and reflect the journey together.",
      },
      {
        header: "Partnership",
        body: "We are laser-focussed on queueing and Ordino is built to be plug-and-play with your existing systems so we don't duplicate what you have.\n\nWorking with your existing team and vendors is all included.",
      },
      {
        header: "Custom projects",
        body: "During our partnership you will benefit from roadmap releases like any other SAAS product and we would love to work with you on ideas for delivery.\n\nIf you would like to partner on wider guest experience ideas, gamification, reccomendations, novel UX project, let's talk.",
      },
    ],
  },
  faq: {
    eyebrow: "Q & A",
    title: "Frequently asked questions",
    body: "If the answer you need is a number for your venue, that belongs in a proposal, so let's talk.",
    cta: "Request a proposal",
    items: [
      {
        q: "Do you take a revenue share?",
        a: "No. Ordino is a SaaS agreement. We do not take a cut of ticket, retail or premium spend. We do not penalise success.",
      },
      {
        q: "Why is there no rate card?",
        a: "A public price would oversimplify your unique operation. We will share our base metrics when we enter discussions, agree a fee for your operation, and we agree what is included before you sign.",
      },
      {
        q: "How do we test the numbers before signing?",
        a: "Our simulator runs your park with real data and overlays your chosen package structure so you can see what virtual queuing does to your season before you sign anything. Nobody else in the industry has this capability.",
      },
      {
        q: "Are features sold as add-ons?",
        a: "The commercial model is built so you can use the features and functions without hidden extras. ADApt, parallel and premium are part of the platform, not a menu you discover after go-live.",
      },
      {
        q: "What about smaller or seasonal venues?",
        a: "We are excited about working with cultural venues that may have much lower and tightly seasonal throughput.  Ordino was designed with this at the forefront and our commercial model works well here too.  Let's discuss your specific needs.",
      },
      {
        q: "What about enterprise discounts?",
        a: "Built with the latest AWS architecture, Ordino scales effortlessly and with a common set of integrations completed, we can offer highy compeitive enterprise discounts.  Let's discuss how Ordino can roll out across your estate.",
      },
      {
        q: "What about integrating with our existing stack?",
        a: "We work closely with your existing providers, under your instruction, to build out the end to end experience for your guests and operators. Ordino is built to integrate out-of-the-box and we are in discussion with a range of tech vendors so we are confident in our approach. Anything truly novel or custom may require separate agreement but we think this will be rare.",
      },
      {
        q: "What if our attendance drops?",
        a: "So does your bill. Attendance is a significant driver for us so a post-season reconciliation may be mutually agreed in case of a material change.",
      },
      {
        q: "Will everything still be included in three years?",
        a: "Yes, for the length of your term, and we will not take away something you are already using. As the platform grows we may add tiers for genuinely new capability. We would rather tell you that now than surprise you at a renewal.",
      },
      {
        q: "Who is using it today?",
        a: "We finished the platform this year and we are in conversation with operators for the coming season. Being an early adopter with us is a genuine advantage: more of our attention than any later customer will get, and a real say in what we build next. If that appeals, it is worth a conversation.",
      },
    ],
  },
} as const;
