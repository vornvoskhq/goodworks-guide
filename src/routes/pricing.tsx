import { createFileRoute } from "@tanstack/react-router";
import { PricingCards } from "@/components/site/PricingCards";
import { Clouds } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Goodworks" },
      { name: "description", content: "Start free with a guided tour, then choose a plan to form, manage and fund your nonprofit." },
      { property: "og:title", content: "Pricing — Goodworks" },
      { property: "og:description", content: "Start free, then choose the plan that fits your organization." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

const FAQ = [
  ["What can I do for free?", "Walk through the first steps, see sample suggestions for your name and mission, and preview your checklist and funding matches."],
  ["Does it work in my state?", "Yes. Your plan adapts to the state you start in, and paid plans handle registrations when you serve people in more than one state."],
  ["Will it file for me?", "It fills in the forms and explains each answer, then you review and submit. You always have the final say."],
  ["Can I cancel anytime?", "Yes. Your drafts and records stay yours to download."],
];

function PricingPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-sky pb-16 pt-32">
        <Clouds />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <h1 className="text-4xl font-semibold sm:text-5xl">Simple plans for good work</h1>
          <p className="mt-4 text-lg text-foreground/75">Start with the free tour. Upgrade when you're ready to take the next step.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <PricingCards />
        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-center text-3xl font-semibold">Questions people ask</h2>
          <dl className="mt-8 divide-y divide-border rounded-3xl border border-border bg-card">
            {FAQ.map(([q, a]) => (
              <div key={q} className="p-6">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-muted-foreground">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
