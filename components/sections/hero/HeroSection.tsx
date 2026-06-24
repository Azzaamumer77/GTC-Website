"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import HeroSearch from "./HeroSearch";

/* ── Slide definitions ───────────────────────────────────────────── */
const SLIDES = [
  {
    id: 0,
    /* Place your image at public/images/hero-hagia-sophia.jpg          */
    /* Unsplash: photo-1524231757912-21f4fe3a7200 (Istanbul / Hagia S.) */
    image:     "/images/hero-hagia-sophia.jpg",
    alt:       "Hagia Sophia at sunset, Istanbul, Turkey",
    location:  "Istanbul, Turkey",
    flag:      "🇹🇷",
    eyebrow:   "5,000+ students enrolled worldwide",
    headline:  ["Your Future Begins", "Beyond Borders"],
    sub:       "Search universities, compare programs, and start your international education journey with expert guidance.",
    cta1:      { label: "Search Programs",     href: "/programs" },
    cta2:      { label: "Free Consultation",   href: "/apply" },
    showSearch: true,
    /* Gradient: heavier on the left so content is readable */
    overlay: {
      left:   "linear-gradient(to right, rgba(8,20,48,0.92) 0%, rgba(8,20,48,0.70) 45%, rgba(8,20,48,0.30) 75%, rgba(8,20,48,0.10) 100%)",
      bottom: "linear-gradient(to top,   rgba(5,12,30,0.88) 0%, rgba(5,12,30,0.35) 40%, transparent 100%)",
    },
  },
  {
    id: 1,
    /* Place your image at public/images/hero-galata.jpg                */
    /* Unsplash: photo-1527838832700-5059252407fa (Galata Tower)        */
    image:     "/images/hero-galata.jpg",
    alt:       "Galata Tower at dusk over the Golden Horn, Istanbul",
    location:  "Global Destinations",
    flag:      "🌍",
    eyebrow:   "Scholarships available for all programs",
    headline:  ["Discover Your", "Ideal Destination"],
    sub:       "From Turkey to the UK, Malaysia to Canada — explore scholarships, programs, and global opportunities tailored to your ambitions.",
    cta1:      { label: "Explore Destinations", href: "/destinations" },
    cta2:      { label: "View Universities",    href: "/universities" },
    showSearch: true,
    /* Gradient: heavier at centre-bottom, lighter on the left */
    overlay: {
      left:   "linear-gradient(to right, rgba(8,20,48,0.75) 0%, rgba(8,20,48,0.55) 40%, rgba(8,20,48,0.20) 70%, rgba(8,20,48,0.05) 100%)",
      bottom: "linear-gradient(to top,   rgba(5,12,30,0.90) 0%, rgba(5,12,30,0.50) 35%, rgba(5,12,30,0.10) 75%, transparent 100%)",
    },
  },
] as const;

/* ── Framer Motion variants ──────────────────────────────────────── */
const EASE_OUT_QUART = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];
const EASE_IN        = [0.55, 0, 1, 0.45]        as [number, number, number, number];

const contentVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.15 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_IN },
  },
};

const itemUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0,   transition: { duration: 0.65, ease: EASE_OUT_QUART } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.25, ease: EASE_IN } },
};

const itemFade: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

/* ── Slide dot ───────────────────────────────────────────────────── */
function SlideDot({
  active,
  progress,
  onClick,
}: {
  active: boolean;
  progress: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label="Switch slide"
      className="relative flex items-center"
      style={{ width: active ? "3rem" : "0.5rem", height: "0.375rem" }}
    >
      {/* track */}
      <div
        className={cn(
          "absolute inset-0 rounded-full transition-all duration-500",
          active ? "bg-white/20" : "bg-white/25",
        )}
      />
      {/* fill */}
      {active && (
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gold"
          style={{ width: `${progress * 100}%`, transition: "width 0.1s linear" }}
        />
      )}
    </button>
  );
}

/* ── Stats bar data ──────────────────────────────────────────────── */
const STATS = [
  { value: "5,000+", label: "Students Enrolled" },
  { value: "50+",    label: "Partner Universities" },
  { value: "10+",    label: "Years Experience" },
  { value: "98%",    label: "Visa Success Rate" },
];

const INTERVAL = 9000;

/* ── Main component ──────────────────────────────────────────────── */
export default function HeroSection() {
  const [current,  setCurrent]  = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused,   setPaused]   = useState(false);
  const startRef   = useRef<number>(Date.now());
  const rafRef     = useRef<number | null>(null);

  /* Progress ticker — drives the dot fill animation */
  useEffect(() => {
    if (paused) return;
    startRef.current = Date.now();

    function tick() {
      const elapsed = Date.now() - startRef.current;
      const p = Math.min(elapsed / INTERVAL, 1);
      setProgress(p);
      if (p >= 1) {
        setCurrent((c) => (c + 1) % SLIDES.length);
        startRef.current = Date.now();
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [paused, current]);

  function goTo(idx: number) {
    setCurrent(idx);
    setProgress(0);
    startRef.current = Date.now();
  }

  const slide = SLIDES[current];

  return (
    <section
      className="relative flex flex-col overflow-hidden"
      style={{ minHeight: "min(100svh, 960px)", maxHeight: "960px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >

      {/* ════════════════════════════════════════════════════════════
          BACKGROUND LAYER — two images stacked, opacity crossfade
      ════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className="absolute inset-0"
            aria-hidden
            style={{
              opacity: i === current ? 1 : 0,
              transition: "opacity 1.2s cubic-bezier(0.45, 0, 0.55, 1)",
              zIndex: i === current ? 1 : 0,
            }}
          >
            {/* ── Ken Burns wrapper — key forces remount = fresh animation ── */}
            <div
              key={`kb-${current}-${s.id}`}
              className="absolute inset-0 overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={
                  i === current
                    ? { animation: "kenBurnsHero 10s ease-out forwards" }
                    : undefined
                }
              >
                {/* Gradient fallback always visible beneath image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      s.id === 0
                        ? "linear-gradient(135deg, #0d1240 0%, #111749 50%, #2B3799 100%)"
                        : "linear-gradient(135deg, #0d1240 0%, #111749 45%, #5BA8E0 100%)",
                  }}
                />
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  className="object-cover object-center select-none"
                  sizes="100vw"
                  quality={90}
                />
              </div>
            </div>

            {/* ── Dual-layer overlay: left vignette + bottom vignette ── */}
            <div className="absolute inset-0" style={{ background: s.overlay.left }} />
            <div className="absolute inset-0" style={{ background: s.overlay.bottom }} />

            {/* ── Subtle top header shade ── */}
            <div
              className="absolute inset-x-0 top-0 h-32"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(5,12,30,0.55) 0%, transparent 100%)",
              }}
            />
          </div>
        ))}
      </div>

      {/* ════════════════════════════════════════════════════════════
          AMBIENT ORBS (add depth to gradient fallback)
      ════════════════════════════════════════════════════════════ */}
      <div
        aria-hidden
        className="absolute z-[2] pointer-events-none"
        style={{
          top: "10%", right: "6%",
          width: "min(420px, 35vw)", height: "min(420px, 35vw)",
          borderRadius: "50%",
          background: "rgba(27,77,190,0.22)",
          filter: "blur(90px)",
          transition: "opacity 1.2s",
        }}
      />
      <div
        aria-hidden
        className="absolute z-[2] pointer-events-none"
        style={{
          bottom: "15%", left: "3%",
          width: "min(340px, 28vw)", height: "min(340px, 28vw)",
          borderRadius: "50%",
          background: "rgba(13,124,102,0.18)",
          filter: "blur(75px)",
        }}
      />

      {/* ════════════════════════════════════════════════════════════
          CONTENT LAYER
      ════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 flex-1 flex flex-col justify-center container-gtc pt-[88px] pb-6 lg:pt-[96px]">
        <div className="max-w-[680px]">

          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* ── Location badge ── */}
              <motion.div variants={itemFade} className="mb-5">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/18 text-white text-xs font-semibold uppercase tracking-widest">
                  <span className="text-base leading-none">{slide.flag}</span>
                  {slide.location}
                </span>
              </motion.div>

              {/* ── Headline ── */}
              <motion.h1
                variants={itemUp}
                className="font-display font-bold text-white leading-[1.08] mb-5 tracking-tight"
                style={{ fontSize: "clamp(2.4rem, 6.5vw, 4.5rem)" }}
              >
                {slide.headline[0]}
                <br />
                <span className="text-gradient-gold">{slide.headline[1]}</span>
              </motion.h1>

              {/* ── Sub-headline ── */}
              <motion.p
                variants={itemUp}
                className="text-white/65 leading-relaxed mb-8"
                style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.125rem)", maxWidth: "560px" }}
              >
                {slide.sub}
              </motion.p>

              {/* ── Search (slide 1 only) ── */}
              {slide.showSearch && (
                <motion.div variants={itemUp} className="mb-8 relative">
                  <HeroSearch />
                </motion.div>
              )}

              {/* ── CTA buttons ── */}
              <motion.div variants={itemUp} className="flex flex-wrap gap-3 items-center">
                <Link
                  href={slide.cta1.href}
                  className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  {slide.cta1.label}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href={slide.cta2.href}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/50 backdrop-blur-sm text-white hover:bg-white/10 font-semibold text-sm transition-all"
                >
                  {slide.cta2.label}
                </Link>
              </motion.div>

              {/* ── Eyebrow trust line (under buttons on slide 2) ── */}
              {!slide.showSearch && (
                <motion.p variants={itemFade} className="mt-6 text-xs text-white/35 font-medium flex items-center gap-2">
                  <span className="w-4 h-px bg-gold/50" />
                  {slide.eyebrow}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          SLIDE CONTROLS (bottom left)
      ════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 flex items-center gap-3 container-gtc pb-4">
        {SLIDES.map((_, i) => (
          <SlideDot
            key={i}
            active={i === current}
            progress={i === current ? progress : 0}
            onClick={() => goTo(i)}
          />
        ))}
        <span className="text-[10px] text-white/30 font-medium ml-2 uppercase tracking-widest select-none">
          0{current + 1} / 0{SLIDES.length}
        </span>
      </div>

      {/* ════════════════════════════════════════════════════════════
          STATS BAR (pinned to bottom, glass effect)
      ════════════════════════════════════════════════════════════ */}
      <div
        className="relative z-10 border-t border-white/10"
        style={{ background: "rgba(8,20,48,0.55)", backdropFilter: "blur(16px)" }}
      >
        <div className="container-gtc">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="px-4 sm:px-6 py-4 text-center">
                <p
                  className="font-bold text-gradient-gold font-display"
                  style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)" }}
                >
                  {s.value}
                </p>
                <p className="text-[11px] text-white/45 mt-0.5 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll hint (desktop only) ──────────────────────────────── */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-[116px] right-8 z-20 hidden xl:flex flex-col items-center gap-2"
        aria-hidden
      >
        <span
          className="uppercase tracking-[0.22em] text-white/25 font-medium"
          style={{ fontSize: "9px", writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <ChevronDown size={14} className="text-white/25" />
      </motion.div>

      {/* ── Ken Burns keyframe ─────────────────────────────────────── */}
      <style>{`
        @keyframes kenBurnsHero {
          from { transform: scale(1.00) translate(0px, 0px); }
          to   { transform: scale(1.10) translate(-8px, -4px); }
        }
      `}</style>
    </section>
  );
}
