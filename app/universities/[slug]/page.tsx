import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ArrowRight, BookOpen, Building2,
  Calendar, Clock, DollarSign, GraduationCap,
  Globe, MapPin, Star,
} from "lucide-react";
import { fetchUniversities, fetchUniversity, fetchUniversityPrograms } from "@/lib/api";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const universities = await fetchUniversities();
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = await fetchUniversity(slug);
  if (!u) return {};
  return {
    title: `${u.name} — GlobeTrek Consultants`,
    description: u.description ?? `Explore ${u.programsCount} programs at ${u.name} in ${u.city}, ${u.country}. Apply via GlobeTrek Consultants.`,
    alternates: { canonical: `/universities/${slug}` },
  };
}

const DEGREE_COLOUR: Record<string, string> = {
  Bachelor: "bg-blue-100 text-blue-700",
  Master:   "bg-teal-100 text-teal-700",
  PhD:      "bg-purple-100 text-purple-700",
  Diploma:  "bg-amber-100 text-amber-700",
};

export default async function UniversityDetailPage({ params }: Props) {
  const { slug } = await params;
  const u = await fetchUniversity(slug);
  if (!u) notFound();
  const programs = await fetchUniversityPrograms(u.id);

  const degrees = [...new Set(programs.map((p) => p.degree))];
  const hasScholarship = programs.some((p) => p.scholarship);

  return (
    <div className="min-h-screen bg-surface">

      {/* ── Breadcrumb ──────────────────────────────────────────── */}
      <div className="bg-white border-b border-border">
        <div className="container-gtc py-3">
          <nav className="flex items-center gap-2 text-xs text-navy/40">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <span>/</span>
            <Link href="/universities" className="hover:text-navy transition-colors">Universities</Link>
            <span>/</span>
            <span className="text-navy/70">{u.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <div className="bg-navy-gradient py-14 lg:py-18">
        <div className="container-gtc">
          <Link
            href="/universities"
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Universities
          </Link>

          <div className="flex items-start gap-5 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              {u.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {u.isFeatured && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gold/20 text-gold">
                    <Star size={10} fill="currentColor" /> Featured
                  </span>
                )}
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white/70 capitalize">
                  {u.type}
                </span>
              </div>
              <h1 className="font-display font-bold text-white text-2xl lg:text-3xl leading-tight mb-2">
                {u.name}
              </h1>
              <p className="flex items-center gap-1.5 text-white/60 text-sm">
                <MapPin size={13} />
                {u.city}, {u.country}
              </p>
              {u.ranking && (
                <p className="text-gold text-sm font-semibold mt-1">{u.ranking}</p>
              )}
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { icon: <BookOpen size={14} />, label: "Programs",  value: u.programsCount },
              { icon: <GraduationCap size={14} />, label: "Degree Levels", value: degrees.length },
              ...(hasScholarship ? [{ icon: <Star size={14} />, label: "Scholarships",  value: "Available" }] : []),
              ...(u.website ? [{ icon: <Globe size={14} />, label: "Website", value: "Visit →", href: u.website }] : []),
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="text-white/40">{s.icon}</span>
                <div>
                  <p className="text-xs text-white/40">{s.label}</p>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold hover:text-gold/80">
                      {s.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-white">{s.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────────── */}
      <div className="container-gtc py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: About + Actions */}
          <div className="space-y-5">
            {u.description && (
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-bold text-navy text-sm mb-3 flex items-center gap-2">
                  <Building2 size={15} className="text-navy/40" /> About
                </h2>
                <p className="text-sm text-navy/60 leading-relaxed">{u.description}</p>
              </div>
            )}

            {degrees.length > 0 && (
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-bold text-navy text-sm mb-3">Degree Levels Offered</h2>
                <div className="flex flex-wrap gap-2">
                  {degrees.map((d) => (
                    <span
                      key={d}
                      className={cn(
                        "text-xs font-semibold px-3 py-1 rounded-full",
                        DEGREE_COLOUR[d] ?? "bg-gray-100 text-gray-600",
                      )}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-border p-6 space-y-3">
              <h2 className="font-bold text-navy text-sm mb-1">Apply Now</h2>
              <p className="text-xs text-navy/50 leading-relaxed">
                Get a free consultation to apply to {u.name} through GlobeTrek Consultants.
              </p>
              <Link
                href={`/apply?university=${encodeURIComponent(u.name)}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-all"
              >
                Book Free Consultation <ArrowRight size={14} />
              </Link>
              <Link
                href="/programs"
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-navy font-semibold text-sm hover:bg-surface transition-colors"
              >
                Browse All Programs
              </Link>
            </div>
          </div>

          {/* Right: Programs list */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-navy text-lg font-display">
                Programs at {u.name}
              </h2>
              <span className="text-sm text-navy/40">{programs.length} program{programs.length !== 1 ? "s" : ""}</span>
            </div>

            {programs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border py-16 text-center">
                <BookOpen size={32} className="text-navy/20 mx-auto mb-3" />
                <p className="text-sm text-navy/40">No programs listed yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {programs.map((p) => (
                  <Link
                    key={p.id}
                    href={`/programs/${p.slug}`}
                    className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:border-navy/20 transition-all flex items-start justify-between gap-4 group block"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className={cn(
                          "text-[11px] font-semibold px-2.5 py-0.5 rounded-full",
                          DEGREE_COLOUR[p.degree] ?? "bg-gray-100 text-gray-600",
                        )}>
                          {p.degree}
                        </span>
                        {p.scholarship && (
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-700 flex items-center gap-1">
                            <Star size={9} fill="currentColor" /> Scholarship
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-navy text-sm leading-snug mb-2 group-hover:text-gtc-blue transition-colors">
                        {p.name}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-xs text-navy/50">
                        <span className="flex items-center gap-1">
                          <Clock size={11} /> {p.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign size={11} /> {p.tuitionDisplay}
                        </span>
                        {p.intake.length > 0 && (
                          <span className="flex items-center gap-1">
                            <Calendar size={11} /> {p.intake.join(", ")}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-navy/25 group-hover:text-gtc-blue flex-shrink-0 mt-1 transition-colors" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
