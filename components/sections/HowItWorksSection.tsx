import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Free Consultation",
    body: "Book a one-on-one session with a certified counsellor. We assess your profile, goals, and budget — at no cost.",
    cta: { label: "Book now", href: "/apply" },
  },
  {
    num: "02",
    title: "University & Program Selection",
    body: "We shortlist the best universities and programs based on your grades, budget, and preferred destination.",
    cta: null,
  },
  {
    num: "03",
    title: "Application & Admission",
    body: "We prepare and submit your complete application package and follow up with the university until you receive your offer.",
    cta: null,
  },
  {
    num: "04",
    title: "Visa Filing & Pre-Departure",
    body: "End-to-end visa documentation, interview coaching, and a full pre-departure briefing before you fly.",
    cta: { label: "Learn more", href: "/services#visa" },
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section-py bg-navy-gradient overflow-hidden">
      <div className="container-gtc relative">

        {/* Decorative orbs */}
        <div aria-hidden className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gtc-blue opacity-20 blur-[80px] pointer-events-none" />
        <div aria-hidden className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-teal    opacity-15 blur-[70px] pointer-events-none" />

        {/* Header */}
        <div className="max-w-xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
            How It Works
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white font-display">
            Your Journey to a Global Degree
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-white/10"
            style={{ marginInline: "calc(100% / 8)" }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative flex flex-col">
                {/* Step number bubble */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center text-gold font-bold text-sm flex-shrink-0 bg-navy-dark/50 backdrop-blur-sm">
                    {step.num}
                  </span>
                  {/* Mobile connector */}
                  {i < STEPS.length - 1 && (
                    <div aria-hidden className="sm:hidden flex-1 h-px bg-white/10" />
                  )}
                </div>

                <h3 className="font-bold text-white text-base mb-2">{step.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed flex-1">{step.body}</p>

                {step.cta && (
                  <Link
                    href={step.cta.href}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:text-gold-light transition-colors"
                  >
                    {step.cta.label} <ArrowRight size={12} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center gap-4 border-t border-white/10 pt-10">
          <p className="text-white/60 text-sm">
            Ready to take the first step? It&apos;s completely free.
          </p>
          <Link
            href="/apply"
            className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-md transition-all hover:-translate-y-0.5 flex-shrink-0"
          >
            Book Free Consultation <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
