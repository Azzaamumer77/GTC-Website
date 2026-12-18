import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  Plane,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Careers — GlobeTrek Consultants",
  description:
    "Join the GlobeTrek Consultants team. We're hiring study-abroad counsellors, visa officers, marketing executives, and more. Work with a purpose-driven team in Lahore.",
  alternates: { canonical: "/careers" },
};

const WA_APPLY = "https://wa.me/923238489843?text=Hi%2C%20I%27m%20interested%20in%20applying%20for%20a%20role%20at%20GlobeTrek%20Consultants.";

/* ── Culture values ─────────────────────────────────────────────── */
const CULTURE = [
  {
    icon:  GraduationCap,
    title: "Student-First",
    body:
      "Every decision we make — from which universities to partner with to how we handle a visa rejection — is guided by one question: what is best for the student? We measure our success by theirs.",
  },
  {
    icon:  Heart,
    title: "Impact-Driven",
    body:
      "Changing a student's life trajectory is not a small thing. Our team understands the weight of what they do and finds genuine meaning in helping families realise their study-abroad dreams.",
  },
  {
    icon:  TrendingUp,
    title: "Growth Mindset",
    body:
      "We invest heavily in training, certifications, and career development. Junior counsellors grow into senior roles. Marketing staff build real digital skills. We grow people, not just revenue.",
  },
] as const;

/* ── Benefits ───────────────────────────────────────────────────── */
const BENEFITS = [
  { icon: Star,       label: "Competitive Salary",        desc: "Market-rate pay reviewed annually with performance bonuses."          },
  { icon: Shield,     label: "Health Insurance",           desc: "Full outpatient and inpatient coverage for you and your family."       },
  { icon: TrendingUp, label: "Annual Bonus",               desc: "Performance-linked bonus paid at year-end based on team results."      },
  { icon: Plane,      label: "Travel Opportunities",       desc: "University familiarisation trips to Turkey, Malaysia, and the UK."     },
  { icon: BookOpen,   label: "Training & Certifications",  desc: "Sponsored ICEF, QISAN, and British Council certification programmes."  },
  { icon: Clock,      label: "Flexible Hours",             desc: "Core hours with flexibility — we trust you to manage your workload."   },
  { icon: Users,      label: "Team Events & Retreats",     desc: "Quarterly team events, annual retreat, and celebration dinners."       },
  { icon: Briefcase,  label: "Career Progression",         desc: "Clear promotion pathways from associate to senior to manager level."   },
] as const;

/* ── Open positions ─────────────────────────────────────────────── */
const POSITIONS = [
  {
    title:      "Study Abroad Counsellor",
    type:       "Full-time",
    location:   "Lahore (On-site)",
    dept:       "Counselling",
    level:      "Mid-level",
    description:
      "Work directly with students and families to assess academic profiles, recommend universities, and manage end-to-end application processes for Turkey, UK, Malaysia, and Canada.",
    requirements: [
      "2+ years experience in student counselling or education consultancy",
      "Knowledge of international university admissions and visa requirements",
      "Strong communication skills in Urdu and English",
    ],
    open: true,
  },
  {
    title:      "Visa Documentation Officer",
    type:       "Full-time",
    location:   "Lahore (On-site)",
    dept:       "Visa & Compliance",
    level:      "Junior / Mid",
    description:
      "Prepare, review, and submit student visa documentation for Turkish, UK, Malaysian, and Canadian embassies. Monitor applications, respond to embassy queries, and maintain a 98%+ approval rate.",
    requirements: [
      "Experience with student or skilled worker visa documentation",
      "Meticulous attention to detail — zero tolerance for document errors",
      "Familiarity with Turkish Embassy (Islamabad) processes is a strong plus",
    ],
    open: true,
  },
  {
    title:      "University Relations Manager",
    type:       "Full-time",
    location:   "Lahore / Travel Required",
    dept:       "Partnerships",
    level:      "Senior",
    description:
      "Manage and expand GlobeTrek's network of partner universities across Turkey, UK, Malaysia, Canada, and Europe. Negotiate MOU terms, represent GlobeTrek at international education fairs, and onboard new university partners.",
    requirements: [
      "3+ years in international education partnerships or business development",
      "Existing relationships with universities in Turkey or the UK preferred",
      "Willingness to travel internationally for education fairs and partner visits",
    ],
    open: true,
  },
  {
    title:      "Digital Marketing Executive",
    type:       "Full-time",
    location:   "Lahore (Hybrid)",
    dept:       "Marketing",
    level:      "Mid-level",
    description:
      "Drive GlobeTrek's digital presence — manage SEO, Google Ads, Meta campaigns, and content strategy. Build lead generation funnels targeting prospective study-abroad students in Pakistan.",
    requirements: [
      "2+ years in digital marketing — SEO, PPC, and social media advertising",
      "Proficiency in Google Ads, Meta Business Suite, and Google Analytics",
      "Understanding of the Pakistani education market is a major advantage",
    ],
    open: true,
  },
  {
    title:      "Social Media & Content Coordinator",
    type:       "Part-time / Contract",
    location:   "Lahore / Remote",
    dept:       "Marketing",
    level:      "Junior",
    description:
      "Create and schedule engaging social media content for Instagram, TikTok, and YouTube. Produce student testimonial content, destination reels, and educational explainer videos.",
    requirements: [
      "Strong video editing and graphic design skills (CapCut, Canva, or Premiere)",
      "Active personal social media presence with understanding of short-form content trends",
      "Knowledge of study-abroad lifestyle content is a strong plus",
    ],
    open: true,
  },
  {
    title:      "Operations Coordinator",
    type:       "Full-time",
    location:   "Lahore (On-site)",
    dept:       "Operations",
    level:      "Junior / Mid",
    description:
      "Coordinate the operational side of student journeys — airport pickups, accommodation bookings, TRC scheduling, and CRM data entry. Be the backbone that keeps everything running smoothly.",
    requirements: [
      "1+ year in operations, admin, or logistics coordination",
      "Excellent organisational skills and proficiency in spreadsheets / CRM tools",
      "Comfortable handling WhatsApp-based student coordination",
    ],
    open: true,
  },
] as const;

/* ── Dept colour ────────────────────────────────────────────────── */
const DEPT_COLORS: Record<string, string> = {
  "Counselling":       "bg-gtc-blue/10 text-gtc-blue",
  "Visa & Compliance": "bg-teal/10 text-teal",
  "Partnerships":      "bg-gold/10 text-gold",
  "Marketing":         "bg-purple-100 text-purple-700",
  "Operations":        "bg-navy/8 text-navy/60",
};

const TYPE_COLORS: Record<string, string> = {
  "Full-time":            "bg-emerald-50 text-emerald-700",
  "Part-time / Contract": "bg-amber-50 text-amber-700",
};

export default function CareersPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-16">
        <div className="container-gtc max-w-2xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">
            Join Our Team
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
            Careers at GlobeTrek
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Help thousands of students achieve their study-abroad dreams. Join a team that measures its success by the lives it changes.
          </p>
        </div>

        {/* Stats */}
        <div className="container-gtc mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { value: "30+",    label: "Team Members"         },
              { value: "10+ yrs", label: "In Business"         },
              { value: "Lahore", label: "Headquarters"         },
              { value: "6",      label: "Open Positions"       },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Company Culture ──────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">
              Our Values
            </p>
            <h2 className="text-3xl font-bold text-navy font-display">Company Culture</h2>
            <p className="text-navy/50 text-sm mt-3 max-w-lg mx-auto">
              We&apos;re not a factory. We&apos;re a team of counsellors, marketers, and operators who genuinely care about students&apos; futures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CULTURE.map(c => (
              <div key={c.title} className="bg-white rounded-2xl p-6 border border-border hover:shadow-md hover:border-navy/15 transition-all">
                <span className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-4">
                  <c.icon size={22} className="text-navy/60" />
                </span>
                <h3 className="text-base font-bold text-navy font-display mb-2">{c.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-gtc">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">
              What We Offer
            </p>
            <h2 className="text-3xl font-bold text-navy font-display">Benefits & Perks</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BENEFITS.map(b => (
              <div key={b.label} className="p-5 rounded-2xl bg-surface border border-border hover:border-navy/20 hover:shadow-sm transition-all">
                <span className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center mb-3">
                  <b.icon size={18} className="text-navy/50" />
                </span>
                <p className="text-sm font-bold text-navy mb-1.5">{b.label}</p>
                <p className="text-xs text-navy/55 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open Positions ───────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">
              We&apos;re Hiring
            </p>
            <h2 className="text-3xl font-bold text-navy font-display">Open Positions</h2>
            <p className="text-navy/50 text-sm mt-2">
              {POSITIONS.filter(p => p.open).length} open roles · Lahore, Pakistan
            </p>
          </div>

          <div className="space-y-4">
            {POSITIONS.map(pos => (
              <div key={pos.title} className="bg-white rounded-2xl border border-border p-6 hover:shadow-md hover:border-navy/15 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">

                  {/* Left content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DEPT_COLORS[pos.dept] ?? ""}`}>
                        {pos.dept}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[pos.type] ?? ""}`}>
                        {pos.type}
                      </span>
                      <span className="text-[10px] text-navy/35 font-medium">{pos.level}</span>
                    </div>

                    <h3 className="text-base font-bold text-navy font-display mb-1">{pos.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-navy/45 mb-3">
                      <MapPin size={11} />
                      {pos.location}
                    </div>

                    <p className="text-sm text-navy/60 leading-relaxed mb-4">{pos.description}</p>

                    <ul className="space-y-1.5">
                      {pos.requirements.map(r => (
                        <li key={r} className="flex items-start gap-2 text-xs text-navy/55">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Apply button */}
                  <div className="sm:flex-shrink-0">
                    <a
                      href={`${WA_APPLY}&text=${encodeURIComponent(`Hi, I'm interested in the ${pos.title} role at GlobeTrek Consultants.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-xs transition-colors whitespace-nowrap"
                    >
                      Apply Now <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Application CTA ──────────────────────────────────── */}
      <section className="section-py bg-navy-gradient">
        <div className="container-gtc max-w-xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">
            Don&apos;t See the Right Role?
          </p>
          <h2 className="text-3xl font-bold text-white font-display mb-3">
            Send Us Your CV Anyway
          </h2>
          <p className="text-white/55 text-sm mb-8 leading-relaxed">
            We&apos;re always open to hearing from talented people who believe in our mission. Send your CV and a short note about what you&apos;d bring to the team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={WA_APPLY}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bc5a] text-white font-bold text-sm transition-colors shadow-md"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Send via WhatsApp
            </a>
            <a
              href="mailto:careers@globetrekconsultants.com"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Email Your CV
            </a>
          </div>
          <p className="text-white/30 text-xs mt-6">
            careers@globetrekconsultants.com
          </p>
        </div>
      </section>
    </>
  );
}
