"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const TESTIMONIALS = [
  {
    name: "Ayesha Malik",
    city: "Lahore → Istanbul, Turkey",
    program: "BS Business Administration — Istanbul University",
    avatar: "AM",
    color: "bg-gtc-blue",
    quote:
      "GlobeTrek made the entire process feel effortless. Within 3 months I had my admission, visa, and was boarding my flight. The counsellors were always available and never gave me wrong advice.",
    rating: 5,
  },
  {
    name: "Hassan Raza",
    city: "Karachi → Manchester, UK",
    program: "MSc Data Science — University of Manchester",
    avatar: "HR",
    color: "bg-teal",
    quote:
      "I was sceptical at first — I'd been rejected by two agencies before. GlobeTrek not only got me admitted but also helped me secure a partial scholarship. Truly professional.",
    rating: 5,
  },
  {
    name: "Fatima Siddiqui",
    city: "Islamabad → Kuala Lumpur, Malaysia",
    program: "MBBS — International Medical University",
    avatar: "FS",
    color: "bg-navy",
    quote:
      "From IELTS coaching to pre-departure briefing, they handled everything. I never felt alone in the process. I'm now in my second year of MBBS and couldn't be happier.",
    rating: 5,
  },
  {
    name: "Usman Tariq",
    city: "Peshawar → Toronto, Canada",
    program: "MEng Civil — University of Toronto",
    avatar: "UT",
    color: "bg-gold",
    quote:
      "My student visa was approved in the first attempt thanks to GlobeTrek's meticulous documentation. Their visa coaching session alone is worth every rupee.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`w-4 h-4 ${i < count ? "fill-gold" : "fill-navy/20"}`}
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const len = TESTIMONIALS.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % len), 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const prev = () => { setCurrent((c) => (c - 1 + len) % len); resetTimer(); };
  const next = () => { setCurrent((c) => (c + 1) % len); resetTimer(); };

  const t = TESTIMONIALS[current];

  return (
    <section className="section-py bg-surface overflow-hidden">
      <div className="container-gtc">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">Student Stories</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-display">
            Real Students. Real Results.
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="bg-white rounded-2xl border border-border p-8 md:p-10 shadow-sm"
            >
              <Quote className="text-gold mb-4 opacity-40" size={36} />
              <Stars count={t.rating} />
              <blockquote className="text-navy/80 text-base md:text-lg leading-relaxed mb-8 font-medium">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-navy text-sm">{t.name}</p>
                  <p className="text-xs text-navy/50">{t.city}</p>
                  <p className="text-xs text-gtc-blue mt-0.5">{t.program}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full bg-white border border-border shadow hover:border-navy/20 flex items-center justify-center text-navy/60 hover:text-navy transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full bg-white border border-border shadow hover:border-navy/20 flex items-center justify-center text-navy/60 hover:text-navy transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); resetTimer(); }}
              aria-label={`Testimonial ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? "1.5rem" : "0.5rem",
                height: "0.5rem",
                background: i === current ? "#F5A623" : "#E5E9F2",
              }}
            />
          ))}
        </div>

        {/* Link to full testimonials page */}
        <p className="text-center mt-8 text-sm text-navy/50">
          Read more on our{" "}
          <a href="/testimonials" className="text-gtc-blue hover:underline font-medium">
            Testimonials page
          </a>
        </p>
      </div>
    </section>
  );
}
