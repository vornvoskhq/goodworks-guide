import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CalendarCheck, FileText, HandCoins, Map, ShieldCheck, Sparkles, Waypoints } from "lucide-react";
import { PricingCards } from "@/components/site/PricingCards";
import { Clouds } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Goodworks — Start and run a nonprofit, simply" },
      { name: "description", content: "A friendly guide that helps you form your nonprofit, keep it in good standing, file taxes and find funding — in any state." },
      { property: "og:title", content: "Goodworks — Start and run a nonprofit, simply" },
      { property: "og:description", content: "Form, manage and fund your nonprofit with a guide that does the paperwork with you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CAPABILITIES = [
  { icon: Building2, title: "Form", text: "Choose a name, shape your mission and get your founding documents drafted, step by step." },
  { icon: CalendarCheck, title: "Manage", text: "Board meetings, minutes, annual reports and renewals — prepared and reminded before they're due." },
  { icon: FileText, title: "Taxes", text: "Your yearly IRS return is filled in from what you've already shared, ready for your review." },
  { icon: ShieldCheck, title: "Stay in good standing", text: "A calendar of every state and federal deadline, so nothing slips through the cracks." },
  { icon: HandCoins, title: "Find funding", text: "Grants and foundations matched to your mission, with draft applications to get you started." },
  { icon: Map, title: "Many states", text: "Works wherever you start, and keeps track when your work reaches into other states." },
];

const STEPS = [
  { n: "1", title: "Answer a few simple questions", text: "About the good you want to do and where. Nothing personal or invasive." },
  { n: "2", title: "Review suggestions", text: "Your guide drafts names, mission, forms and plans — and shows where each answer came from." },
  { n: "3", title: "Approve and keep going", text: "You stay in charge. Approve, edit, and let reminders carry you through the year." },
];

function Index() {
  return (
    <main>
      <section className="relative overflow-hidden bg-sky pb-28 pt-36 sm:pt-44">
        <Clouds />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur">
            <Sparkles className="size-4" /> For people answering a call to serve
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Do more good,<br />with less paperwork.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/75 sm:text-xl">
            Goodworks walks beside you as you start, run and fund a nonprofit — preparing the forms, filings and
            reminders, so you can focus on the people you serve.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/tour" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">
              Take the free tour <ArrowRight className="size-4" />
            </Link>
            <Link to="/pricing" className="rounded-full bg-card/80 px-7 py-4 font-semibold text-foreground backdrop-blur hover:bg-card">
              See plans
            </Link>
          </div>
          <p className="mt-4 text-sm text-foreground/60">No account needed · takes about 3 minutes</p>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl px-5">
          <div className="rounded-3xl border border-border bg-card/90 p-6 text-left shadow-card backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-assist">
              <Sparkles className="size-4" /> Suggested for you
            </div>
            <p className="mt-3 font-display text-xl">
              “Since you'll serve families in Texas and Oklahoma, you'll register in both. I've filled in your Texas
              formation form and added the Oklahoma charity registration to your calendar.”
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-user-soft px-3 py-1 font-semibold text-user">From your answer: “Where will you serve?”</span>
              <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground">3 tasks done for you</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold">Everything a nonprofit needs, in one gentle place</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Starting and running a nonprofit can feel overwhelming. It doesn't have to be.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-4xl font-semibold">How it works</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-dawn font-display text-2xl font-semibold text-accent-foreground">
                  {s.n}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <div>
          <span className="grid size-12 place-items-center rounded-2xl bg-assist-soft text-assist">
            <Waypoints className="size-6" />
          </span>
          <h2 className="mt-5 text-4xl font-semibold">Every answer, clearly explained</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            You'll never wonder where a form field came from. Each one links back to what you told us and the
            official guidance for your state — so you can review with confidence.
          </p>
        </div>
        <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-soft">
          {[
            ["Organization name", "Hope Harbor Community", "Your answer"],
            ["Purpose (Article 3)", "Providing meals and fellowship to families in need…", "Drafted from your mission"],
            ["Registered state", "Texas", "Your answer"],
            ["Tax return due", "May 15 each year", "IRS guidance"],
          ].map(([label, value, src]) => (
            <div key={label} className="rounded-2xl bg-muted p-4">
              <div className="text-xs font-semibold text-muted-foreground">{label}</div>
              <div className="mt-1 font-semibold">{value}</div>
              <div className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${src === "Your answer" ? "bg-user-soft text-user" : "bg-assist-soft text-assist"}`}>
                ↳ {src}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="text-center text-4xl font-semibold">Begin with a free walk-through</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-muted-foreground">
          See what Goodworks does before you decide. Choose a plan when you're ready for the full journey.
        </p>
        <div className="mt-12">
          <PricingCards />
        </div>
      </section>

      <section className="relative overflow-hidden bg-sky py-24">
        <Clouds />
        <div className="relative mx-auto max-w-2xl px-5 text-center">
          <h2 className="text-4xl font-semibold">Your calling deserves a steady foundation.</h2>
          <Link to="/tour" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">
            Start the tour <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
