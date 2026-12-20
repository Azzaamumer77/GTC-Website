import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock,
  DollarSign, GraduationCap, MapPin, Star,
} from "lucide-react";
import { fetchProgram, fetchPrograms } from "@/lib/api";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

/* Pre-build known slugs; ISR handles new programs added after build */
export async function generateStaticParams() {
  const programs = await fetchPrograms();
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await fetchProgram(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.degree} at ${p.universityName}`,
    description: `${p.degree} in ${p.name} at ${p.universityName}, ${p.city}. Duration: ${p.duration}. Tuition: ${p.tuitionDisplay}. Intake: ${p.intake.join(", ")}. ${p.scholarship ? "Scholarships available." : ""} Apply via GlobeTrek Consultants.`,
    alternates: { canonical: `/programs/${slug}` },
    openGraph: {
      title: `${p.name} — ${p.universityName}`,
      description: p.description,
      url: `/programs/${slug}`,
    },
  };
}

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const [p, allPrograms] = await Promise.all([fetchProgram(slug), fetchPrograms()]);
  if (!p) notFound();

  /* Related programs: same country or degree, excluding current */
  const related = allPrograms.filter(
    (x) => x.id !== p.id && (x.country === p.country || x.degree === p.degree)
  ).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="bg-surface border-b border-border">
        <div className="container-gtc py-3 flex items-center gap-2 text-xs text-navy/50">
          <Link href="/"        className="hover:text-navy transition-colors">Home</Link>
          <span>/</span>
          <Link href="/programs" className="hover:text-navy transition-colors">Programs</Link>
          <span>/</span>
          <span className="text-navy font-medium truncate">{p.name}</span>
        </div>
      </div>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <div className="bg-navy-gradient py-12 lg:py-16">
        <div className="container-gtc">
          <Link href="/programs" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-xs mb-6 transition-colors">
            <ArrowLeft size={13} /> Back to programs
          </Link>

          <div className="flex items-start gap-5">
            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0", p.universityColor)}>
              {p.universityInitials}
            </div>
            <div>
              <p className="text-white/50 text-sm mb-1">{p.universityName}</p>
              <h1 className="font-display font-bold text-white text-2xl lg:text-4xl mb-3 leading-tight">
                {p.name}
              </h1>
              <div className="flex flex-wrap gap-3 text-sm text-white/60">
                <span className="flex items-center gap-1.5"><GraduationCap size={14} /> {p.degree}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} /> {p.city}, {p.country}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {p.duration}</span>
                {p.ranking && <span className="text-gold font-medium">{p.ranking}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ───────────────────────────────────────────────── */}
      <div className="container-gtc py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-lg font-bold text-navy mb-3 font-display">About this Program</h2>
              <p className="text-navy/65 leading-relaxed">{p.description}</p>
              {p.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-navy/60">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-lg font-bold text-navy mb-4 font-display">Program Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: GraduationCap, label: "Degree", value: p.degree },
                  { icon: Clock,         label: "Duration", value: p.duration },
                  { icon: GraduationCap, label: "Language", value: p.language },
                  { icon: DollarSign,    label: "Tuition Fee", value: p.tuitionDisplay },
                  { icon: Calendar,      label: "Intake", value: p.intake.join(", ") },
                  { icon: MapPin,        label: "Location", value: `${p.city}, ${p.country}` },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="flex items-start gap-3 p-4 rounded-xl border border-border">
                      <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-navy/50" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/40">{row.label}</p>
                        <p className="text-sm font-semibold text-navy">{row.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {p.scholarship && (
              <section className="p-5 rounded-2xl bg-teal/5 border border-teal/20">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={16} className="text-teal fill-teal" />
                  <h3 className="font-bold text-teal">Scholarship Available</h3>
                </div>
                <p className="text-sm text-navy/65">{p.scholarshipNote ?? "Scholarships available for eligible international students. Contact our counsellors for details."}</p>
              </section>
            )}
          </div>

          {/* Sidebar — Apply CTA */}
          <div className="space-y-4">
            <div className="bg-white border border-border rounded-2xl p-6 sticky top-24">
              <p className="text-2xl font-bold text-navy font-display mb-1">{p.tuitionDisplay}</p>
              <p className="text-xs text-navy/40 mb-5">Annual tuition fee</p>

              <div className="space-y-2.5 mb-6">
                {[
                  `${p.degree} degree`,
                  `${p.duration} programme`,
                  `${p.intake.join(" & ")} intake`,
                  `Taught in ${p.language}`,
                  p.scholarship ? "Scholarships available" : "",
                ].filter(Boolean).map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-navy/65">
                    <CheckCircle2 size={14} className="text-teal flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <Link
                href={`/apply?program=${encodeURIComponent(p.slug)}`}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-md"
              >
                Apply Now <ArrowRight size={15} />
              </Link>
              <Link
                href={`/apply?program=${encodeURIComponent(p.slug)}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-navy/15 text-navy font-semibold text-sm hover:bg-surface transition-colors mt-2"
              >
                Free Consultation
              </Link>

              <p className="text-[11px] text-navy/35 text-center mt-4">
                No application fee · Same-day response
              </p>
            </div>
          </div>
        </div>

        {/* Related programs */}
        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-border">
            <h2 className="text-xl font-bold text-navy font-display mb-6">Related Programs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/programs/${r.slug}`}
                  className="group p-5 rounded-2xl border border-border hover:border-navy/20 hover:shadow-md transition-all"
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold mb-3", r.universityColor)}>
                    {r.universityInitials}
                  </div>
                  <p className="text-[11px] text-navy/40 mb-1">{r.universityName}</p>
                  <p className="font-bold text-navy text-sm mb-2 group-hover:text-gtc-blue transition-colors">{r.name}</p>
                  <div className="flex items-center gap-3 text-xs text-navy/50">
                    <span>{r.degree}</span>
                    <span>{r.tuitionDisplay}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
