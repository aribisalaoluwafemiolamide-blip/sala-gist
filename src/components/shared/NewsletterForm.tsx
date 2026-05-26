"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Subscription failed.");
      }

      setMessage("You are subscribed. Expect weekly admission and exam updates.");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to subscribe.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-3xl bg-brand-green p-6 text-white md:p-10">
      <p className="font-semibold uppercase tracking-wider text-green-100">Newsletter</p>
      <h3 className="mt-2 text-2xl font-bold md:text-3xl">
        Get verified school updates before everyone else
      </h3>
      <p className="mt-3 max-w-2xl text-green-100">
        JAMB, WAEC, NECO, scholarships, and admission list alerts delivered straight to your
        inbox.
      </p>
      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          className="h-12 flex-1 rounded-full border border-green-300 bg-white px-4 text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-dark"
        />
        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-full bg-brand-dark px-6 font-semibold transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      {message && <p className="mt-3 text-sm text-green-100">{message}</p>}
      {error && <p className="mt-3 text-sm text-red-100">{error}</p>}
    </section>
  );
}
