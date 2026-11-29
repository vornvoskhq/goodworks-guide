// Brand and plan values in one place so they can change without touching pages.
export const BRAND = "Goodworks";
export const TAGLINE = "Do more good, with less paperwork.";

export type Plan = {
  id: "free" | "grow" | "flourish";
  name: string;
  price: number;
  blurb: string;
  features: string[];
  highlight?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Seed",
    price: 0,
    blurb: "See how it works before you commit.",
    features: [
      "Guided tour of the first steps",
      "Sample name and mission suggestions",
      "Preview of your formation checklist",
      "A peek at funding matches",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    price: 24,
    blurb: "Everything to start and run one organization.",
    features: [
      "Full step-by-step formation guide",
      "State and federal forms filled in for your review",
      "Yearly tax filing help",
      "Reminders for every deadline",
      "Full funding search with suggestions",
    ],
    highlight: true,
  },
  {
    id: "flourish",
    name: "Flourish",
    price: 59,
    blurb: "For growing work across several states.",
    features: [
      "Everything in Grow",
      "Registrations in multiple states",
      "Board meeting notes and annual reports",
      "Grant application drafts",
      "Up to 5 team members",
    ],
  },
];
