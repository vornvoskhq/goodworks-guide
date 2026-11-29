import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Lock, Sparkles, Waypoints } from "lucide-react";
import { Clouds } from "@/components/site/SiteChrome";
import { cn } from "@/lib/utils";
import { BUDGETS, FUNDERS, HELPERS, PURPOSES, STATES, missionFor, nameIdeas, taxFormFor, type PurposeId } from "@/lib/tour-data";

export const Route = createFileRoute("/tour")({
  head: () => ({
    meta: [
      { title: "Free guided tour — Goodworks" },
      { name: "description", content: "Walk through how Goodworks helps you form, manage and fund a nonprofit, with sample suggestions at every step." },
      { property: "og:title", content: "Free guided tour — Goodworks" },
      { property: "og:description", content: "See how Goodworks turns a few simple answers into forms, plans and funding matches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tour,
});

const STEP_TITLES = ["Your purpose", "Where you'll serve", "Your team", "Name & mission", "Getting formed", "Year-round care", "Funding", "Your next step"];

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
      <span className="ml-auto shrink-0 text-xs font-semibold text-primary">Paid plans</span>
    </div>
  );
}

function Tour() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"right" | "left">("right");
  const [purpose, setPurpose] = useState<PurposeId | null>(null);
  const [home, setHome] = useState("TX");
  const [extra, setExtra] = useState<string[]>(["OK"]);
  const [helpers, setHelpers] = useState<string>(HELPERS[1]);
  const [budget, setBudget] = useState<string>(BUDGETS[0]);
  const [name, setName] = useState<string | null>(null);

  const p = purpose ?? "community";
  const states = [home, ...extra.filter((s) => s !== home)];
  const homeInfo = STATES[home]!;
  const ideas = nameIdeas(p, homeInfo.name);
  const mission = missionFor(p, states);
  const typed = useTyping(mission, step === 3);
  const orgName = name ?? ideas[0] ?? "Your organization";

  const canNext = step === 0 ? purpose !== null : step === 3 ? name !== null : true;
  const go = (d: number) => { setDir(d > 0 ? "right" : "left"); setStep((s) => Math.min(STEP_TITLES.length - 1, Math.max(0, s + d))); };

  const cards: ReactNode[] = [
    <>
      <h2 className="text-3xl font-semibold">What good do you hope to do?</h2>
      <p className="mt-2 text-muted-foreground">Pick the one closest to your heart. You can change it any time.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {PURPOSES.map((x) => <Choice key={x.id} selected={purpose === x.id} onClick={() => setPurpose(x.id)}><span className="mr-2">{x.emoji}</span>{x.label}</Choice>)}
      </div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Where will you serve?</h2>
      <p className="mt-2 text-muted-foreground">Your home state is where you'll be founded. Add others if you'll raise funds or serve people there.</p>
      <label className="mt-6 block text-sm font-semibold" htmlFor="home">Home state</label>
      <select id="home" value={home} onChange={(e) => setHome(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-semibold">
        {Object.entries(STATES).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
      </select>
      <p className="mt-5 text-sm font-semibold">Other states (optional)</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {Object.entries(STATES).filter(([k]) => k !== home).map(([k, v]) => (
          <Choice key={k} selected={extra.includes(k)} onClick={() => setExtra((e) => e.includes(k) ? e.filter((x) => x !== k) : [...e, k])}>{v.name}</Choice>
        ))}
      </div>
      {states.length > 1 && (
        <div className="mt-5"><Suggest from={["Where you'll serve"]}>You'll be founded in {homeInfo.name} and register as a charity in {states.slice(1).map((s) => STATES[s]?.name).join(", ")}. I'll track each state's rules and deadlines for you.</Suggest></div>
      )}
    </>,
    <>
      <h2 className="text-3xl font-semibold">Tell us a little about your team</h2>
      <p className="mt-2 text-muted-foreground">Rough guesses are perfect. This helps size your plan.</p>
      <p className="mt-6 text-sm font-semibold">About how many people will help?</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">{HELPERS.map((h) => <Choice key={h} selected={helpers === h} onClick={() => setHelpers(h)}>{h}</Choice>)}</div>
      <p className="mt-5 text-sm font-semibold">Expected yearly budget</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">{BUDGETS.map((b) => <Choice key={b} selected={budget === b} onClick={() => setBudget(b)}>{b}</Choice>)}</div>
      <div className="mt-5"><Suggest from={["Yearly budget"]}>At this size, your yearly IRS filing will likely be the <strong>{taxFormFor(budget)}</strong>. I'll prepare it each year from your records.</Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Let's give it a name</h2>
      <p className="mt-2 text-muted-foreground">Here are a few ideas. Pick one to continue — you can always write your own later.</p>
      <div className="mt-6 grid gap-2">{ideas.map((n) => <Choice key={n} selected={name === n} onClick={() => setName(n)}>{n}</Choice>)}</div>
      <div className="mt-5"><Suggest from={["Your purpose", "Where you'll serve"]}><span className={cn("font-display text-lg", !typed.done && "typing-caret")}>{typed.shown}</span></Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Your formation plan for {homeInfo.name}</h2>
      <p className="mt-2 text-muted-foreground">Here's everything needed to become official, with forms filled in for you.</p>
      <ol className="mt-6 space-y-2">
        {[
          `${homeInfo.doc} — ${homeInfo.office}, about $${homeInfo.fee}`,
          "Bylaws and first board meeting",
          "Employer ID Number (EIN) from the IRS — free",
          p === "community" ? "Federal tax-exempt status — houses of worship are generally exempt automatically, though many still apply" : "Federal tax-exempt status (Form 1023-EZ or 1023)",
          ...states.slice(1).map((s) => `${STATES[s]?.name}: ${STATES[s]?.charity}`),
        ].map((t, i) => (
          <li key={t} className="flex gap-3 rounded-xl bg-muted p-3 text-sm"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>{t}</li>
        ))}
      </ol>
      <div className="mt-5 rounded-2xl border border-border p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Preview: {homeInfo.doc}</p>
        <div className="mt-3 grid gap-2 text-sm">
          <div className="rounded-lg bg-user-soft p-2"><span className="text-muted-foreground">Name: </span><strong>{orgName}</strong> <span className="text-xs text-user">↳ your choice</span></div>
          <div className="rounded-lg bg-assist-soft p-2"><span className="text-muted-foreground">Purpose: </span>{mission.slice(0, 70)}… <span className="text-xs text-assist">↳ drafted mission</span></div>
          <div className="select-none rounded-lg bg-muted p-2 blur-[3px]">Registered agent, directors, dissolution clause…</div>
        </div>
        <div className="mt-3"><Locked label="Complete and download every filled-in form" /></div>
      </div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Running smoothly, all year</h2>
      <p className="mt-2 text-muted-foreground">Once you're formed, Goodworks keeps an eye on the calendar so you don't have to.</p>
      <div className="mt-6 space-y-2">
        {[
          ["Jan", "Board meeting agenda drafted", true],
          ["Mar", `${homeInfo.name} report — reminder set`, true],
          ["May", `${taxFormFor(budget)} filled in from your records`, true],
          ...states.slice(1).map((s) => ["Jun", `${STATES[s]?.name} charity renewal prepared`, true] as const),
          ["Oct", "Year-end giving receipts for donors", false],
          ["Dec", "Annual meeting minutes & officer updates", false],
        ].map(([m, t, open]) => open ? (
          <div key={String(t)} className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm"><span className="w-10 shrink-0 font-display font-semibold text-primary">{m}</span><span className="min-w-0 flex-1">{t}</span><Check className="size-4 shrink-0 text-user" /></div>
        ) : <Locked key={String(t)} label={`${m} · ${t}`} />)}
      </div>
      <div className="mt-5"><Suggest from={["Where you'll serve", "Yearly budget", "Your team"]}>With {helpers.toLowerCase()} helping, I'll suggest simple roles — a chair, a treasurer and a secretary — and remind each person of their part.</Suggest></div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">Funding that fits your mission</h2>
      <p className="mt-2 text-muted-foreground">We search grants and foundations and suggest the best matches for {orgName}.</p>
      <div className="mt-6 space-y-3">
        {FUNDERS.slice(0, 2).map((f) => (
          <div key={f.name} className="rounded-2xl border border-border p-4">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"><strong className="min-w-0">{f.name}</strong><span className="rounded-full bg-dawn px-2.5 py-0.5 text-xs font-bold text-accent-foreground">{f.fit}% match</span></div>
            <p className="mt-1 text-sm text-muted-foreground">{f.amount} · {f.why}</p>
          </div>
        ))}
        {FUNDERS.slice(2).map((f) => <div key={f.name} className="select-none rounded-2xl border border-border p-4 blur-[4px]" aria-hidden><strong>{f.name}</strong><p className="text-sm">{f.amount}</p></div>)}
        <Locked label="See all 37 matches and draft applications" />
      </div>
    </>,
    <>
      <h2 className="text-3xl font-semibold">That's a glimpse of {orgName}'s journey</h2>
      <p className="mt-2 text-muted-foreground">In a few minutes, you've seen your plan take shape. Here's what Goodworks would handle for you:</p>
      <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
        {[`Founding papers for ${homeInfo.name}`, `${states.length} state${states.length > 1 ? "s" : ""} tracked`, `${taxFormFor(budget)} each year`, "Board meetings & minutes", "Every deadline reminded", "Grant matches & drafts"].map((t) => (
          <li key={t} className="flex gap-2 rounded-xl bg-muted p-3"><Check className="size-4 shrink-0 text-primary" />{t}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/pricing" className="flex-1 rounded-full bg-primary px-6 py-3 text-center font-semibold text-primary-foreground hover:bg-primary/90">Unlock the full journey</Link>
        <button type="button" onClick={() => { setDir("left"); setStep(0); }} className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-muted">Start over</button>
      </div>
    </>,
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-sky pb-20 pt-28">
      <Clouds />
      <div className="relative mx-auto max-w-2xl px-5">
        <div className="mb-5 flex items-center justify-between text-sm font-semibold text-foreground/70">
          <span>Free tour · Step {step + 1} of {STEP_TITLES.length}</span>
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
