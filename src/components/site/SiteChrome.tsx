import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-semibold text-foreground">
      <img src="/favicon.svg" alt="" className="size-8" />
      {BRAND}
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Link to="/" aria-label={`${BRAND} home`}>
          <Logo />
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-4">
          <Link to="/tour" className="hidden rounded-full px-3 py-2 text-foreground/80 hover:text-foreground sm:inline">
            Take the tour
          </Link>
          <Link to="/pricing" className="rounded-full px-3 py-2 text-foreground/80 hover:text-foreground">
            Pricing
          </Link>
          <Link
            to="/login"
            className="rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-soft hover:bg-primary/90"
          >
            Log in / Register
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-muted-foreground sm:grid-cols-[1fr_auto]">
        <div>
          <Logo />
          <p className="mt-3 max-w-md">
            Helping caring people turn a calling to serve into a well-run organization. {BRAND} prepares
            drafts for your review; it is not a law firm and does not give legal or tax advice.
          </p>
        </div>
        <div className="flex gap-6 font-semibold">
          <Link to="/tour" className="hover:text-foreground">Tour</Link>
          <Link to="/pricing" className="hover:text-foreground">Pricing</Link>
        </div>
      </div>
    </footer>
  );
}

export function Clouds() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="cloud left-[-5%] top-[12%] h-40 w-[40%]" />
      <div className="cloud right-[-8%] top-[6%] h-52 w-[45%]" style={{ animationDuration: "80s" }} />
      <div className="cloud left-[25%] top-[40%] h-32 w-[35%]" style={{ animationDuration: "70s" }} />
      <div className="cloud right-[10%] top-[58%] h-28 w-[30%] opacity-80" />
      <div className="absolute left-1/2 top-[62%] size-[38rem] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
    </div>
  );
}
