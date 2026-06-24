"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";

const SLIDES = [
  {
    id: 0,
    src: "/images/hero-istanbul.jpg",
    alt: "Hagia Sophia and Istanbul skyline",
    country: "Turkey",
    flag: "🇹🇷",
    headline: "Where East Meets\nAcademic Excellence",
    sub: "Study in Istanbul — one of the world's most vibrant student cities",
  },
  {
    id: 1,
    src: "/images/hero-galata.jpg",
    alt: "Galata Tower and Golden Horn, Istanbul",
    country: "United Kingdom",
    flag: "🇬🇧",
    headline: "Open Doors to a\nGlobal Future",
    sub: "Top UK universities, internationally recognised degrees, life-changing experiences",
  },
  {
    id: 2,
    src: "/images/hero-malaysia.jpg",
    alt: "Kuala Lumpur skyline at dusk",
    country: "Malaysia",
    flag: "🇲🇾",
    headline: "Affordable Quality\nin the Heart of Asia",
    sub: "World-ranked universities at a fraction of Western fees",
  },
];

const STATS = [
  { value: "5,000+", label: "Students Enrolled" },
  { value: "50+",    label: "Partner Universities" },
  { value: "10+",    label: "Years of Experience" },
  { value: "98%",    label: "Visa Success Rate" },
];

/* gradient fallback colours per slide so there's always something rich to look at */
const SLIDE_GRADIENTS = [
  "linear-gradient(135deg, #0d1240 0%, #111749 45%, #2B3799 100%)",
  "linear-gradient(135deg, #111749 0%, #1a2075 45%, #2B3799 100%)",
  "linear-gradient(135deg, #0d1240 0%, #2B3799 50%, #5BA8E0 100%)",
];

const INTERVAL = 7000; // ms per slide

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [prev,    setPrev]    = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => {
        setPrev(c);
        return (c + 1) % SLIDES.length;
      });
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative h-screen min-h-[600px] max-h-[960px] flex flex-col overflow-hidden">

      {/* ── Background image layers ─────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === current ? 1 : 0, background: SLIDE_GRADIENTS[i] }}
          >
            {/* Ken Burns zoom — CSS animation applied inline so each slide has its own */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={i === current ? { animation: "kenBurns 8s ease-out forwards" } : undefined}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                className="object-cover object-center select-none"
                sizes="100vw"
                onError={() => {/* silently fall back to gradient */}}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Overlay: dark gradient so text always pops ───────────────── */}
      <div
        aria-hidden
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,26,61,0.55) 0%, rgba(10,26,61,0.35) 40%, rgba(10,26,61,0.70) 80%, rgba(10,26,61,0.92) 100%)",
        }}
      />

      {/* ── Decorative ambient orbs ──────────────────────────────────── */}
      <div aria-hidden className="absolute top-[15%] right-[8%] w-72 h-72 rounded-full bg-gtc-blue opacity-20 blur-[80px] z-10 pointer-events-none" />
      <div aria-hidden className="absolute bottom-[20%] left-[5%]  w-60 h-60 rounded-full bg-teal   opacity-15 blur-[70px]  z-10 pointer-events-none" />

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div className="relative z-20 flex-1 flex flex-col justify-center container-gtc pt-24 pb-12">

        {/* Slide destination badge */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`badge-${current}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 mb-5 self-start"
          >
            <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold uppercase tracking-widest">
              <span className="text-base">{slide.flag}</span>
              {slide.country}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Headline */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={`h1-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-bold text-white leading-tight mb-5 max-w-2xl"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", whiteSpace: "pre-line" }}
          >
            {slide.headline}
          </motion.h1>
        </AnimatePresence>

        {/* Sub-headline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-white/70 text-base sm:text-lg max-w-xl mb-9 leading-relaxed"
          >
            {slide.sub}
          </motion.p>
        </AnimatePresence>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="flex flex-wrap gap-3 items-center"
        >
          <Link
            href="/apply"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Book Free Consultation
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/programs"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/50 text-white hover:bg-white/10 font-semibold text-sm backdrop-blur-sm transition-all"
          >
            Explore Programs
          </Link>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 px-5 py-3.5 rounded-xl text-white/70 hover:text-white text-sm transition-colors"
          >
            <Phone size={15} /> +92 300 123 4567
          </a>
        </motion.div>

        {/* Slide dots */}
        <div className="flex items-center gap-2 mt-10">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => { setPrev(current); setCurrent(i); }}
              aria-label={`Go to slide ${i + 1}`}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === current ? "2rem" : "0.5rem",
                background: i === current ? "#F5A623" : "rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Stats bar (pinned to bottom) ──────────────────────────────── */}
      <div className="relative z-20 border-t border-white/10 bg-navy-dark/60 backdrop-blur-md">
        <div className="container-gtc">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="px-6 py-4 text-center">
                <p className="text-xl sm:text-2xl font-bold text-gradient-gold font-display">{s.value}</p>
                <p className="text-xs text-white/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll hint ───────────────────────────────────────────────── */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-[88px] right-8 z-20 hidden lg:flex flex-col items-center gap-1.5 text-white/30"
      >
        <span className="text-[10px] uppercase tracking-widest rotate-90 origin-center mb-3">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>

      {/* Ken Burns keyframe */}
      <style>{`
        @keyframes kenBurns {
          from { transform: scale(1.0); }
          to   { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
