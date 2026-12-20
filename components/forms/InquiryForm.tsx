"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── Types ──────────────────────────────────────────────────────── */
type FormData = {
  name:        string;
  phone:       string;
  email:       string;
  destination: string;
  university:  string;
  program:     string;
  message:     string;
};
type FieldErrors = Partial<Record<keyof FormData, string>>;

const DESTINATIONS = ["Turkey", "Not sure yet"];

const EMPTY: FormData = {
  name: "", phone: "", email: "", destination: "",
  university: "", program: "", message: "",
};

function validate(d: FormData): FieldErrors {
  const e: FieldErrors = {};
  if (!d.name.trim())   e.name        = "Full name is required";
  if (!d.phone.trim())  e.phone       = "Phone number is required";
  if (!d.email.trim())  e.email       = "Email address is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
                         e.email       = "Enter a valid email address";
  if (!d.destination)   e.destination = "Please select a destination";
  return e;
}

/* ── Field wrapper ──────────────────────────────────────────────── */
function Field({ label, required, error, children }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-navy/65 flex items-center gap-1">
        {label}
        {required && <span className="text-gold" aria-hidden>*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500" role="alert">{error}</p>}
    </div>
  );
}

const inputBase = "w-full px-3.5 py-2.5 rounded-xl border text-sm text-navy outline-none transition-all placeholder:text-navy/30 bg-white";
const inputOk   = "border-border focus:border-navy/40 focus:ring-2 focus:ring-navy/[0.06]";
const inputErr  = "border-red-400 bg-red-50/50 focus:border-red-400 focus:ring-2 focus:ring-red-100";
function cls(err: boolean) { return cn(inputBase, err ? inputErr : inputOk); }

/* ── Props ──────────────────────────────────────────────────────── */
export type InquiryVariant = "contact" | "consultation";

type Props = {
  variant:         InquiryVariant;
  /** Pre-filled values, e.g. the program the visitor clicked "Apply" on. */
  initial?:        Partial<FormData>;
  onSuccess?:      () => void;
  autoFocusFirst?: boolean;
  className?:      string;
};

/* ── Component ──────────────────────────────────────────────────── */
export default function InquiryForm({ variant, initial, onSuccess, autoFocusFirst, className }: Props) {
  const [form,        setForm]        = useState<FormData>({ ...EMPTY, ...initial });
  const [errors,      setErrors]      = useState<FieldErrors>({});
  const [loading,     setLoading]     = useState(false);
  const [submitted,   setSubmitted]   = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function patch(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setSubmitError(null);
    const honeypot =
      (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/inquiries", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ type: variant, ...form, website: honeypot }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      if (onSuccess) setTimeout(onSuccess, 3500);
    } catch {
      setSubmitError("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  }

  /* ── Success state ───────────────────────────────────────────── */
  if (submitted) {
    return (
      <div className={cn("flex flex-col items-center justify-center py-12 text-center", className)}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={36} className="text-teal" />
        </motion.div>
        <h3 className="text-xl font-bold text-navy font-display mb-2">
          {variant === "consultation" ? "Consultation Requested!" : "Message Sent!"}
        </h3>
        <p className="text-sm text-navy/60 max-w-xs leading-relaxed">
          Thank you, <strong className="text-navy">{form.name.split(" ")[0]}</strong>! A counsellor
          will reach you at <strong className="text-navy">{form.phone}</strong> within 24 hours.
        </p>
        {onSuccess && (
          <div className="mt-6 flex items-center gap-2 text-xs text-navy/30">
            <Loader2 size={12} className="animate-spin" />
            Closing automatically…
          </div>
        )}
      </div>
    );
  }

  /* ── Form ────────────────────────────────────────────────────── */
  return (
    <form onSubmit={handleSubmit} noValidate className={cn("space-y-4", className)}>

      {/* Honeypot — hidden from people, bots fill it */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {/* Row 1: Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name" required error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            autoFocus={autoFocusFirst}
            value={form.name}
            onChange={e => patch("name", e.target.value)}
            placeholder="Muhammad Ali"
            className={cls(!!errors.name)}
          />
        </Field>
        <Field label="Phone / WhatsApp" required error={errors.phone}>
          <input
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={e => patch("phone", e.target.value)}
            placeholder="+92 300 123 4567"
            className={cls(!!errors.phone)}
          />
        </Field>
      </div>

      {/* Row 2: Email */}
      <Field label="Email Address" required error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={e => patch("email", e.target.value)}
          placeholder="you@example.com"
          className={cls(!!errors.email)}
        />
      </Field>

      {/* Row 3: Destination */}
      <Field label="Destination" required error={errors.destination}>
        <div className="relative">
          <select
            value={form.destination}
            onChange={e => patch("destination", e.target.value)}
            className={cn(cls(!!errors.destination), "appearance-none pr-8 cursor-pointer")}
          >
            <option value="">Select destination</option>
            {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/35" />
        </div>
      </Field>

      {/* Row 4: University + Program */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="University" error={errors.university}>
          <input
            type="text"
            value={form.university}
            onChange={e => patch("university", e.target.value)}
            placeholder="e.g. Istanbul University"
            className={cls(!!errors.university)}
          />
        </Field>
        <Field label="Program of Interest" error={errors.program}>
          <input
            type="text"
            value={form.program}
            onChange={e => patch("program", e.target.value)}
            placeholder="e.g. Computer Engineering"
            className={cls(!!errors.program)}
          />
        </Field>
      </div>

      {/* Row 5: Message */}
      <Field label="Message">
        <textarea
          rows={3}
          value={form.message}
          onChange={e => patch("message", e.target.value)}
          placeholder="Tell us about your goals, current qualifications, or any questions…"
          className={cn(cls(false), "resize-none")}
        />
      </Field>

      {/* Submit error */}
      {submitError && (
        <p className="text-xs text-red-500 text-center" role="alert">{submitError}</p>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light disabled:opacity-65 text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
      >
        {loading ? (
          <><Loader2 size={16} className="animate-spin" /> Sending…</>
        ) : (
          variant === "consultation" ? "Request Free Consultation" : "Send Message"
        )}
      </button>

      <p className="text-center text-[11px] text-navy/30">
        By submitting you agree to our{" "}
        <a href="/privacy-policy" className="underline hover:text-navy/50 transition-colors">
          Privacy Policy
        </a>
        . We never share your information.
      </p>
    </form>
  );
}
