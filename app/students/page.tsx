import type { Metadata } from "next";
import Link from "next/link";
import { Quote } from "lucide-react";
import { TESTIMONIALS, VIDEOS } from "@/lib/testimonials";
import { PROGRAMS } from "@/lib/programs-data";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Students",
  description:
    "Study in Turkey with GlobeTrek Consultants. See the programs and universities available to Pakistani students, and how we guide you from application to visa.",
  alternates: { canonical: "/students" },
};

const UNIVERSITY_COUNT = new Set(PROGRAMS.map((p) => p.universityId)).size;

const JOURNEY = [
  { n: "01", title: "Free consultation",   body: "Tell us your degree, budget and goals. A counsellor shortlists suitable programs." },
  { n: "02", title: "Choose & apply",      body: "We prepare and submit your application, and track the university's response." },
  { n: "03", title: "Acceptance & visa",   body: "We guide your documents and visa application step by step." },
  { n: "04", title: "Arrive in Turkey",    body: "Airport pickup, accommodation support and residence-permit (TRC) help on arrival." },
];

export default function StudentsPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-16">
        <div className="container-gtc text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">
            For Students
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
            Your Journey to Study in Turkey
          </h1>
          <p className="text-white/65 text-lg leading-relaxed">
            From your first question to your first day on campus — here is how GlobeTrek guides you.
          </p>
        </div>

        <div className="container-gtc mt-12">
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { value: PROGRAMS.length.toLocaleString("en-US"), label: "Programs" },
              { value: String(UNIVERSITY_COUNT),                label: "Universities" },
              { value: "4",                                     label: "Degree Levels" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey ──────────────────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">How it works</p>
            <h2 className="text-3xl font-bold text-navy font-display">From inquiry to arrival</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {JOURNEY.map((s) => (
              <div key={s.n} className="bg-white border border-border rounded-2xl p-6">
                <p className="text-3xl font-bold text-gold/70 font-display mb-2">{s.n}</p>
                <h3 className="font-bold text-navy mb-1.5">{s.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Real testimonials (only when added in lib/testimonials.ts) ── */}
      {TESTIMONIALS.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-gtc">
            <div className="mb-10 text-center">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">Student Reviews</p>
              <h2 className="text-3xl font-bold text-navy font-display">What Our Students Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="bg-surface border border-border rounded-2xl p-6 flex flex-col">
                  <Quote size={20} className="text-gold mb-3" />
                  <blockquote className="text-sm text-navy/70 leading-relaxed flex-1">{t.quote}</blockquote>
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
          </div>
        </section>
      )}

      {/* ── Real video testimonials (only when added) ────────────── */}
      {VIDEOS.length > 0 && (
        <section className="py-20 bg-[#080f30]">
          <div className="container-gtc">
            <h2 className="text-3xl font-bold text-white font-display text-center mb-10">Hear It From Them Directly</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VIDEOS.map((v) => (
                <div key={v.id} className="rounded-2xl overflow-hidden border border-white/10">
                  <div className="aspect-video">
                    <iframe
                      src={v.embedUrl}
                      title={v.title}
                      loading="lazy"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <p className="p-4 text-sm text-white/70">{v.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-py bg-surface border-t border-border">
        <div className="container-gtc text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-navy font-display mb-3">Ready to start?</h2>
          <p className="text-navy/60 text-sm mb-8 leading-relaxed">
            Tell us what you want to study. We&apos;ll show you the programs and costs, free of charge.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/apply"
              className="px-7 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              Apply Now
            </Link>
            <a
              href={waLink("Hi, I'd like to know more about studying in Turkey.")}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-xl border border-navy/20 text-navy font-semibold text-sm hover:bg-navy hover:text-white hover:border-navy transition-all"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/programs"
              className="px-7 py-3 rounded-xl border border-navy/20 text-navy font-semibold text-sm hover:bg-navy hover:text-white hover:border-navy transition-all"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
