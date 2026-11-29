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
    name: "Plan",
    price: 0,
    blurb: "Shape your idea into a plan for community work.",
    features: [
      "Plan your purpose and reach",
      "Name and mission suggestions",
      "Preview of your formation checklist",
      "Explore opportunities for support",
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
      "Guidance for recurring filing requirements",
      "Full funding search with suggestions",
    ],
    highlight: true,
  },
  {
    id: "flourish",
    name: "Flourish",
    price: 59,
  blurb: "For community work growing across states.",
    features: [
      "Everything in Grow",
      "Guidance for work in more than one state",
      "Board meeting notes and annual reports",
      "Grant application drafts",
      "Up to 5 team members",
    ],
  },
];
