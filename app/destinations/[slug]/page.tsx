import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown, CheckCircle2, ArrowRight } from "lucide-react";
import { getDestination, DESTINATIONS } from "@/lib/destinations-data";
import type { Destination, DestinationUniversity, AdmissionStep } from "@/lib/destinations-data";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DESTINATIONS.map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return {
    title:       `Study in ${d.name} — GlobeTrek Consultants`,
    description: d.metaDescription,
    alternates:  { canonical: `/destinations/${d.slug}` },
  };
}

/* ── Section heading ──────────────────────────────────────────── */
function SectionHeading({ eyebrow, title, center }: { eyebrow: string; title: string; center?: boolean }) {
  return (
    <div className={cn("mb-10", center && "text-center")}>
      <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">{eyebrow}</p>
      <h2 className="text-2xl lg:text-3xl font-bold text-navy font-display">{title}</h2>
    </div>
  );
}

/* ── University card ──────────────────────────────────────────── */
function UniCard({ u }: { u: DestinationUniversity }) {
  return (
    <div className="bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:border-navy/20 transition-all flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ backgroundColor: u.color }}
        >
          {u.initials}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-navy leading-tight">{u.name}</p>
          <p className="text-[10px] text-navy/45 mt-0.5">{u.type} · {u.city}</p>
        </div>
      </div>
      {u.ranking && (
        <span className="self-start text-[10px] font-bold uppercase tracking-wide bg-gold/10 text-gold px-2 py-0.5 rounded-full">
          {u.ranking}
        </span>
      )}
      <ul className="space-y-2">
        {u.highlights.map(h => (
          <li key={h} className="flex items-start gap-2 text-xs text-navy/65 leading-snug">
            <CheckCircle2 size={13} className="text-teal flex-shrink-0 mt-0.5" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Admission step ───────────────────────────────────────────── */
function StepItem({ s, last }: { s: AdmissionStep; last: boolean }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <span className="w-9 h-9 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
          {s.n}
        </span>
        {!last && <div className="w-px flex-1 bg-border mt-2 min-h-[32px]" />}
      </div>
      <div className="pb-8 min-w-0">
        <div className="flex items-baseline gap-3 flex-wrap mb-1">
          <p className="text-sm font-bold text-navy">{s.title}</p>
          <span className="text-[10px] font-semibold text-navy/35 bg-surface px-2 py-0.5 rounded-full border border-border">
            {s.duration}
          </span>
        </div>
        <p className="text-sm text-navy/60 leading-relaxed">{s.body}</p>
      </div>
    </div>
  );
}

/* ── Quick nav ────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { href: "#universities", label: "Universities"    },
  { href: "#costs",        label: "Costs"           },
  { href: "#scholarships", label: "Scholarships"    },
  { href: "#student-life", label: "Student Life"    },
  { href: "#admission",    label: "Admission"       },
  { href: "#faqs",         label: "FAQs"            },
];

/* ── Page ─────────────────────────────────────────────────────── */
export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const d: Destination | undefined = getDestination(slug);
  if (!d) notFound();

  const WA_LINK = `https://wa.me/923238489843?text=Hi%2C%20I%27m%20interested%20in%20studying%20in%20${encodeURIComponent(d.name)}`;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className={cn("bg-gradient-to-br pt-32 lg:pt-36 pb-16", d.gradient)}>
        <div className="container-gtc">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl leading-none">{d.flag}</span>
              <p className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                Study Destination
              </p>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
              Study in {d.name}
            </h1>
            <p className="text-white/65 text-lg leading-relaxed mb-8">{d.tagline}</p>

            <div className="flex flex-wrap gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bc5a] text-white font-bold text-sm transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ask a Counsellor
              </a>
              <Link
                href="/programs"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-colors border border-white/20"
              >
                Browse Programs <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-3xl">
            {d.stats.map(s => (
              <div key={s.label} className="bg-white/10 rounded-xl p-4">
                <p className="text-xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sticky quick nav ─────────────────────────────────── */}
      <div className="sticky top-[64px] lg:top-[68px] z-30 bg-white border-b border-border shadow-sm">
        <div className="container-gtc">
          <nav className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-hide" aria-label="Page sections">
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-navy/60 hover:text-navy hover:bg-surface transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ── Universities ─────────────────────────────────────── */}
      <section id="universities" className="section-py bg-surface scroll-mt-24">
        <div className="container-gtc">
          <SectionHeading eyebrow="Partner Universities" title={`Top Universities in ${d.name}`} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {d.universities.map(u => <UniCard key={u.name} u={u} />)}
          </div>
          <div className="mt-6 text-center">
            <Link
              href={`/programs?country=${encodeURIComponent(d.name)}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gtc-blue hover:text-navy transition-colors"
            >
              Browse all {d.name} programs <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Costs ────────────────────────────────────────────── */}
      <section id="costs" className="section-py bg-white scroll-mt-24">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">

            {/* Left: summary */}
            <div>
              <SectionHeading eyebrow="Cost of Study" title="Understanding Your Budget" />
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-2xl bg-surface border border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-navy/35 mb-1">Annual Tuition</p>
                  <p className="text-xl font-bold text-navy">{d.costs.tuition}</p>
                </div>
                <div className="p-4 rounded-2xl bg-surface border border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-navy/35 mb-1">Monthly Living</p>
                  <p className="text-xl font-bold text-navy">{d.costs.living}</p>
                </div>
                <div className="p-4 rounded-2xl bg-gold/8 border border-gold/20">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold mb-1">All-In Estimate</p>
                  <p className="text-xl font-bold text-navy">{d.costs.estimate}</p>
                </div>
              </div>
              <p className="text-sm text-navy/55 leading-relaxed">{d.costs.note}</p>
            </div>

            {/* Right: breakdown table */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-navy/35 mb-4">Detailed Breakdown</p>
              <div className="rounded-2xl border border-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-surface">
                      <th className="text-left px-4 py-3 text-xs font-bold text-navy/50 uppercase tracking-wide">Item</th>
                      <th className="text-right px-4 py-3 text-xs font-bold text-navy/50 uppercase tracking-wide">Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.costs.items.map((item, i) => (
                      <tr key={item.item} className={cn("border-t border-border", i % 2 === 0 ? "bg-white" : "bg-surface/40")}>
                        <td className="px-4 py-3">
                          <p className="font-medium text-navy text-xs">{item.item}</p>
                          {item.note && <p className="text-[10px] text-navy/40 mt-0.5">{item.note}</p>}
                        </td>
                        <td className="px-4 py-3 text-right text-xs font-semibold text-navy/70 whitespace-nowrap">
                          {item.range}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Scholarships ─────────────────────────────────────── */}
      <section id="scholarships" className="section-py bg-surface scroll-mt-24">
        <div className="container-gtc">
          <SectionHeading eyebrow="Funding Opportunities" title={`Scholarships for ${d.name}`} center />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {d.scholarships.map(s => (
              <div key={s.name} className="bg-white rounded-2xl border border-border p-5 hover:shadow-sm hover:border-navy/15 transition-all">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="text-sm font-bold text-navy leading-snug">{s.name}</p>
                  <span className="text-[10px] font-bold uppercase tracking-wide bg-navy/5 text-navy/50 px-2 py-0.5 rounded-full flex-shrink-0">
                    {s.provider}
                  </span>
                </div>
                <p className="text-sm font-semibold text-teal mb-3">{s.amount}</p>
                <p className="text-xs text-navy/55 leading-relaxed">{s.eligibility}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Student Life ─────────────────────────────────────── */}
      <section id="student-life" className="section-py bg-white scroll-mt-24">
        <div className="container-gtc">
          <SectionHeading eyebrow="Life as a Student" title={`Student Life in ${d.name}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {d.studentLife.map(item => (
              <div key={item.title} className="p-5 rounded-2xl bg-surface border border-border hover:border-navy/20 hover:shadow-sm transition-all">
                <span className="text-3xl leading-none block mb-3">{item.emoji}</span>
                <p className="text-sm font-bold text-navy mb-2">{item.title}</p>
                <p className="text-xs text-navy/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Admission Process ────────────────────────────────── */}
      <section id="admission" className="section-py bg-surface scroll-mt-24">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">

            {/* Left: intro */}
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="How to Apply" title={`Admission Process for ${d.name}`} />
              <p className="text-sm text-navy/55 leading-relaxed mb-6">
                GlobeTrek handles every step from profile assessment to airport arrival. Here is the typical timeline for Pakistani students applying to {d.name}.
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-sm transition-colors"
              >
                Start Your Application <ArrowRight size={14} />
              </a>
            </div>

            {/* Right: steps */}
            <div className="pt-1">
              {d.admissionSteps.map((s, i) => (
                <StepItem key={s.n} s={s} last={i === d.admissionSteps.length - 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────── */}
      <section id="faqs" className="section-py bg-white scroll-mt-24">
        <div className="container-gtc max-w-3xl mx-auto">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" center />
          <div className="divide-y divide-border rounded-2xl border border-border overflow-hidden">
            {d.faqs.map(faq => (
              <details key={faq.q} className="group bg-white">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer select-none list-none">
                  <span className="text-sm font-semibold text-navy">{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className="text-navy/35 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm text-navy/60 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────── */}
      <section className="section-py bg-navy-gradient">
        <div className="container-gtc text-center max-w-xl mx-auto">
          <span className="text-4xl leading-none block mb-4">{d.flag}</span>
          <h2 className="text-3xl font-bold text-white font-display mb-3">
            Ready to Study in {d.name}?
          </h2>
          <p className="text-white/55 text-sm mb-8">
            Talk to a GlobeTrek counsellor today — free consultation, no commitment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bc5a] text-white font-bold text-sm transition-colors shadow-md"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Get Free Consultation
            </a>
            <Link
              href="/programs"
              className="px-6 py-3 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
