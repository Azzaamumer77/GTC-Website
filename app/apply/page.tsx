import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, GraduationCap, MapPin } from "lucide-react";
import InquiryForm from "@/components/forms/InquiryForm";
import { fetchProgram } from "@/lib/api";

export const metadata: Metadata = {
  title: "Apply Now — Free Consultation",
  description:
    "Apply to universities in Turkey with GlobeTrek Consultants. Tell us about yourself and a counsellor will contact you within 24 hours — free, no obligation.",
  alternates: { canonical: "/apply" },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function ApplyPage({ searchParams }: Props) {
  const params      = await searchParams;
  const programSlug = first(params.program).slice(0, 200);
  const uniParam    = first(params.university).slice(0, 200);

  const program = programSlug ? await fetchProgram(programSlug) : null;

  const initial = {
    destination: "Turkey",
    university:  program?.universityName ?? uniParam,
    program:     program?.name ?? "",
  };

  return (
    <>
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-14">
        <div className="container-gtc text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">Apply Now</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
            Start Your Application
          </h1>
          <p className="text-white/65 text-lg leading-relaxed">
            Share a few details and a counsellor will contact you within 24 hours to guide you
            through admission, scholarships and your visa — free, no obligation.
          </p>
        </div>
      </section>

      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-[1fr_360px] gap-8 max-w-5xl mx-auto items-start">
            <div className="bg-white border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
              <InquiryForm variant="consultation" initial={initial} />
            </div>

            <aside className="space-y-4">
              {program && (
                <div className="bg-white border border-border rounded-2xl p-6">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">You&apos;re applying to</p>
                  <h2 className="font-bold text-navy leading-snug mb-1">{program.name}</h2>
                  <p className="text-sm text-navy/55 mb-4">{program.universityName}</p>
                  <ul className="space-y-2 text-sm text-navy/65">
                    <li className="flex items-center gap-2"><GraduationCap size={14} className="text-teal" /> {program.degree} · {program.language}</li>
                    <li className="flex items-center gap-2"><Clock size={14} className="text-teal" /> {program.duration}</li>
                    <li className="flex items-center gap-2"><MapPin size={14} className="text-teal" /> {program.city}, {program.country}</li>
                  </ul>
                  <p className="text-xl font-bold text-navy font-display mt-4">{program.tuitionDisplay}</p>
                  <Link href={`/programs/${program.slug}`} className="text-xs font-semibold text-gtc-blue hover:underline">
                    View program details
                  </Link>
                </div>
              )}

              <div className="bg-white border border-border rounded-2xl p-6">
                <h2 className="font-bold text-navy text-sm mb-3">What happens next</h2>
                <ul className="space-y-2.5 text-sm text-navy/65">
                  {[
                    "A counsellor reviews your details",
                    "We call or WhatsApp you within 24 hours",
                    "We shortlist programs and scholarships for you",
                    "We handle your application and visa",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-teal flex-shrink-0 mt-0.5" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
