// Simulated walkthrough content: no AI runs on the public site; these are pre-written suggestions.
export const PURPOSES = [
  { id: "community", label: "Faith & community gathering", emoji: "🕊️", noun: "community", verb: "gathering neighbors for worship, fellowship and service" },
  { id: "food", label: "Food & shelter", emoji: "🍞", noun: "pantry", verb: "providing meals and safe shelter to families in need" },
  { id: "youth", label: "Youth & education", emoji: "📚", noun: "learning center", verb: "mentoring young people and helping them learn and grow" },
  { id: "care", label: "Health & care", emoji: "🤲", noun: "care network", verb: "caring for the sick, elderly and grieving" },
  { id: "arts", label: "Arts & culture", emoji: "🎶", noun: "arts guild", verb: "bringing people together through music and the arts" },
  { id: "relief", label: "Disaster & relief", emoji: "🌱", noun: "relief fund", verb: "helping neighbors rebuild after hard times" },
] as const;
export type PurposeId = (typeof PURPOSES)[number]["id"];

export type StateInfo = { name: string; doc: string; office: string; fee: number; charity: string };
export const STATES: Record<string, StateInfo> = {
  TX: { name: "Texas", doc: "Certificate of Formation (Form 202)", office: "Secretary of State", fee: 25, charity: "No general charity registration" },
  CA: { name: "California", doc: "Articles of Incorporation (Nonprofit Public Benefit)", office: "Secretary of State", fee: 30, charity: "Attorney General Registry of Charities" },
  NY: { name: "New York", doc: "Certificate of Incorporation", office: "Department of State", fee: 75, charity: "Charities Bureau registration (CHAR410)" },
  FL: { name: "Florida", doc: "Articles of Incorporation", office: "Division of Corporations", fee: 70, charity: "Solicitation of Contributions registration" },
  GA: { name: "Georgia", doc: "Articles of Incorporation", office: "Secretary of State", fee: 100, charity: "Charitable organization registration" },
  OK: { name: "Oklahoma", doc: "Certificate of Incorporation", office: "Secretary of State", fee: 25, charity: "Charitable organization registration" },
  OH: { name: "Ohio", doc: "Articles of Incorporation (Form 532B)", office: "Secretary of State", fee: 99, charity: "Attorney General charitable registration" },
  NC: { name: "North Carolina", doc: "Articles of Incorporation", office: "Secretary of State", fee: 60, charity: "Charitable solicitation license" },
};

export const HELPERS = ["Just me for now", "2–5 people", "6–20 people", "More than 20"] as const;
export const BUDGETS = ["Under $50,000", "$50,000 – $200,000", "Over $200,000", "Not sure yet"] as const;

export function nameIdeas(purpose: PurposeId, stateName: string): string[] {
  const p = PURPOSES.find((x) => x.id === purpose) ?? PURPOSES[0];
  const base = { community: ["Grace Commons", "Harbor Light Fellowship"], food: ["Daily Bread Pantry", "Open Table Collective"], youth: ["Bright Path Mentors", "Rising Roots Learning"], care: ["Gentle Hands Care", "Lantern Care Network"], arts: ["Joyful Noise Arts", "Harmony House"], relief: ["New Morning Relief", "Steadfast Neighbors"] }[purpose];
  return [...base, `${stateName} ${p.noun.replace(/\b\w/g, (c) => c.toUpperCase())}`];
}

export function missionFor(purpose: PurposeId, states: string[]): string {
  const p = PURPOSES.find((x) => x.id === purpose) ?? PURPOSES[0];
  const where = states.map((s) => STATES[s]?.name ?? s).join(" and ");
  return `We exist for the good of our neighbors in ${where}, ${p.verb}, with dignity, kindness and open doors for all.`;
}

export function taxFormFor(budget: string): string {
  if (budget === "Over $200,000") return "Form 990";
  if (budget === "$50,000 – $200,000") return "Form 990-EZ";
  return "Form 990-N (e-Postcard)";
}

export const FUNDERS = [
  { name: "Community Foundation Neighborhood Grant", amount: "$5,000 – $25,000", fit: 94, why: "Local nonprofits in their first three years" },
  { name: "Family Giving Trust", amount: "$2,500 – $10,000", fit: 89, why: "Meals, shelter and family support" },
  { name: "Regional Youth Futures Fund", amount: "Up to $50,000", fit: 82, why: "Mentoring and after-school programs" },
  { name: "Neighbors Together Initiative", amount: "$10,000", fit: 80, why: "Volunteer-led community groups" },
  { name: "Heritage Arts Endowment", amount: "$1,000 – $15,000", fit: 77, why: "Music and cultural programs" },
];
