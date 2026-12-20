import Link from "next/link";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";

/**
 * Shows real student testimonials from lib/testimonials.ts.
 * Renders nothing until at least one real testimonial has been added,
 * so the home page never displays made-up reviews.
 */
export default function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;
  const shown = TESTIMONIALS.slice(0, 3);

  return (
    <section className="section-py bg-surface">
      <div className="container-gtc">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">Student Stories</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-display">What Our Students Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {shown.map((t) => (
            <figure key={t.name} className="bg-white border border-border rounded-2xl p-6 flex flex-col">
              <Quote size={22} className="text-gold mb-3 opacity-60" />
              <blockquote className="text-sm text-navy/75 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy">{t.name}</span>
                  <span className="block text-xs text-navy/50">{t.program} · {t.university}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-center mt-8 text-sm text-navy/50">
          More on our{" "}
          <Link href="/students" className="text-gtc-blue hover:underline font-medium">Students page</Link>
        </p>
      </div>
    </section>
  );
}
