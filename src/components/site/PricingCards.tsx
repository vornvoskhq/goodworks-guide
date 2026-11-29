import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { PLANS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((p) => (
        <div
          key={p.id}
          className={cn(
            "relative flex flex-col rounded-3xl border bg-card p-7",
            p.highlight ? "border-primary shadow-card" : "border-border",
          )}
        >
          {p.highlight && (
            <span className="absolute -top-3 left-7 rounded-full bg-dawn px-3 py-1 text-xs font-bold text-accent-foreground">
              Most chosen
            </span>
          )}
          <h3 className="text-2xl font-semibold">{p.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
          <p className="mt-5 font-display text-4xl font-semibold">
            {p.price === 0 ? "Free" : `$${p.price}`}
            {p.price > 0 && <span className="text-base font-normal text-muted-foreground"> / month</span>}
          </p>
          <ul className="mt-6 flex-1 space-y-3 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          {p.price === 0 ? (
            <Link
              to="/tour"
              className="mt-7 rounded-full border border-primary px-5 py-3 text-center font-semibold text-primary hover:bg-secondary"
            >
              Start the free tour
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => toast("Subscriptions open soon", { description: "Thanks for your interest — we'll be ready shortly." })}
              className={cn(
                "mt-7 rounded-full px-5 py-3 font-semibold",
                p.highlight ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
              )}
            >
              Choose {p.name}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
