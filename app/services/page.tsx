import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  FileText,
  GraduationCap,
  Home,
  MessageCircle,
  Plane,
  Shield,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services — GlobeTrek Consultants",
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
      "We manage the entire university application process for Pakistani students pursuing degrees in Turkey. Whether you are aiming for a Bachelor's, Master's, or PhD at institutions like Boğaziçi University, METU, or Istanbul University, our counsellors handle every step — from shortlisting programs to securing your offer letter.",
    includes: [
      "University and program shortlisting across all Turkish cities",
      "Complete application form preparation in Turkish and English",
      "Document translation and notarisation guidance",
      "Simultaneous applications to 3+ universities for maximum choice",
      "YÖK (Council of Higher Education) equivalency process support",
      "Offer letter follow-up, negotiation, and enrollment confirmation",
    ],
    callout: {
      label: "Key Intake Information",
      text:  "Most Turkish universities hold September and February intakes. We ensure your application is submitted 8–12 weeks before the deadline to maximise acceptance chances.",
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
      "Before any application is submitted, our certified counsellors spend time understanding your academic record, English or Turkish proficiency, budget, and career ambitions. We map your profile to the right institution across Istanbul, Ankara, and Izmir — making sure you are not just accepted, but set up to thrive.",
    includes: [
      "One-on-one profile assessment session (60–90 minutes)",
      "Program comparison across Turkish state and private universities",
      "Scholarship eligibility check including YLSY government scholarship",
      "Full tuition fee and cost-of-living breakdown for Turkish cities",
      "English-medium vs. Turkish-medium program guidance",
      "Academic calendar, credit transfer, and diploma recognition advice",
    ],
    callout: {
      label: "Did You Know?",
      text:  "Turkey hosts 200+ English-medium degree programs. Our counsellors know which programs have strong post-graduation employment outcomes for Pakistani graduates.",
    },
    steps: null,
  },
  {
    id:       "visa",
    number:   "03",
    title:    "Visa Processing",
    tagline:  "98% approval rate — we know exactly what Turkish embassies want",
    icon:     FileText,
    gradient: "from-[#14532d] to-[#15803d]",
    accent:   "text-emerald-600",
    intro:
      "Turkish student visa applications from Pakistan involve multiple steps across the Turkish Embassy in Islamabad and the Turkish Consulate in Karachi. A single missing document or wrong format causes rejection. Our team has processed over 2,000 Turkish student visas and knows every requirement by heart.",
    includes: [
      "Complete student visa document checklist and preparation",
      "Embassy or consulate appointment booking (Islamabad / Karachi)",
      "Bank statement and financial sponsor letter guidance",
      "Visa cover letter and personal statement drafting",
      "Pre-interview coaching and mock Q&A session",
      "Post-arrival guidance on student visa to İkamet (residence permit) conversion",
    ],
    callout: {
      label: "Our Track Record",
      text:  "2,000+ Turkish student visas processed. 98% first-time approval rate. We have never had a client refused due to documentation errors.",
    },
    steps: [
      { n: "01", label: "Document Collection" },
      { n: "02", label: "Embassy Appointment" },
      { n: "03", label: "Interview Preparation" },
      { n: "04", label: "Submission & Tracking" },
    ],
  },
  {
    id:       "airport",
    number:   "04",
    title:    "Airport Pickup",
    tagline:  "A familiar face waiting when you land",
    icon:     Plane,
    gradient: "from-[#0f172a] to-[#1d4ed8]",
    accent:   "text-gtc-blue",
    intro:
      "Arriving in Istanbul alone for the first time — unfamiliar language, unfamiliar city — is one of the most stressful moments for any new student. Our team coordinates your arrival from the moment your flight lands. We meet you at Istanbul Airport (IST), Sabiha Gökçen (SAW), or Ankara Esenboğa (ESB) and take care of everything.",
    includes: [
      "Pick-up from Istanbul Atatürk (IST) or Sabiha Gökçen (SAW) airports",
      "Ankara Esenboğa (ESB) airport pickup available on request",
      "24/7 WhatsApp coordination before and during your journey",
      "Help with Turkish SIM card registration on arrival",
      "Transfer directly to your dormitory or partner accommodation",
      "Emergency contact number active throughout your first 48 hours",
    ],
    callout: {
      label: "No Language Barrier",
      text:  "Our staff are fluent in Urdu and English. You will see a GlobeTrek sign with your name at arrivals — no confusion, no stress.",
    },
    steps: null,
  },
  {
    id:       "accommodation",
    number:   "05",
    title:    "2 Days Free Accommodation",
    tagline:  "Your first two nights in Turkey are on us",
    icon:     Home,
    gradient: "from-[#78350f] to-[#b45309]",
    accent:   "text-gold",
    intro:
      "Finding permanent student housing in a new country before you arrive is nearly impossible. We bridge that gap by covering your first two nights in a verified student residence or partner hostel near your university campus in Istanbul, Ankara, or Izmir. You land, settle in, and start your search from a safe base — not a panic.",
    includes: [
      "2 nights in a verified student hostel or partner residence",
      "Proximity to your enrolled university campus guaranteed",
      "Wi-Fi, hot water, and essential amenities included",
      "Breakfast included at select properties",
      "GlobeTrek staff available for local area orientation",
      "Guidance on dormitory applications and long-term student housing",
    ],
    callout: {
      label: "How to Claim",
      text:  "This benefit is available to all students who enroll through GlobeTrek. Confirm your accommodation request at least 2 weeks before your travel date.",
    },
    steps: null,
  },
  {
    id:       "trc",
    number:   "06",
    title:    "TRC Preparation",
    tagline:  "Get your İkamet İzni right — first time, on time",
    icon:     Shield,
    gradient: "from-[#4c1d95] to-[#6d28d9]",
    accent:   "text-purple-600",
    intro:
      "Every international student in Turkey is legally required to register for an İkamet İzni (Temporary Residence Card / TRC) within 30 days of arrival. Missing this deadline results in fines and potential visa complications. The process involves online applications, mandatory health insurance, address registration, and a physical appointment at the Provincial Directorate of Migration Management.",
    includes: [
      "E-ikamet online application form completion and submission",
      "Full document preparation: passport, enrollment letter, address proof",
      "Mandatory health insurance procurement guidance (Genel Sağlık Sigortası)",
      "Appointment scheduling at the İl Göç İdaresi Müdürlüğü",
      "Muhtarlık (neighbourhood authority) address registration support",
      "TRC renewal reminders and follow-up before expiry",
    ],
    callout: {
      label: "Legal Requirement",
      text:  "İkamet İzni must be applied for within 30 days of first entry. Late applications attract a fine of 500–5,000 TRY. We start your process within 48 hours of your arrival.",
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
    number:   "07",
    title:    "University Guidance",
    tagline:  "Support that doesn't stop at enrollment",
    icon:     Building2,
    gradient: "from-[#0c4a6e] to-[#0284c7]",
    accent:   "text-sky-600",
    intro:
      "Many consultancies disappear once your visa is approved. We stay engaged throughout your studies. Our Turkey graduates and current-student network means you have seniors and GlobeTrek staff guiding you through registration, academic life, cultural adjustment, and career planning — right through to graduation.",
    includes: [
      "University campus orientation and administration introduction",
      "Course registration and credit selection assistance",
      "Student union, society, and sports club introductions",
      "Academic calendar, exam structure, and grading system briefing",
      "Library, campus portal, and digital resource orientation",
      "Dedicated GlobeTrek Turkey WhatsApp community group",
    ],
    callout: {
      label: "Alumni Network",
      text:  "Our Turkey alumni community spans 800+ graduates across Istanbul, Ankara, and Izmir. New students are connected to senior students from their city and university before they arrive.",
    },
    steps: null,
  },
] as const;

/* ── Video showcase data ──────────────────────────────────────── */
const VIDEOS = [
  {
    id:          "v1",
    title:       "Campus Life at Istanbul University",
    description: "A day in the life of a Pakistani student navigating lectures, campus culture, and city life in Istanbul.",
    category:    "Student Life",
    duration:    "4:12",
    gradient:    "from-[#111749] via-[#1a2a6e] to-[#2B3799]",
  },
  {
    id:          "v2",
    title:       "From Lahore to Istanbul — A Real Story",
    description: "GlobeTrek student Usman shares his journey from applying to graduating at METU — in his own words.",
    category:    "Student Story",
    duration:    "6:38",
    gradient:    "from-[#14532d] via-[#166534] to-[#15803d]",
  },
  {
    id:          "v3",
    title:       "Getting Your TRC — Step by Step",
    description: "Our counsellor walks through the İkamet İzni process so you know exactly what to expect on appointment day.",
    category:    "How-To Guide",
    duration:    "5:55",
    gradient:    "from-[#4c1d95] via-[#5b21b6] to-[#6d28d9]",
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
              { value: "5,000+", label: "Students Placed"   },
              { value: "98%",    label: "Visa Approval Rate"},
              { value: "10+",    label: "Years in Turkey"   },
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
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

      {/* ── Video Showcase ──────────────────────────────────────── */}
      <section className="bg-[#080f30] py-20 lg:py-28 relative overflow-hidden">
        {/* Background orbs */}
        <div
          aria-hidden
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gtc-blue opacity-15 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-teal opacity-10 blur-[100px] pointer-events-none"
        />

        <div className="container-gtc relative z-10">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">
              Student Stories
            </p>
            <h2
              className="font-display font-bold text-white mb-4 leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Life in Turkey — Through Our Students&apos; Eyes
            </h2>
            <p className="text-white/50 text-[15px] leading-relaxed">
              Real stories from GlobeTrek students currently studying in Istanbul, Ankara,
              and Izmir. New videos added as our community grows.
            </p>
          </div>

          {/* Video grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEOS.map((v) => (
              <div
                key={v.id}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300"
              >
                {/*
                 * VIDEO PLACEHOLDER
                 * ─────────────────
                 * To add a real video, replace this <div> with:
                 *   <video controls poster="/thumbnails/v1.jpg" className="w-full aspect-video object-cover">
                 *     <source src="/videos/v1.mp4" type="video/mp4" />
                 *   </video>
                 *
                 * Or for a YouTube/Vimeo embed, replace with an <iframe>.
                 * The card shell (rounded-2xl, border, info strip below) stays unchanged.
                 */}
                <div
                  className={cn(
                    "relative aspect-video bg-gradient-to-br flex items-center justify-center overflow-hidden",
                    v.gradient,
                  )}
                >
                  {/* Grid texture */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  {/* Category badge */}
                  <span className="absolute top-3 left-3 bg-gold/90 text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full z-10">
                    {v.category}
                  </span>

                  {/* Duration badge */}
                  <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-1 rounded-md z-10">
                    {v.duration}
                  </span>

                  {/* Play button + label */}
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:bg-white/25 group-hover:scale-105 transition-all duration-300 shadow-lg">
                      {/* Play triangle */}
                      <svg
                        viewBox="0 0 24 24"
                        className="w-7 h-7 fill-white ml-1"
                        aria-hidden
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-black/30 text-white/70 px-3 py-1 rounded-full border border-white/15 backdrop-blur-sm">
                      Coming Soon
                    </span>
                  </div>
                </div>

                {/* Video info */}
                <div className="p-4 lg:p-5">
                  <h3 className="font-bold text-white text-sm leading-snug mb-2">
                    {v.title}
                  </h3>
                  <p className="text-white/45 text-xs leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Social follow note */}
          <p className="mt-10 text-center text-white/30 text-sm">
            More student stories coming soon — follow us on{" "}
            <span className="text-white/50 font-semibold">@GlobeTrekConsultants</span>{" "}
            on Instagram and YouTube.
          </p>
        </div>
      </section>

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
                "5,000+ students helped",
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
