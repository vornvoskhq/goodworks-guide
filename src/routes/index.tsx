import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CalendarCheck, FileText, HandCoins, Map, ShieldCheck, Sparkles, Waypoints } from "lucide-react";
import { PricingCards } from "@/components/site/PricingCards";
import { Clouds } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Goodworks — Bring your idea to life" },
      { name: "description", content: "A friendly guide to shaping community work, preparing paperwork, staying organized, and finding support." },
      { property: "og:title", content: "Goodworks — Bring your idea to life" },
      { property: "og:description", content: "Shape your idea into meaningful community work, with a friendly guide for the next steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CAPABILITIES = [
  { icon: Building2, title: "Start with your idea", text: "Give your purpose a name, shape a plan, and see what it could take to get started." },
  { icon: CalendarCheck, title: "Keep your work growing", text: "Keep important records, plans and next steps together as your work grows." },
  { icon: FileText, title: "Yearly calendar", text: "Keep track of annual reports, tax paperwork, and the dates that matter." },
  { icon: ShieldCheck, title: "Know your next step", text: "Find the practical guidance to keep your work moving forward." },
  { icon: HandCoins, title: "Find support", text: "Explore opportunities and support that may help your idea grow." },
  { icon: Map, title: "Room for your work to grow", text: "Find a clearer path as your idea takes shape and reaches more people." },
];

const STEPS = [
  { n: "1", title: "Answer a few simple questions", text: "Share what you hope to do and where you hope to help." },
  { n: "2", title: "Review suggestions", text: "Your guide drafts names, mission, forms and plans — and shows where each answer came from." },
  { n: "3", title: "Approve and keep going", text: "You stay in charge. Review suggestions, make changes, and decide what to do next." },
];

function Index() {
  return (
    <main>
      <section className="relative overflow-hidden bg-sky pb-28 pt-36 sm:pt-44">
        <Clouds />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur">
            <Sparkles className="size-4" /> For people ready to help their community
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Do more good,<br />with less paperwork.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/75 sm:text-xl">
            Goodworks walks beside you as you turn an idea into organized community work — helping you plan,
            prepare paperwork and look for support, so you can focus on the people you want to help.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/tour" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">
              Start planning <ArrowRight className="size-4" />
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
              <Sparkles className="size-4" /> A little help getting started
            </div>
            <p className="mt-3 font-display text-xl">
              “Tell Goodworks what you hope to do. Get help shaping the next steps, finding support, and choosing where to form.”
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold">A little help to get good work moving</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A good idea can feel like a lot to carry. Goodworks helps you take it one step at a time.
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
            See how your idea becomes a plan. Suggestions stay connected to what you shared and the guidance
            that shaped them, so you can make each choice with confidence.
          </p>
        </div>
        <div className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-soft">
          {[
            ["Your idea", "A weekly food pantry", "Your answer"],
            ["Purpose", "Reliable access to groceries for local families…", "Drafted from your idea"],
            ["Community", "A place you choose", "Your choice"],
            ["Next step", "Choose a name that feels right", "Your choice"],
          ].map(([label, value, src]) => (
            <div key={label} className="rounded-2xl bg-muted p-4">
              <div className="text-xs font-semibold text-muted-foreground">{label}</div>
              <div className="mt-1 font-semibold">{value}</div>
              <div className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${src.startsWith("Your ") ? "bg-user-soft text-user" : "bg-assist-soft text-assist"}`}>
                ↳ {src}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="text-center text-4xl font-semibold">Shape your idea into a plan</h2>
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
            Start planning <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
