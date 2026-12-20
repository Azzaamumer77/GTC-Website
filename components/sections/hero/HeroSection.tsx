import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSearch from "./HeroSearch";
import { PROGRAMS } from "@/lib/programs-data";

/* Stats are computed from the real catalogue — no invented numbers. */
const UNIVERSITY_COUNT  = new Set(PROGRAMS.map((p) => p.universityId)).size;
const SCHOLARSHIP_COUNT = PROGRAMS.filter((p) => p.scholarship).length;

const STATS = [
  { value: PROGRAMS.length.toLocaleString("en-US"),  label: "Programs in Turkey" },
  { value: String(UNIVERSITY_COUNT),                 label: "Partner Universities" },
  { value: SCHOLARSHIP_COUNT.toLocaleString("en-US"), label: "With Scholarships" },
  { value: "4",                                       label: "Degree Levels" },
];

export default function HeroSection() {
  return (
    <section className="relative flex flex-col min-h-[640px] overflow-visible">
      {/* Background */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #0d1240 0%, #111749 50%, #2B3799 100%)" }}
      />
      <div
        aria-hidden
        className="absolute top-[10%] right-[6%] w-[min(420px,35vw)] h-[min(420px,35vw)] rounded-full pointer-events-none"
        style={{ background: "rgba(91,168,224,0.20)", filter: "blur(90px)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-[15%] left-[3%] w-[min(340px,28vw)] h-[min(340px,28vw)] rounded-full pointer-events-none"
        style={{ background: "rgba(245,166,35,0.12)", filter: "blur(80px)" }}
      />

      {/* Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center container-gtc pt-[104px] pb-10 lg:pt-[120px]">
        <div className="max-w-[900px] mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest mb-5">
            <span className="text-base leading-none">🇹🇷</span> Study in Turkey
          </span>

          <h1
            className="font-display font-bold text-white leading-[1.1] mb-4 tracking-tight"
            style={{ fontSize: "clamp(2.1rem, 5.5vw, 3.75rem)" }}
          >
            Find Your Degree in <span className="text-gradient-gold">Seconds</span>
          </h1>

          <p
            className="text-white/75 leading-relaxed mb-8 mx-auto"
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.125rem)", maxWidth: "620px" }}
          >
            Type a degree or subject and see every available program, university, fee and intake
            in Turkey — with free expert guidance from application to visa.
          </p>

          <HeroSearch />

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link
              href="/programs"
              className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-white/25 hover:border-white/50 text-white hover:bg-white/10 font-semibold text-sm transition-all"
            >
              Browse all programs
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              Free Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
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
                <p className="text-[11px] text-white/55 mt-0.5 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
