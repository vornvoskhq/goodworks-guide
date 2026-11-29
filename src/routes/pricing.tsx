import { createFileRoute } from "@tanstack/react-router";
import { PricingCards } from "@/components/site/PricingCards";
import { Clouds } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Subscriptions — Goodworks" },
      { name: "description", content: "Plan the community work you want to grow, then choose the support that fits." },
      { property: "og:title", content: "Subscriptions — Goodworks" },
      { property: "og:description", content: "Shape your idea into a plan for community work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

const FAQ = [
  ["What can I plan?", "Shape your purpose, team, and starting budget; get name and mission suggestions; and explore recommendations for next steps and support."],
  ["Where should I start?", "Start by shaping your idea into a plan for community work. Goodworks helps you explore next steps, prepare paperwork, and find support."],
  ["Will it file for me?", "It fills in the forms and explains each answer, then you review and submit. You always have the final say."],
  ["Can I cancel anytime?", "Yes. Your drafts and records stay yours to download."],
];

function PricingPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-sky pb-16 pt-32">
        <Clouds />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <h1 className="text-4xl font-semibold sm:text-5xl">Subscriptions for good work</h1>
          <p className="mt-4 text-lg text-foreground/75">Start planning your idea. Choose a subscription when you're ready for more support.</p>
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
