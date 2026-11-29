import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Lock, Sparkles, Waypoints } from "lucide-react";
import { Clouds } from "@/components/site/SiteChrome";
import { cn } from "@/lib/utils";
import { BUDGETS, HELPERS, PURPOSES, STATES, fundingExamplesForPurpose, missionFor, nameIdeas, type PurposeId } from "@/lib/tour-data";

export const Route = createFileRoute("/tour")({
  head: () => ({
    meta: [
      { title: "Guided tour — Goodworks" },
      { name: "description", content: "Walk through how Goodworks helps turn an idea into a plan, paperwork, and support for your community." },
      { property: "og:title", content: "Guided tour — Goodworks" },
      { property: "og:description", content: "See how Goodworks turns a few simple answers into forms, plans and funding matches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tour,
});

const STEP_TITLES = ["Your purpose", "Your team", "Name & mission", "Getting formed", "Year-round care", "Funding", "Your next step"];
const TOUR_PROGRESS_KEY = "goodworks-tour-progress";

type TourProgress = {
  step: number;
  dir: "right" | "left";
  purpose: PurposeId | null;
  formationState: string;
  helpers: string;
  budget: string;
  name: string | null;
};

function useTyping(text: string, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    setN(0);
    const id = window.setInterval(() => setN((v) => { if (v >= text.length) { window.clearInterval(id); return v; } return v + 2; }), 18);
    return () => window.clearInterval(id);
  }, [text, active]);
  return { shown: text.slice(0, n), done: n >= text.length };
}

function Suggest({ children, from }: { children: ReactNode; from?: string[] }) {
  return (
    <div className="rounded-2xl border border-assist/20 bg-assist-soft p-4">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-assist"><Sparkles className="size-4" /> Suggestion</div>
      <div className="mt-2 text-foreground">{children}</div>
      {from && from.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <Waypoints className="size-3.5 text-muted-foreground" />
          <span className="text-muted-foreground">Based on:</span>
          {from.map((f) => <span key={f} className="rounded-full bg-user-soft px-2 py-0.5 font-semibold text-user">{f}</span>)}
        </div>
      )}
    </div>
  );
}

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      className={cn("rounded-2xl border-2 px-4 py-3 text-left font-semibold transition", selected ? "border-user bg-user-soft text-user" : "border-border bg-card hover:border-user/40")}>
      {children}
    </button>
  );
}

function Locked({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-dashed border-border bg-muted px-3 py-2 text-sm text-muted-foreground">
      <Lock className="size-4 shrink-0" /> <span className="min-w-0 truncate">{label}</span>
      <span className="ml-auto shrink-0 text-xs font-semibold text-primary">Subscription</span>
    </div>
  );
}

function Tour() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"right" | "left">("right");
  const [purpose, setPurpose] = useState<PurposeId | null>(null);
  const [formationState, setFormationState] = useState("");
  const [helpers, setHelpers] = useState<string>(HELPERS[1]);
  const [budget, setBudget] = useState<string>(BUDGETS[0]);
  const [name, setName] = useState<string | null>(null);
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(TOUR_PROGRESS_KEY);
      if (stored) {
        const progress = JSON.parse(stored) as Partial<TourProgress>;
        if (typeof progress.step === "number" && Number.isInteger(progress.step)) {
          setStep(Math.min(STEP_TITLES.length - 1, Math.max(0, progress.step)));
        }
        if (progress.dir === "right" || progress.dir === "left") setDir(progress.dir);
        if (progress.purpose === null || PURPOSES.some((item) => item.id === progress.purpose)) setPurpose(progress.purpose);
        if (typeof progress.formationState === "string" && (progress.formationState === "" || progress.formationState in STATES)) setFormationState(progress.formationState);
        if (typeof progress.helpers === "string" && HELPERS.includes(progress.helpers as (typeof HELPERS)[number])) setHelpers(progress.helpers);
        if (typeof progress.budget === "string" && BUDGETS.includes(progress.budget as (typeof BUDGETS)[number])) setBudget(progress.budget);
        if (progress.name === null || typeof progress.name === "string") setName(progress.name);
      }
    } catch {
      // Ignore unavailable storage or invalid saved progress and start a fresh tour.
    }
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    const progress: TourProgress = { step, dir, purpose, formationState, helpers, budget, name };
    try {
      window.sessionStorage.setItem(TOUR_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // The tour still works when browser storage is unavailable.
    }
  }, [progressLoaded, step, dir, purpose, formationState, helpers, budget, name]);

  const p = purpose ?? "community";
  const formationInfo = formationState ? STATES[formationState] : null;
  const formationName = formationInfo?.name ?? "your chosen state";
  const ideas = nameIdeas(p);
  const mission = missionFor(p);
  const { examples: fundingExamples, purposeMatched } = fundingExamplesForPurpose(p);
  const typed = useTyping(mission, step === 2);
  const orgName = name ?? ideas[0] ?? "Your organization";

  const canNext = step === 0 ? purpose !== null : step === 2 ? Boolean(name?.trim()) : step === 3 ? Boolean(formationState) : true;
  const go = (d: number) => { setDir(d > 0 ? "right" : "left"); setStep((s) => Math.min(STEP_TITLES.length - 1, Math.max(0, s + d))); };
  const startOver = () => {
    setDir("left");
    setStep(0);
    setPurpose(null);
    setFormationState("");
    setHelpers(HELPERS[1]);
    setBudget(BUDGETS[0]);
    setName(null);
    try {
      window.sessionStorage.removeItem(TOUR_PROGRESS_KEY);
    } catch {
      // The tour still works when browser storage is unavailable.
    }
  };

  const cards: ReactNode[] = [
    <>
      <h2 className="text-3xl font-semibold">What good do you hope to do?</h2>
      <p className="mt-2 text-muted-foreground">Pick the one closest to your heart. You can change it any time.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {PURPOSES.map((x) => <Choice key={x.id} selected={purpose === x.id} onClick={() => setPurpose(x.id)}><span className="mr-2">{x.emoji}</span>{x.label}</Choice>)}
      </div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Tell us a little about your team</h2>
      <p className="mt-2 text-muted-foreground">Rough guesses are perfect. This helps size your plan.</p>
      <p className="mt-6 text-sm font-semibold">About how many people will help?</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">{HELPERS.map((h) => <Choice key={h} selected={helpers === h} onClick={() => setHelpers(h)}>{h}</Choice>)}</div>
      <p className="mt-5 text-sm font-semibold">Expected yearly budget</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">{BUDGETS.map((b) => <Choice key={b} selected={budget === b} onClick={() => setBudget(b)}>{b}</Choice>)}</div>
      <div className="mt-5"><Suggest from={["Yearly budget"]}>This estimate helps shape a first-year budget and funding plan. The actual filing depends on the organization’s records and eligibility, not this estimate alone.</Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Let's give it a name</h2>
      <label className="mt-6 block text-sm font-semibold" htmlFor="organization-name">Type an organization name</label>
      <input id="organization-name" type="text" value={name ?? ""} onChange={(e) => setName(e.target.value)} placeholder="Your organization name" className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-normal shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20" />
      <p className="mt-5 text-sm font-semibold">Or choose a suggested name</p>
      <div className="mt-2 grid gap-2">{ideas.map((n) => <Choice key={n} selected={name === n} onClick={() => setName(n)}>{n}</Choice>)}</div>
      <div className="mt-5"><Suggest from={["Your purpose"]}><span className={cn("font-display text-lg", !typed.done && "typing-caret")}>{typed.shown}</span></Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Your formation plan</h2>
      <p className="mt-2 text-muted-foreground">Choose where you’d like to form your organization. Then focus on the community you want to serve.</p>
      <label className="mt-5 block text-sm font-semibold" htmlFor="formation-state">Where would you like to form?</label>
      <select id="formation-state" value={formationState} onChange={(e) => setFormationState(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-semibold">
        <option value="" disabled>Choose a state…</option>
        {Object.entries(STATES).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
      </select>
      <div className="mt-6 rounded-2xl border border-border bg-card p-4">
        {formationInfo ? <>
          <p className="text-xs text-muted-foreground">Instructions for your filings that we prepare for you.</p>
          <ul className="mt-3 space-y-2 text-sm">
            {formationInfo.formationDocuments.map((document) => <li key={document} className="rounded-lg bg-muted p-3">{document}</li>)}
          </ul>
          <div className="mt-3 rounded-lg bg-muted p-3 text-sm">Federal Registration &amp; Exemptions</div>
        </> : <p className="text-sm text-muted-foreground">Choose a state to see its formation steps.</p>}
      </div>
      <div className="mt-4 rounded-2xl border border-border p-4">
        <div className="mt-3 grid gap-2 text-sm">
          <div className="rounded-lg bg-user-soft p-2"><span className="text-muted-foreground">Organization name: </span><strong>{orgName}</strong></div>
          <div className="rounded-lg bg-assist-soft p-2"><span className="text-muted-foreground">Purpose: </span>{mission}</div>
        </div>
      </div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Keeping the work on track</h2>
      <p className="mt-2 text-muted-foreground">Keep important records and requirements in view as your organization grows.</p>
      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">Ongoing tasks</p>
      <div className="mt-3 space-y-2">
        {[
          "Keep notes of board decisions and meetings.",
          `Stay up to date with the paperwork for your ${formationName} organization.`,
          "Before raising money in a new place, check the rules that apply.",
          "Get yearly paperwork ready from the organization’s records.",
        ].map((task) => <div key={task} className="rounded-xl bg-muted p-3 text-sm">{task}</div>)}
      </div>
      <div className="mt-5"><Suggest from={["Team size"]}>With {helpers.toLowerCase()} helping, you could begin by assigning clear board roles such as chair, treasurer, and secretary.</Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Ways to find support</h2>
      <div className="mt-3 rounded-2xl border border-user/20 bg-user-soft p-4 text-foreground">Explore opportunities related to the kind of work you described. A full search can focus on where your work happens.</div>
      {!purposeMatched && <p className="mt-3 text-sm text-muted-foreground">This opportunity may not fit your specific work. Check the funder’s requirements.</p>}
      <div className="mt-4 space-y-3">
        {fundingExamples.map((example) => {
          const deadlinePassed = example.deadlineDate ? new Date(`${example.deadlineDate}T00:00:00`) < new Date(new Date().toDateString()) : false;
          return (
            <article key={example.title} className="rounded-2xl border border-border bg-card p-4">
              <h3 className="font-semibold text-primary">{example.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{example.funder}</p>
              <p className="mt-3 text-sm">{example.summary}</p>
              <div className="relative mt-3 h-14 overflow-hidden">
                <dl className="space-y-1 text-xs text-muted-foreground">
                  <div><dt className="inline font-semibold">Who it may be for: </dt><dd className="inline">{example.eligibility}</dd></div>
                  <div><dt className="inline font-semibold">Apply by: </dt><dd className="inline">{example.deadline ? deadlinePassed ? `The listed date (${example.deadline}) has passed. Check the funder’s site for a new opportunity.` : `${example.deadline} as listed. Confirm the current date with the funder.` : "No date is listed. Check the funder’s site."}</dd></div>
                </dl>
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-card via-card/70 to-transparent backdrop-blur-[2px]" />
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-4"><Locked label="Explore the full funding search and current listings" /></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">That's a glimpse of {orgName}'s journey</h2>
      <p className="mt-2 text-muted-foreground">In a few minutes, you've seen your plan take shape. Here's what Goodworks would handle for you:</p>
      <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
        {[`Formation documents for ${formationName}`, "Funding opportunities for your kind of work", "Budget used to shape a first-year plan", "Board records to keep organized", "Federal filing depends on actual records", "You review and submit government filings"].map((t) => (
          <li key={t} className="flex gap-2 rounded-xl bg-muted p-3"><Check className="size-4 shrink-0 text-primary" />{t}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/pricing" className="flex-1 rounded-full bg-primary px-6 py-3 text-center font-semibold text-primary-foreground hover:bg-primary/90">Unlock the full journey</Link>
        <button type="button" onClick={startOver} className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-muted">Start over</button>
      </div>
    </>,
  ];

  if (!progressLoaded) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-sky pb-20 pt-28">
        <Clouds />
        <div className="relative mx-auto max-w-2xl px-5">
          <div className="mb-5 text-sm font-semibold text-foreground/70">Tour · Resuming</div>
          <section role="status" className="rounded-3xl bg-card p-6 text-muted-foreground shadow-card sm:p-8">
            Loading…
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-sky pb-20 pt-28">
      <Clouds />
      <div className="relative mx-auto max-w-2xl px-5">
        <div className="mb-5 flex items-center justify-between text-sm font-semibold text-foreground/70">
          <span>Tour · Step {step + 1} of {STEP_TITLES.length}</span>
          <span>{STEP_TITLES[step]}</span>
        </div>
        <div className="mb-6 flex gap-1.5">
          {STEP_TITLES.map((t, i) => <div key={t} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-card/70")} />)}
        </div>
        <div className="relative">
          <div aria-hidden className="absolute inset-x-6 -bottom-3 h-full rounded-3xl bg-card/50" />
          <div aria-hidden className="absolute inset-x-3 -bottom-1.5 h-full rounded-3xl bg-card/70" />
          <section key={step} className={cn("relative rounded-3xl bg-card p-6 shadow-card sm:p-8", dir === "right" ? "card-in-right" : "card-in-left")}>
            {cards[step]}
          </section>
        </div>
        {step < STEP_TITLES.length - 1 && (
          <div className="mt-8 flex items-center justify-between">
            <button type="button" onClick={() => go(-1)} disabled={step === 0} className="inline-flex items-center gap-2 rounded-full bg-card/80 px-5 py-3 font-semibold disabled:opacity-40"><ArrowLeft className="size-4" /> Back</button>
            <button type="button" onClick={() => go(1)} disabled={!canNext} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft disabled:opacity-50">Continue <ArrowRight className="size-4" /></button>
          </div>
        )}
      </div>
    </main>
  );
}
