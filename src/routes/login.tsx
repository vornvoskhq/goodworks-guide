import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clouds } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in or register — Goodworks" },
      { name: "description", content: "Sign in or create a Goodworks account." },
    ],
  }),
  component: LoginPage,
});

type AccountMode = "login" | "register";

function LoginPage() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (mode === "register" && form.get("password") !== form.get("confirm-password")) {
      setMessage("Those passwords don’t match. Please check them and try again.");
      return;
    }
    setMessage("Account access isn’t connected on this preview yet. Your information hasn’t been sent or saved.");
  }

  function changeMode(nextMode: AccountMode) {
    setMode(nextMode);
    setMessage("");
  }

  return (
    <main className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-sky px-5 pb-20 pt-32">
      <Clouds />
      <div className="relative mx-auto max-w-md">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold text-primary">Goodworks</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-foreground">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {mode === "login"
              ? "Sign in to continue planning your good work."
              : "Create an account to get started with Goodworks."}
          </p>
        </div>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          <div className="grid grid-cols-2 gap-2 rounded-full bg-muted p-1" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => changeMode("login")}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${mode === "login" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => changeMode("register")}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${mode === "register" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Register
            </button>
          </div>

          <form key={mode} onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="you@example.org"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={8}
                required
                className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder={mode === "login" ? "Enter your password" : "At least 8 characters"}
              />
            </div>
            {mode === "register" && (
              <div>
                <label htmlFor="confirm-password" className="mb-1.5 block text-sm font-semibold">Confirm password</label>
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Enter your password again"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
            >
              {mode === "login" ? "Log in" : "Create account"}
            </button>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Account access is not connected on this preview. Form entries are not sent or saved.
            </p>
            {message && <p role="status" className="rounded-xl bg-assist-soft px-4 py-3 text-sm text-foreground">{message}</p>}
          </form>
        </section>

        <p className="mt-6 text-center text-sm text-foreground/80">
          New to Goodworks? <Link to="/tour" className="font-semibold text-primary hover:underline">Explore the tour</Link>
        </p>
      </div>
    </main>
  );
}
