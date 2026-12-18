"use client";

import { Loader2, Send } from "lucide-react";
import { useState } from "react";

export default function NewsletterForm() {
  const [email,     setEmail]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || loading) return;
    const honeypot =
      (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    setLoading(true);
    setError(null);
    try {
      /* Subscribers are stored as CRM leads tagged "Newsletter signup" */
      const res = await fetch("/api/inquiries", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type:        "contact",
          name:        "Newsletter subscriber",
          phone:       "-",
          email:       email.trim(),
          destination: "Turkey",
          message:     "Newsletter signup (website footer)",
          website:     honeypot,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      setEmail("");
    } catch {
      setError("Could not subscribe right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <p className="text-sm text-gold font-medium py-2.5">
        Thank you! You&apos;ll hear from us soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full md:w-auto gap-2 flex-wrap">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <input
        id="footer-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        className="flex-1 min-w-[220px] px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold focus:ring-1 focus:ring-gold transition"
      />
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold hover:bg-gold-light disabled:opacity-65 text-white text-sm font-semibold flex-shrink-0"
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />} Subscribe
      </button>
      {error && <p className="w-full text-xs text-red-300" role="alert">{error}</p>}
    </form>
  );
}
