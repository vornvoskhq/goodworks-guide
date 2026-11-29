import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, LoaderCircle, MailCheck } from "lucide-react";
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
type Completion = { mode: AccountMode; email: string };

function waitForDemoResponse() {
  return new Promise((resolve) => window.setTimeout(resolve, 900));
}

async function requestLogin(_email: string, _password: string) {
  // TODO: Replace this simulated response with the backend login request and session handling.
  await waitForDemoResponse();
}

async function requestRegistration(_email: string, _password: string) {
  // TODO: Replace this simulated response with account creation and a confirmation email request.
  await waitForDemoResponse();
}

function LoginPage() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completion, setCompletion] = useState<Completion | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (mode === "register" && form.get("password") !== form.get("confirm-password")) {
      setMessage("Those passwords don’t match. Please check them and try again.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      if (mode === "register") {
        await requestRegistration(email, password);
      } else {
        await requestLogin(email, password);
      }
      setCompletion({ mode, email });
    } catch {
      setMessage(mode === "register"
        ? "We couldn’t create your account. Please try again."
        : "We couldn’t sign you in. Please check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function changeMode(nextMode: AccountMode) {
    setMode(nextMode);
    setMessage("");
    setCompletion(null);
  }

  function returnToLogin() {
    setMode("login");
    setMessage("");
    setCompletion(null);
  }

  return (
    <main className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-sky px-5 pb-20 pt-32">
      <Clouds />
      <div className="relative mx-auto max-w-md">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold text-primary">Goodworks</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-foreground">
            {completion?.mode === "register"
              ? "Check your email"
              : completion?.mode === "login"
                ? "Welcome back"
                : mode === "login"
                  ? "Welcome back"
                  : "Create your account"}
          </h1>
          {!completion && <p className="mt-3 text-muted-foreground">
            {mode === "login"
              ? "Sign in to continue planning your good work."
              : "Create an account to get started with Goodworks."}
          </p>}
        </div>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          {completion ? (
            <div role="status" aria-live="polite" className="py-3 text-center">
              {completion.mode === "register" ? (
                <>
                  <MailCheck className="mx-auto size-12 text-primary" aria-hidden="true" />
                  <p className="mt-4 text-lg font-semibold">We sent a confirmation link to</p>
                  <p className="mt-1 break-all font-semibold text-primary">{completion.email}</p>
                  <p className="mt-3 text-sm text-muted-foreground">Open the email to finish creating your account.</p>
                  <button type="button" onClick={returnToLogin} className="mt-6 rounded-full border border-primary px-5 py-2.5 font-semibold text-primary hover:bg-secondary">
                    Back to log in
                  </button>
                </>
              ) : (
                <>
                  <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
                  <p className="mt-4 text-lg font-semibold">You’re signed in</p>
                  <p className="mt-1 break-all text-sm text-muted-foreground">{completion.email}</p>
                  <Link to="/tour" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:bg-primary/90">
                    Continue to Goodworks
                  </Link>
                </>
              )}
            </div>
          ) : <>
          <div className="grid grid-cols-2 gap-2 rounded-full bg-muted p-1" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              disabled={isSubmitting}
              onClick={() => changeMode("login")}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${mode === "login" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              disabled={isSubmitting}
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
                minLength={mode === "register" ? 8 : undefined}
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
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-80"
            >
              {isSubmitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
              {isSubmitting ? (mode === "login" ? "Signing in…" : "Creating account…") : mode === "login" ? "Log in" : "Create account"}
            </button>
            {message && <p role="status" className="rounded-xl bg-assist-soft px-4 py-3 text-sm text-foreground">{message}</p>}
          </form>
          </>}
        </section>

        <p className="mt-6 text-center text-sm text-foreground/80">
          New to Goodworks? <Link to="/tour" className="font-semibold text-primary hover:underline">Explore the tour</Link>
        </p>
      </div>
    </main>
  );
}
