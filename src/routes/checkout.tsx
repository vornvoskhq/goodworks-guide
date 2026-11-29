import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, CheckCircle2, LoaderCircle } from "lucide-react";
import { z } from "zod";
import { Clouds } from "@/components/site/SiteChrome";
import { PLANS } from "@/lib/site";

export const Route = createFileRoute("/checkout")({
  validateSearch: z.object({ plan: z.enum(["grow", "flourish"]).catch("grow") }),
  head: () => ({
    meta: [
      { title: "Choose your Goodworks plan" },
      { name: "description", content: "Review your Goodworks subscription plan." },
    ],
  }),
  component: CheckoutPage,
});

function waitForDemoCheckout() {
  return new Promise((resolve) => window.setTimeout(resolve, 1000));
}

async function completeCheckout(_planId: string, _email: string) {
  // TODO: Create a Stripe Checkout Session on the billing backend and redirect to its returned URL.
  await waitForDemoCheckout();
}

function CheckoutPage() {
  const { plan: planId } = Route.useSearch();
  const plan = PLANS.find((item) => item.id === planId);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!plan) return;
    setIsSubmitting(true);
    try {
      await completeCheckout(plan.id, email.trim());
      setCompleted(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!plan) {
    return (
      <main className="relative min-h-[calc(100vh-5rem)] bg-sky px-5 pb-20 pt-32">
        <Clouds />
        <section className="relative mx-auto max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-card">
          <h1 className="font-display text-3xl font-semibold">Choose a subscription</h1>
          <p className="mt-3 text-muted-foreground">Pick the support that fits your good work.</p>
          <Link to="/pricing" className="mt-6 inline-block rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">View subscriptions</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-sky px-5 pb-20 pt-32">
      <Clouds />
      <div className="relative mx-auto grid max-w-4xl gap-6 md:grid-cols-[1fr_0.9fr]">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          {completed ? (
            <div role="status" aria-live="polite" className="py-5 text-center">
              <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden="true" />
              <h1 className="mt-4 font-display text-3xl font-semibold">Welcome to {plan.name}</h1>
              <p className="mt-3 text-muted-foreground">Your {plan.name} subscription is ready for your good work.</p>
              <p className="mt-2 text-sm font-semibold text-foreground">{email}</p>
              <Link to="/tour" className="mt-7 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
                Continue to Goodworks
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold text-primary">Subscription</p>
              <h1 className="mt-2 font-display text-3xl font-semibold">Complete your subscription</h1>
              <p className="mt-2 text-muted-foreground">Add an email for your Goodworks account, then continue to checkout.</p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label htmlFor="checkout-email" className="mb-1.5 block text-sm font-semibold">Email address</label>
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.org"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-80"
                >
                  {isSubmitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                  {isSubmitting ? "Preparing checkout…" : "Continue to checkout"}
                </button>
              </form>
            </>
          )}
        </section>

        <aside className="rounded-3xl border border-border bg-card/90 p-6 shadow-card sm:p-8">
          <h2 className="text-xl font-semibold">Your subscription</h2>
          <div className="mt-5 flex items-baseline justify-between gap-3 border-b border-border pb-5">
            <span className="font-display text-2xl font-semibold">{plan.name}</span>
            <span className="text-right text-2xl font-semibold">${plan.price}<span className="text-sm font-normal text-muted-foreground"> / month</span></span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{plan.blurb}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          {!completed && <Link to="/pricing" className="mt-7 inline-block text-sm font-semibold text-primary hover:underline">Change subscription</Link>}
        </aside>
      </div>
    </main>
  );
}
