// Prewritten walkthrough content. It is local sample data, not live search or LLM output.
export const PURPOSES = [
  { id: "community", label: "Faith & community gathering", emoji: "🕊️", noun: "community", verb: "gathering neighbors for worship, fellowship and service" },
  { id: "food", label: "Food & shelter", emoji: "🍞", noun: "pantry", verb: "providing meals and safe shelter to families in need" },
  { id: "youth", label: "Youth & education", emoji: "📚", noun: "learning center", verb: "mentoring young people and helping them learn and grow" },
  { id: "care", label: "Health & care", emoji: "🤲", noun: "care network", verb: "caring for the sick, elderly and grieving" },
  { id: "arts", label: "Arts & culture", emoji: "🎶", noun: "arts guild", verb: "bringing people together through music and the arts" },
  { id: "relief", label: "Disaster & relief", emoji: "🌱", noun: "relief fund", verb: "helping neighbors rebuild after hard times" },
] as const;
export type PurposeId = (typeof PURPOSES)[number]["id"];

export type StateInfo = {
  name: string;
  formationDocuments: string[];
  filingAuthority: string;
  sourceUrl: string;
  sourceCheckedOn: string;
};

// These are the six state formation paths researched in the product workflow.
// Details are drawn from the local official-form inventory; fees and route-specific
// instructions are left out of this sample to avoid presenting stale filing guidance.
export const STATES: Record<string, StateInfo> = {
  DE: {
    name: "Delaware",
    formationDocuments: ["Certificate of Incorporation for an Exempt Corporation"],
    filingAuthority: "Delaware Division of Corporations",
    sourceUrl: "https://corpfiles.delaware.gov/Corp_Forms/Incorporation%20-%20Exempt.pdf",
    sourceCheckedOn: "November 19, 2026",
  },
  MD: {
    name: "Maryland",
    formationDocuments: ["Articles of Incorporation for a Tax-Exempt Nonstock Corporation"],
    filingAuthority: "Maryland State Department of Assessments and Taxation",
    sourceUrl: "https://dat.maryland.gov/Documents/Accessible%20Documents/Charter%20-%20Create%20or%20Start%20a%20Business/Articles%20of%20Incorporation%20for%20Tax-exempt%20Nonstock%20Corporation_0326-A.pdf",
    sourceCheckedOn: "November 19, 2026",
  },
  NJ: {
    name: "New Jersey",
    formationDocuments: ["Public Records Filing for a New Business Entity"],
    filingAuthority: "New Jersey Division of Revenue and Enterprise Services",
    sourceUrl: "https://www.nj.gov/treasury/revenue/pdf/NJ_Public_Records_Filing.pdf",
    sourceCheckedOn: "November 19, 2026",
  },
  NY: {
    name: "New York",
    formationDocuments: ["Certificate of Incorporation for a Domestic Not-for-Profit Corporation"],
    filingAuthority: "New York Department of State",
    sourceUrl: "https://dos.ny.gov/certificate-incorporation-domestic-not-profit-corporations",
    sourceCheckedOn: "November 19, 2026",
  },
  OH: {
    name: "Ohio",
    formationDocuments: ["Initial Articles of Incorporation (Nonprofit Domestic Corporation), Form 532B"],
    filingAuthority: "Ohio Secretary of State",
    sourceUrl: "https://www.ohiosos.gov/assets/532b-web.pdf",
    sourceCheckedOn: "November 19, 2026",
  },
  PA: {
    name: "Pennsylvania",
    formationDocuments: ["Articles of Incorporation (Nonprofit)", "Docketing Statement — New Entity"],
    filingAuthority: "Pennsylvania Department of State",
    sourceUrl: "https://www.pa.gov/agencies/dos/programs/business/types-of-filings-and-registrations/pennsylvania-nonprofit-corporations",
    sourceCheckedOn: "November 19, 2026",
  },
};

export const HELPERS = ["Just me for now", "2–5 people", "6–20 people", "More than 20"] as const;
export const BUDGETS = ["Under $50,000", "$50,000 – $200,000", "Over $200,000", "Not sure yet"] as const;

export function nameIdeas(purpose: PurposeId): string[] {
  const p = PURPOSES.find((x) => x.id === purpose) ?? PURPOSES[0];
  const base = { community: ["Grace Commons", "Harbor Light Fellowship"], food: ["Daily Bread Pantry", "Open Table Pantry"], youth: ["Bright Path Mentors", "Rising Roots Learning"], care: ["NeighborCare Services", "Lantern House"], arts: ["Joyful Noise Arts", "Harmony House"], relief: ["New Morning Relief", "Steadfast Neighbors"] }[purpose];
  return [...base, `Good Neighbors ${p.noun.replace(/\b\w/g, (c) => c.toUpperCase())}`];
}

export function missionFor(purpose: PurposeId): string {
  const p = PURPOSES.find((x) => x.id === purpose) ?? PURPOSES[0];
  return `We exist for the good of our neighbors, ${p.verb}, with dignity, kindness and open doors for all.`;
}

export type FundingExample = {
  title: string;
  funder: string;
  purposeIds: PurposeId[];
  summary: string;
  eligibility: string;
  deadline?: string;
  deadlineDate?: string;
  sourceStatus?: string;
  sourceCheckedOn: string;
  sourceLabel: string;
  sourceUrl: string;
};

// Curated from local state-cache snapshots collected November 26, 2026. These
// archived examples demonstrate the result shape; they are not live opportunities.
export const FUNDING_EXAMPLES: Record<string, FundingExample[]> = {
  DE: [{
    title: "Food Systems Capacity Grant — Cycle 6",
    funder: "Food and agriculture program",
    purposeIds: ["food", "community"],
    summary: "Supports food-system operations, equipment, capital, and supply-chain capacity.",
    eligibility: "Applicants may include food pantries, food closets, faith-based organizations, soup kitchens, and other community food programs. A matching contribution may be required.",
    deadline: "December 17, 2026 at noon",
    deadlineDate: "2026-12-17",
    sourceStatus: "Accepting applications in the source snapshot",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Program application",
    sourceUrl: "https://dsbservice.delaware.gov/s/",
  }],
  MD: [{
    title: "Community Services Distribution Grants",
    funder: "County government",
    purposeIds: ["community", "food", "care", "relief"],
    summary: "Supports distribution proposals in human services and other community programs.",
    eligibility: "Review the current notice for applicant requirements and award terms.",
    deadline: "December 10, 2026",
    deadlineDate: "2026-12-10",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Program details",
    sourceUrl: "https://www.stmaryscountymd.gov/finance/nonprofit/",
  }],
  NJ: [{
    title: "Neighborhood Revitalization Planning Grant",
    funder: "Community development agency",
    purposeIds: ["community", "relief"],
    summary: "This program supports qualified organizations preparing a neighborhood plan.",
    eligibility: "Eligibility depends on the project area; review the program terms before applying.",
    deadline: "December 31, 2026",
    deadlineDate: "2026-12-31",
    sourceStatus: "Open in the source snapshot",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Grant opportunity",
    sourceUrl: "https://dcasage.intelligrants.com/RFPMailingRequest_List.asp",
  }],
  NY: [{
    title: "Food Recovery Initiatives Grant Program",
    funder: "Environmental agency",
    purposeIds: ["food", "relief"],
    summary: "Supports food recovery initiatives. Review the program notice for project details.",
    eligibility: "Check the notice for eligible applicants and project requirements.",
    deadline: "November 2, 2028 at 3:00 p.m. ET (as shown in the snapshot)",
    deadlineDate: "2028-11-02",
    sourceStatus: "Available in the source snapshot",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Public opportunity listing",
    sourceUrl: "https://esupplier.sfs.ny.gov/psc/fscm/SUPPLIER/ERP/c/NY_SUPPUB_FL.AUC_RESP_INQ_AUC.GBL",
  }],
  OH: [{
    title: "Capacity Building for Healthy Eating and Active Living (HEAL)",
    funder: "Public health agency",
    purposeIds: ["food", "care", "community"],
    summary: "A funding opportunity focused on healthy eating and active living.",
    eligibility: "Review the solicitation for applicant types and award details.",
    deadline: "December 7, 2026",
    deadlineDate: "2026-12-07",
    sourceStatus: "Accepting applications in the source snapshot",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Grant solicitation",
    sourceUrl: "https://odh.ohio.gov/about-us/funding-opportunities/resources/grant-solicitations",
  }],
  PA: [{
    title: "Neighborhood Assistance Program Charitable Food Program",
    funder: "Community development agency",
    purposeIds: ["food", "community", "relief"],
    summary: "Supports charitable food projects and related community initiatives.",
    eligibility: "Nonprofits may be eligible; check the current program guide.",
    sourceStatus: "Accepting applications in the source snapshot; deadline not captured",
    sourceCheckedOn: "November 26, 2026",
    sourceLabel: "Program information",
    sourceUrl: "https://www.pa.gov/en/grants/search/grant-details/dced/55",
  }],
};

export function fundingExamplesForPurpose(purpose: PurposeId): { examples: FundingExample[]; purposeMatched: boolean } {
  const all = Object.values(FUNDING_EXAMPLES).flat();
  const matched = all.filter((example) => example.purposeIds.includes(purpose));
  return { examples: (matched.length ? matched : all).slice(0, 3), purposeMatched: matched.length > 0 };
}
