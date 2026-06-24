"use client";

import { Send } from "lucide-react";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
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
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold hover:bg-gold-light text-white text-sm font-semibold flex-shrink-0"
      >
        <Send size={14} /> Subscribe
      </button>
    </form>
  );
}
