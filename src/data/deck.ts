/** Copy for the orb menu and its capabilities-deck form (`OrbMenu`). */
export const ORB_MENU = {
  greeting: "Hi, how can we help?",
  deck: { title: "Get our capabilities deck", body: "What Xura builds, with examples. PDF." },
  talk: { title: "Talk to the team", body: "Book a 2-day bootcamp or ask a question." },
} as const;

export const DECK_FORM = {
  heading: "Get the capabilities deck",
  lead: "Tell us where to send updates and the deck opens right away.",
  submit: "Get the deck",
  privacy: "We use your details to follow up about Xura. See our",
  done: {
    heading: "Your deck is ready",
    lead: "Open it here or save a copy. We may follow up by email.",
    view: "View deck",
    download: "Download PDF",
  },
} as const;
