"use client";

import { useState } from "react";

export function AnalyticsLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/analytics/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        setError(result.error ?? "Unable to sign in.");
        return;
      }

      window.location.reload();
    } catch {
      setError("The analytics service could not be reached.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-28 sm:py-36">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-faint">
        private area
      </p>
      <h1 className="mt-3 text-3xl font-black">Portfolio analytics</h1>
      <form
        onSubmit={onSubmit}
        className="panel mt-8 p-6 [--panel-accent:var(--crimson)]"
      >
        <label htmlFor="analytics-password" className="block text-sm font-bold">
          Admin password
        </label>
        <input
          id="analytics-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-3 w-full rounded-md border border-line-field bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-crimson"
        />
        {error && (
          <p role="alert" className="mt-3 text-sm text-crimson">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="mt-5 inline-flex min-h-10 items-center rounded-md bg-crimson px-4 text-sm font-bold text-on-accent disabled:opacity-60"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
