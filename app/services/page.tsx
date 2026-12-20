import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Home,
  Languages,
  MessageCircle,
  Plane,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "End-to-end study-abroad support: student admissions, visa processing, TRC preparation, airport pickup, free accommodation, and more. Turkey specialists.",
  alternates: { canonical: "/services" },
};

/* ── Service data ─────────────────────────────────────────────── */
const SERVICES = [
  {
    id:       "admissions",
    number:   "01",
    title:    "Student Admissions",
    tagline:  "From first inquiry to your acceptance letter",
    icon:     GraduationCap,
    gradient: "from-[#111749] to-[#2B3799]",
    accent:   "text-gtc-blue",
    intro:
      "We manage the entire university application process for Pakistani students pursuing a Bachelor's, Master's, PhD or Associate degree in Turkey. You tell us what you want to study; we shortlist suitable programs, prepare your application and follow it through to your offer letter.",
    includes: [
      "University and program shortlisting across Turkish cities",
      "Complete application form preparation",
      "Document translation and notarisation guidance",
      "Applications to several universities at once, so you have choices",
      "Diploma equivalency process support",
      "Offer letter follow-up and enrollment confirmation",
    ],
    callout: {
      label: "Key Intake Information",
      text:  "Most Turkish universities hold September and February intakes. We recommend submitting your application well before the deadline to keep your options open.",
    },
    steps: null,
  },
  {
    id:       "consultancy",
    number:   "02",
    title:    "Educational Consultancy",
    tagline:  "Personalised advice before you commit to anything",
    icon:     BookOpen,
    gradient: "from-[#0d1240] to-[#0e7490]",
    accent:   "text-teal",
    intro:
      "Before any application is submitted, our counsellors take the time to understand your academic record, language level, budget and career goals. We map your profile to the right universities and programs, so you choose with a clear picture of the costs and the road ahead.",
    includes: [
      "One-on-one profile assessment session",
      "Program comparison across Turkish state and private universities",
      "Scholarship eligibility check",
      "Full tuition fee and cost-of-living breakdown for Turkish cities",
      "English-medium vs. Turkish-medium program guidance",
      "Academic calendar, credit transfer and diploma recognition advice",
    ],
    callout: {
      label: "Our Approach",
      text:  "We start from your profile and goals, then recommend programs that fit — not the other way round.",
    },
    steps: null,
  },
  {
    id:       "scholarships",
    number:   "03",
    title:    "Scholarship Guidance",
    tagline:  "Find the funding you may be eligible for",
    icon:     Award,
    gradient: "from-[#7c2d12] to-[#c2410c]",
    accent:   "text-orange-600",
    intro:
      "Tuition in Turkey differs widely between universities, and many offer reductions for qualifying students. We check which university discounts, scholarships and government programmes you may be eligible for, explain what each one covers, and help you apply before the deadlines.",
    includes: [
      "Review of the tuition discounts and scholarships offered by your shortlisted programs",
      "Guidance on the Türkiye Scholarships (Türkiye Bursları) government programme and its application window",
      "Help gathering transcripts, recommendation letters and statements of purpose",
      "Clear comparison of tuition before and after each discount, including payment options",
      "Reminders for application deadlines and required documents",
      "Advice on your next options if a scholarship is not awarded",
    ],
    callout: {
      label: "Good to Know",
      text:  "Scholarship availability and amounts are set by each university or funding body and can change every year. We confirm the current terms with you before you apply.",
    },
    steps: null,
  },
  {
    id:       "test-prep",
    number:   "04",
    title:    "Test & Language Preparation",
    tagline:  "Know which tests you need — and be ready for them",
    icon:     Languages,
    gradient: "from-[#134e4a] to-[#0f766e]",
    accent:   "text-teal",
    intro:
      "Entry requirements depend on the university and the language of instruction. English-taught programs usually ask for proof of English proficiency, while Turkish-taught programs may ask for Turkish language proof or a preparatory year. We tell you what your chosen programs require and help you prepare for it.",
    includes: [
      "Checklist of the language and entrance requirements for each program on your shortlist",
      "Guidance on English proficiency options such as IELTS, TOEFL or a university's own English test",
      "Information on Turkish language preparatory (prep) year options and their cost",
      "Study planning and practice resources",
      "Help booking test dates and understanding the result you need",
      "Advice on whether a prep year is right for you",
    ],
    callout: {
      label: "Check Before You Book",
      text:  "Requirements vary by university and program. Talk to us before registering for any test so you only sit the one you actually need.",
    },
    steps: null,
  },
  {
    id:       "visa",
    number:   "05",
    title:    "Visa Processing",
    tagline:  "We know exactly what Turkish embassies want to see",
    icon:     FileText,
    gradient: "from-[#14532d] to-[#15803d]",
    accent:   "text-emerald-600",
    intro:
      "Turkish student visa applications from Pakistan involve multiple steps across the Turkish Embassy in Islamabad and the Turkish Consulate in Karachi. A single missing document or wrong format can cause delays or rejection. Our team prepares every document with care so your application is complete and correct the first time.",
    includes: [
      "Complete student visa document checklist and preparation",
      "Embassy or consulate appointment booking (Islamabad / Karachi)",
      "Bank statement and financial sponsor letter guidance",
      "Visa cover letter and personal statement drafting",
      "Pre-interview coaching and mock Q&A session",
      "Post-arrival guidance on student visa to İkamet (residence permit) conversion",
    ],
    callout: {
      label: "Our Approach",
      text:  "Every document is checked against the embassy checklist before submission, and you practise your interview with a counsellor first.",
    },
    steps: [
      { n: "01", label: "Document Collection" },
      { n: "02", label: "Embassy Appointment" },
      { n: "03", label: "Interview Preparation" },
      { n: "04", label: "Submission & Tracking" },
    ],
  },
  {
    id:       "pre-departure",
    number:   "06",
    title:    "Pre-Departure Briefing",
    tagline:  "Arrive in Turkey prepared and confident",
    icon:     ClipboardCheck,
    gradient: "from-[#1e3a8a] to-[#3b82f6]",
    accent:   "text-blue-600",
    intro:
      "A short briefing before you fly makes your first weeks in Turkey much easier. We walk you through what to pack, which documents to keep in your hand luggage, how money and phone access work, and what to expect when you land.",
    includes: [
      "Checklist of documents to carry: passport, visa, offer letter, payment receipts and copies",
      "Packing and luggage guidance for Turkey's seasons",
      "Overview of living costs, banking and sending money",
      "Mobile phone and internet setup on arrival",
      "Introduction to student life, transport and safety in your city",
      "Reminder of your next steps: university registration and residence permit (TRC)",
    ],
    callout: {
      label: "Before You Fly",
      text:  "Keep digital and paper copies of your passport, visa, offer letter and payment receipts, and send your flight details to your counsellor so we can arrange your pickup.",
    },
    steps: null,
  },
  {
    id:       "airport",
    number:   "07",
    title:    "Airport Pickup",
    tagline:  "A familiar face waiting when you land",
    icon:     Plane,
    gradient: "from-[#0f172a] to-[#1d4ed8]",
    accent:   "text-gtc-blue",
    intro:
      "Arriving in Istanbul alone for the first time — unfamiliar language, unfamiliar city — is one of the most stressful moments for any new student. Our team coordinates your arrival from the moment your flight lands. We meet you at Istanbul Airport (IST) or Sabiha Gökçen (SAW) and take care of the journey to your accommodation.",
    includes: [
      "Pick-up from Istanbul Airport (IST) or Sabiha Gökçen (SAW)",
      "Ankara Esenboğa (ESB) airport pickup available on request",
      "WhatsApp coordination before and during your journey",
      "Help with Turkish SIM card registration on arrival",
      "Transfer directly to your dormitory or partner accommodation",
      "Emergency contact number for your first days in Turkey",
    ],
    callout: {
      label: "No Language Barrier",
      text:  "Our staff speak Urdu and English. You will be met at arrivals by someone who knows your name and your plan — no confusion, no stress.",
    },
    steps: null,
  },
  {
    id:       "accommodation",
    number:   "08",
    title:    "2 Days Free Accommodation",
    tagline:  "Your first two nights in Turkey are on us",
    icon:     Home,
    gradient: "from-[#78350f] to-[#b45309]",
    accent:   "text-gold",
    intro:
      "Finding permanent student housing in a new country before you arrive is difficult. We bridge that gap by arranging your first two nights in a student residence or partner hostel near your university. You land, settle in, and start your housing search from a safe base — not a hotel you have to pay for.",
    includes: [
      "2 nights in a student hostel or partner residence",
      "Located close to your university campus where possible",
      "Wi-Fi, hot water and essential amenities",
      "Breakfast included at select properties",
      "GlobeTrek staff available for local area orientation",
      "Guidance on dormitory applications and long-term student housing",
    ],
    callout: {
      label: "How to Claim",
      text:  "This benefit is available to students who enroll through GlobeTrek. Confirm your accommodation request with your counsellor before your travel date.",
    },
    steps: null,
  },
  {
    id:       "trc",
    number:   "09",
    title:    "TRC Preparation",
    tagline:  "Get your İkamet İzni right — first time, on time",
    icon:     Shield,
    gradient: "from-[#4c1d95] to-[#6d28d9]",
    accent:   "text-purple-600",
    intro:
      "International students in Turkey need a residence permit (İkamet İzni, also called the Temporary Residence Card or TRC) to live and study there legally. The process involves an online application, document preparation and an appointment at the migration directorate. We guide you through each step so nothing is missed.",
    includes: [
      "E-ikamet online application form completion and submission",
      "Full document preparation: passport, enrollment letter, address proof",
      "Health insurance guidance (Genel Sağlık Sigortası)",
      "Appointment scheduling at the İl Göç İdaresi Müdürlüğü",
      "Muhtarlık (neighbourhood authority) address registration support",
      "TRC renewal reminders and follow-up before expiry",
    ],
    callout: {
      label: "Start Early",
      text:  "Begin your residence-permit process as soon as you arrive. We prepare your documents and stay with you through every stage until your card is issued.",
    },
    steps: [
      { n: "01", label: "Online Application" },
      { n: "02", label: "Document Preparation" },
      { n: "03", label: "Directorate Appointment" },
      { n: "04", label: "Biometric Collection" },
      { n: "05", label: "Card Issuance" },
    ],
  },
  {
    id:       "guidance",
    number:   "10",
    title:    "University Guidance",
    tagline:  "Support that doesn't stop at enrollment",
    icon:     Building2,
    gradient: "from-[#0c4a6e] to-[#0284c7]",
    accent:   "text-sky-600",
    intro:
      "Many consultancies disappear once your visa is approved. We stay engaged throughout your studies. Our team and current students guide you through registration, academic life and settling into a new culture, so you can focus on your degree.",
    includes: [
      "University campus orientation and administration introduction",
      "Course registration and credit selection assistance",
      "Student union, society and sports club introductions",
      "Academic calendar, exam structure and grading system briefing",
      "Library, campus portal and digital resource orientation",
      "Dedicated GlobeTrek Turkey WhatsApp community group",
    ],
    callout: {
      label: "Settling In",
      text:  "We connect you with fellow students and our team, so you are never working out a new city and a new university on your own.",
    },
    steps: null,
  },
] as const;

/* ── Helpers ──────────────────────────────────────────────────── */
function ServiceVisual({
  gradient,
  icon: Icon,
}: {
  gradient: string;
  icon: React.ElementType;
}) {
  return (
    <div
      className={cn(
        "relative rounded-3xl overflow-hidden bg-gradient-to-br flex items-center justify-center min-h-[200px] lg:min-h-[260px]",
        gradient,
      )}
    >
      {/* Decorative orbs */}
      <div
        aria-hidden
        className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-white/5 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/5 pointer-events-none"
      />
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Icon */}
      <div className="relative z-10 w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-xl">
        <Icon size={44} className="text-white" />
      </div>
    </div>
  );
}

function ProcessSteps({
  steps,
}: {
  steps: readonly { n: string; label: string }[];
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {steps.map((s, i) => (
        <div key={s.n} className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-surface border border-border rounded-xl px-3 py-2">
            <span className="text-[10px] font-bold text-gold">{s.n}</span>
            <span className="text-xs font-semibold text-navy">{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <ArrowRight size={12} className="text-navy/25 flex-shrink-0" />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function ServicesPage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <div className="bg-navy-gradient py-10 lg:py-14 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gtc-blue opacity-20 blur-[120px] pointer-events-none -translate-y-1/3 translate-x-1/4"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal opacity-15 blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/4"
        />
        <div className="container-gtc relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">
            Our Services
          </p>
          <h1
            className="font-display font-bold text-white mb-4 leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Everything You Need
            <br className="hidden sm:block" />
            to Study in Turkey
          </h1>
          <p className="text-white/50 text-[15px] max-w-xl mb-10 leading-relaxed">
            From your first consultation to the day you graduate — GlobeTrek handles
            admissions, visas, accommodation, TRC, and ongoing university support.
            Fully end-to-end, fully free of hidden charges.
          </p>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-8">
            {[
              { value: "7",      label: "Core Services"     },
              { value: "Free",   label: "First Consultation" },
              { value: "24 hrs", label: "Response Time"     },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Service Cards Grid ──────────────────────────────────── */}
      <div className="bg-white border-b border-border">
        <div className="container-gtc py-8 lg:py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-navy/30 mb-5 text-center">
            End-to-End Study Abroad Support
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br flex flex-col gap-1.5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200",
                    s.gradient,
                  )}
                >
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center mb-1 flex-shrink-0">
                    <Icon size={17} className="text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-white/45 tracking-wide">{s.number}</span>
                  <p className="font-bold text-white text-[13px] leading-snug">{s.title}</p>
                  <p className="text-[11px] text-white/60 leading-tight line-clamp-2 hidden sm:block">{s.tagline}</p>
                  <div className="mt-auto pt-2 flex items-center gap-1 text-[11px] font-semibold text-white/55 group-hover:text-white transition-colors">
                    Explore <ArrowRight size={10} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Detailed Service Sections ──────────────────────────── */}
      <div className="container-gtc py-10 space-y-12 lg:space-y-16">
        {SERVICES.map((s, idx) => {
          const Icon    = s.icon;
          const reverse = idx % 2 !== 0;

          return (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                {/* Visual panel */}
                <div className={cn(reverse && "lg:order-2")}>
                  <ServiceVisual gradient={s.gradient} icon={Icon} />
                </div>

                {/* Content panel */}
                <div className={cn(reverse && "lg:order-1")}>
                  {/* Eyebrow */}
                  <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-2">
                    Service {s.number}
                  </p>

                  {/* Title */}
                  <h2 className="font-display font-bold text-navy leading-tight mb-2"
                    style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)" }}
                  >
                    {s.title}
                  </h2>

                  {/* Tagline */}
                  <p className={cn("font-semibold text-sm mb-5", s.accent)}>
                    {s.tagline}
                  </p>

                  {/* Intro */}
                  <p className="text-navy/65 leading-relaxed mb-7 text-[15px]">
                    {s.intro}
                  </p>

                  {/* What's Included */}
                  <div className="mb-7">
                    <p className="text-xs font-bold uppercase tracking-wider text-navy/40 mb-4">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2.5">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="text-teal flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-navy/70 leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Process steps (Visa & TRC) */}
                  {s.steps && <ProcessSteps steps={s.steps} />}

                  {/* Callout box */}
                  <div className="mt-7 bg-gold-pale border-l-4 border-gold rounded-r-2xl px-5 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1.5">
                      {s.callout.label}
                    </p>
                    <p className="text-sm text-navy/70 leading-relaxed">
                      {s.callout.text}
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider (skip last) */}
              {idx < SERVICES.length - 1 && (
                <div className="mt-12 lg:mt-16 border-b border-border" />
              )}
            </section>
          );
        })}
      </div>

      {/* ── Bottom CTA ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-gradient py-20">
        <div
          aria-hidden
          className="absolute top-[-20%] right-[-5%] w-96 h-96 rounded-full bg-gtc-blue opacity-25 blur-[100px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute bottom-[-20%] left-[-5%] w-80 h-80 rounded-full bg-teal opacity-20 blur-[80px] pointer-events-none"
        />

        <div className="container-gtc relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
              Start Today — It&apos;s Free
            </p>
            <h2
              className="font-display font-bold text-white leading-tight mb-5"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 3rem)" }}
            >
              Ready to Study in Turkey?
              <br className="hidden sm:block" />
              Let&apos;s Build Your Roadmap.
            </h2>
            <p className="text-white/55 text-[15px] max-w-xl mx-auto mb-10 leading-relaxed">
              Book a free, no-obligation consultation with one of our Turkey
              specialists. We will review your profile, recommend programs, and
              map out exactly what each service costs and when it kicks in.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/923238489843"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
              <Link
                href="/programs"
                className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/25 hover:border-white/50 text-white hover:bg-white/10 font-semibold text-sm transition-all w-full sm:w-auto justify-center backdrop-blur-sm"
              >
                Browse Programs <ArrowRight size={16} />
              </Link>
            </div>

            {/* Trust signals */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/35">
              {[
                "No hidden fees",
                "Same-day response",
                "Turkey specialists",
                "Admission to visa support",
              ].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-gold" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
