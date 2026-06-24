import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  Globe,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — GlobeTrek Consultants",
  description:
    "GlobeTrek Consultants is Pakistan's leading Turkey-specialist study-abroad consultancy. Based in Lahore, we have placed 5,000+ students in Turkish universities with a 98% visa approval rate.",
  alternates: { canonical: "/about" },
};

const STATS = [
  { value: "5,000+", label: "Students Placed"    },
  { value: "98%",    label: "Visa Approval Rate" },
  { value: "20+",    label: "Partner Universities" },
  { value: "10+",    label: "Years of Experience" },
];

const VALUES = [
  {
    icon:  Heart,
    title: "Student-First",
    body:  "Every decision we make is guided by what is best for the student — not the commission. We only recommend programs that genuinely match a student's academic profile and goals.",
  },
  {
    icon:  CheckCircle2,
    title: "Transparency",
    body:  "No hidden fees, no false promises. Before any application is submitted, we give every student a complete picture of tuition costs, living expenses, and the full process timeline.",
  },
  {
    icon:  Award,
    title: "Excellence",
    body:  "Our 98% first-time visa approval rate is not an accident. It comes from our team's obsessive attention to documentation detail and deep familiarity with Turkish embassy requirements.",
  },
  {
    icon:  Globe,
    title: "Deep Turkey Expertise",
    body:  "We are specialists, not generalists. Our entire operation is built around Turkey. Our counsellors live and breathe Turkish admissions, scholarships, and immigration law.",
  },
];

const TEAM = [
  {
    name:    "Azzaam Umer",
    role:    "Founder & CEO",
    bio:     "A Turkey graduate himself, Azzaam founded GlobeTrek after recognising the lack of reliable, Pakistan-based consultancies specialising in Turkey. He has personally overseen 3,000+ student placements.",
    initials: "AU",
    color:   "bg-[#111749]",
  },
  {
    name:    "Admissions Team",
    role:    "University Consultants",
    bio:     "Our team of certified education consultants has processed applications to 20+ Turkish universities. Several team members are themselves Turkey graduates, giving students peer-level insights.",
    initials: "AT",
    color:   "bg-[#0D7C66]",
  },
  {
    name:    "Visa Department",
    role:    "Visa Processing Officers",
    bio:     "Dedicated visa officers with years of experience preparing Turkish student visa applications from Pakistan. The team has a near-perfect record across both the Islamabad and Karachi missions.",
    initials: "VD",
    color:   "bg-[#2b3799]",
  },
];

const MILESTONES = [
  { year: "2014", event: "GlobeTrek founded in Lahore with a focus on Turkey study consultancy" },
  { year: "2016", event: "First 100 students placed at Turkish universities" },
  { year: "2018", event: "Formal partnership agreements signed with 10+ Turkish institutions" },
  { year: "2020", event: "Expanded to full-service model: admissions, visa, airport pickup, TRC, housing" },
  { year: "2022", event: "2,500th student placed — surpassing all Turkey-focused Pakistan consultancies" },
  { year: "2024", event: "5,000+ cumulative students placed; 98% visa approval rate maintained" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <div className="bg-navy-gradient py-10 lg:py-16 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gtc-blue opacity-20 blur-[120px] pointer-events-none -translate-y-1/3 translate-x-1/4"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal opacity-15 blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/4"
        />
        <div className="container-gtc relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">Our Story</p>
          <h1
            className="font-display font-bold text-white mb-4 leading-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
          >
            Pakistan&apos;s Most Trusted
            <br className="hidden sm:block" />
            Turkey Study Consultancy
          </h1>
          <p className="text-white/55 text-[15px] max-w-xl mb-10 leading-relaxed">
            Since 2014, GlobeTrek Consultants has helped over 5,000 Pakistani students
            build their futures at Turkey&apos;s best universities. We are not a generic
            study-abroad agent — we are Turkey specialists.
          </p>
          <div className="flex flex-wrap gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mission ───────────────────────────────────────────────── */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">Our Mission</p>
              <h2
                className="font-display font-bold text-navy leading-tight mb-5"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              >
                Make Turkish Education
                <br />
                Accessible to Every Pakistani Student
              </h2>
              <p className="text-navy/65 leading-relaxed mb-5 text-[15px]">
                Turkey offers world-class education at a fraction of the cost of Western institutions.
                Yet most Pakistani students never discover it because information is scarce,
                unreliable, or buried behind consultancies more interested in commissions than outcomes.
              </p>
              <p className="text-navy/65 leading-relaxed text-[15px]">
                GlobeTrek exists to change that. We provide honest, accurate, end-to-end support
                that puts every student in the best possible position — from their first inquiry
                through to graduation day in Istanbul or Ankara.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: GraduationCap, label: "University Admissions",   color: "bg-[#111749]" },
                { icon: Globe,         label: "Visa Processing",          color: "bg-[#0D7C66]" },
                { icon: MapPin,        label: "On-Ground Support",        color: "bg-[#2b3799]" },
                { icon: Users,         label: "Alumni Community",         color: "bg-[#f5a623]" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`${item.color} rounded-2xl p-5 flex flex-col gap-3`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon size={18} className="text-white" />
                    </div>
                    <p className="text-white font-semibold text-sm leading-tight">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────── */}
      <section className="bg-surface py-14 lg:py-20">
        <div className="container-gtc">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">What We Stand For</p>
            <h2
              className="font-display font-bold text-navy leading-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
            >
              Our Core Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white rounded-2xl border border-border p-6">
                  <div className="w-10 h-10 rounded-xl bg-navy/8 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-navy" />
                  </div>
                  <h3 className="font-bold text-navy text-sm mb-2">{v.title}</h3>
                  <p className="text-navy/60 text-xs leading-relaxed">{v.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────────── */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-gtc">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">The People Behind GlobeTrek</p>
            <h2
              className="font-display font-bold text-navy leading-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
            >
              Our Team
            </h2>
            <p className="text-navy/55 text-[15px] mt-4 leading-relaxed">
              GlobeTrek is run by a close-knit team of Turkey specialists — many of whom are
              Turkey graduates themselves.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {TEAM.map((t) => (
              <div key={t.name} className="bg-surface rounded-2xl border border-border p-6">
                <div className={`w-14 h-14 rounded-2xl ${t.color} flex items-center justify-center mb-4`}>
                  <span className="text-white font-bold text-lg">{t.initials}</span>
                </div>
                <h3 className="font-bold text-navy text-sm mb-0.5">{t.name}</h3>
                <p className="text-[11px] font-semibold text-gold mb-3">{t.role}</p>
                <p className="text-navy/60 text-xs leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────────────── */}
      <section className="bg-surface py-14 lg:py-20">
        <div className="container-gtc">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">How We Got Here</p>
            <h2
              className="font-display font-bold text-navy leading-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
            >
              A Decade of Student Placements
            </h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border" aria-hidden />
              <div className="space-y-6">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="flex gap-5">
                    <div className="w-16 flex-shrink-0 flex flex-col items-center pt-1">
                      <div className="w-4 h-4 rounded-full bg-gold border-2 border-white shadow-sm z-10" />
                    </div>
                    <div className="pb-2">
                      <span className="text-[11px] font-bold text-gold uppercase tracking-widest">{m.year}</span>
                      <p className="text-sm text-navy/70 leading-snug mt-0.5">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Office ────────────────────────────────────────────────── */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">Visit Us</p>
              <h2
                className="font-display font-bold text-navy leading-tight mb-5"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              >
                Our Lahore Office
              </h2>
              <p className="text-navy/65 leading-relaxed mb-6 text-[15px]">
                Our main office is in Lahore. Walk-in consultations are welcome during business hours.
                All meetings are free of charge and carry no obligation.
              </p>
              <div className="space-y-4">
                {[
                  { icon: MapPin,        label: "Address",       value: "Lahore, Punjab, Pakistan" },
                  { icon: Phone,         label: "WhatsApp",      value: "+92 323 848 9843"          },
                  { icon: Building2,     label: "Hours",         value: "Mon–Sat, 10am–7pm PKT"    },
                  { icon: Star,          label: "Languages",     value: "Urdu, English"            },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon size={14} className="text-navy/50" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-navy/35 uppercase tracking-wide">{item.label}</p>
                        <p className="text-sm text-navy/70 font-medium">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA panel */}
            <div className="bg-navy-gradient rounded-3xl p-8 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Ready to Start?</p>
              <h3
                className="font-display font-bold leading-tight mb-4"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
              >
                Book a Free Consultation
              </h3>
              <p className="text-white/55 text-[15px] leading-relaxed mb-7">
                Speak with a Turkey specialist about your profile, shortlist programs,
                and get a clear picture of the entire process — at no cost and no obligation.
              </p>
              <div className="space-y-3">
                <a
                  href="https://wa.me/923238489843"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
                <Link
                  href="/programs"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-white/25 hover:border-white/50 text-white font-semibold text-sm transition-colors"
                >
                  Browse Programs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
