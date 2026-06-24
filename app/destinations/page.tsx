import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations-data";

export const metadata: Metadata = {
  title:       "Study Abroad Destinations — GlobeTrek Consultants",
  description:
    "Explore study-abroad destinations with GlobeTrek Consultants — Turkey, the UK, Malaysia, Canada and Europe. Compare partner universities, tuition costs, scholarships and admission guidance for Pakistani students.",
  alternates:  { canonical: "/destinations" },
};

const WA_LINK = "https://wa.me/923238489843";

export default function DestinationsPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="section-py bg-navy text-white">
        <div className="container-gtc text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
            Study Destinations
          </p>
          <h1 className="text-3xl lg:text-5xl font-bold font-display leading-tight mb-4">
            Where Will You Study?
          </h1>
          <p className="text-white/70 text-base lg:text-lg leading-relaxed">
            From historic Istanbul to the Russell Group campuses of the UK, explore the
            destinations we place students in — with partner universities, costs and
            scholarships for each.
          </p>
        </div>
      </section>

      {/* ── Destination grid ─────────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group relative rounded-2xl overflow-hidden border border-border bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Gradient banner */}
                <div className={`h-2 w-full bg-gradient-to-r ${dest.gradient}`} aria-hidden />

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-5xl">{dest.flag}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-navy px-2.5 py-1 rounded-full">
                      <GraduationCap size={13} />
                      {dest.universities.length} Universities
                    </span>
                  </div>

                  <h2 className="font-bold text-navy text-lg mb-1 font-display">{dest.name}</h2>
                  <p className="text-sm text-navy/50 mb-5 leading-snug">{dest.tagline}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-5 mt-auto">
                    {dest.stats.slice(0, 2).map((s) => (
                      <div key={s.label} className="rounded-xl bg-surface border border-border px-3 py-2">
                        <p className="text-sm font-bold text-navy leading-tight">{s.value}</p>
                        <p className="text-[10px] text-navy/45 leading-tight mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gtc-blue group-hover:gap-2 transition-all">
                    Explore {dest.name} <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* ── Bottom CTA ─────────────────────────────────────────── */}
          <div className="mt-12 text-center">
            <p className="text-sm text-navy/50 mb-4">
              Not sure which country is right for you?
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              Talk to a Counsellor <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
