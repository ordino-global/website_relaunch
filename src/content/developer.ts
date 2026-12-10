export const developer = {
  metadata: {
    title: "Developers",
    description:
      "Ordino is API-first virtual queuing. It sits beside ticketing, the guest app, park operations, CRM, CDP and middleware.",
  },
  hero: {
    eyebrow: "Developers",
    title: "The queue, inside the stack you already run.",
    body: "Ordino is API-first middleware for virtual queuing. Ticketing, the app and park operations stay where they are. The guest journey stays in one place, across the systems your team already knows.",
  },
  sits: {
    title: "Where Ordino sits",
    body: "Partnership is the architecture. The speciality stays narrow so the integration can stay clean.",
    hubEyebrow: "Middleware",
    hubTitle: "Ordino",
    hubBody: "Reservations, capacity, the live feed",
    neighbours: [
      { name: "Ecommerce", detail: "Where the day is sold" },
      { name: "Mobile app", detail: "Where the guest already is" },
      { name: "Kiosk and wearable", detail: "For parks that do not live in an app" },
      { name: "Park operations", detail: "Capacity, holds, the live floor" },
      { name: "CRM and CDP", detail: "The guest record you already keep" },
      { name: "Middleware", detail: "The bus between them" },
    ],
  },
  crosses: {
    title: "What crosses the boundary",
    items: [
      {
        title: "Reservations",
        body: "A guest reference, an experience, a mode, a party size and a return window. The guest keeps one identity. Ordino does not mint a second one.",
      },
      {
        title: "Capacity",
        body: "What the attraction can take, and the wait-time model that has to stay honest against the day-ticket promise.",
      },
      {
        title: "Modes",
        body: "Parallel, premium and ADApt are values on the reservation. Accessibility travels with the party, including when the party needs to stay together.",
      },
      {
        title: "The onward feed",
        body: "State changes leave Ordino in real time for the CRM, CDP or middleware that has to act on them.",
      },
    ],
  },
  model: {
    title: "The shape of the model",
    body: "Illustrative only. The live contract, sandbox and credentials are issued when we onboard your stack. Nothing on this page is a production endpoint.",
    badge: "Illustrative",
    reservationCaption: "A reservation, as partners model it",
    webhookCaption: "A state change on the feed",
    reservation: `{
  "guestRef": "guest_1842",
  "experience": "rapids",
  "mode": "parallel",
  "party": 4,
  "accessibility": {
    "profile": "adapt",
    "partyTogether": true
  },
  "returnWindow": {
    "from": "14:10",
    "to": "14:25"
  }
}`,
    webhook: `{
  "type": "reservation.return_window_open",
  "reservationId": "res_91f",
  "experience": "rapids",
  "at": "2026-07-18T14:10:00+01:00"
}`,
    notes: [
      {
        title: "Retries are safe.",
        body: "A repeated write must not create a second reservation for the same guest and window.",
      },
      {
        title: "The feed is live.",
        body: "Return windows and capacity changes are for the moment they happen, not a nightly file.",
      },
      {
        title: "Access is a field.",
        body: "ADApt is on the reservation, so an accessible party is not a parallel process in another tool.",
      },
    ],
    cta: "Talk to us about your stack",
  },
} as const;
