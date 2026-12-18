import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Students — GlobeTrek Consultants",
  description:
    "Hear from 5,000+ students who achieved their study-abroad dreams with GlobeTrek Consultants. Real reviews from real students studying in Turkey, UK, Malaysia, Canada, and Europe.",
  alternates: { canonical: "/students" },
};

/* ── Student testimonial data ───────────────────────────────────── */
const STUDENTS = [
  {
    name:       "Ahmed Hassan",
    initials:   "AH",
    color:      "#1B2A6B",
    university: "Istanbul University",
    program:    "Computer Engineering · Bachelor's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2024",
    quote:
      "GlobeTrek handled everything — admission, visa, and even helped me find accommodation in Istanbul. The team was available on WhatsApp at every step. I couldn't have done it without them.",
  },
  {
    name:       "Fatima Malik",
    initials:   "FM",
    color:      "#B8860B",
    university: "Middle East Technical University",
    program:    "Business Administration · Master's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2023",
    quote:
      "I applied to METU through GlobeTrek and got accepted within three weeks. The counsellors knew exactly which documents were needed and prepared everything perfectly. Highly recommended.",
  },
  {
    name:       "Usman Raza",
    initials:   "UR",
    color:      "#0D6B5E",
    university: "Boğaziçi University",
    program:    "Civil Engineering · Bachelor's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2024",
    quote:
      "Getting into Boğaziçi felt impossible until GlobeTrek guided me through the requirements and scholarship application. They genuinely care about your future, not just the fee.",
  },
  {
    name:       "Ayesha Khan",
    initials:   "AK",
    color:      "#5B2D8E",
    university: "University of Manchester",
    program:    "Data Science · Master's",
    country:    "United Kingdom",
    flag:       "🇬🇧",
    year:       "2023",
    quote:
      "The UK visa process seemed overwhelming but the GlobeTrek team walked me through every requirement. My visa was approved on the first attempt. Now I'm studying at one of the world's top universities.",
  },
  {
    name:       "Bilal Qureshi",
    initials:   "BQ",
    color:      "#8B1A1A",
    university: "Istanbul Medipol University",
    program:    "Medicine · Bachelor's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2023",
    quote:
      "Medicine in Turkey was my dream and GlobeTrek made it a reality. They helped with YÖK equivalency, TRC registration — everything. My family is so relieved to have had professional support.",
  },
  {
    name:       "Sana Ahmed",
    initials:   "SA",
    color:      "#1A5276",
    university: "HELP University",
    program:    "Business Administration · Bachelor's",
    country:    "Malaysia",
    flag:       "🇲🇾",
    year:       "2024",
    quote:
      "Malaysia was not my first choice but GlobeTrek showed me the value — world-class education at a fraction of the cost. The team was incredibly transparent and honest throughout.",
  },
  {
    name:       "Tariq Hussain",
    initials:   "TH",
    color:      "#1B6B2A",
    university: "Ankara University",
    program:    "International Relations · Master's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2022",
    quote:
      "I reached out to three consultancies but only GlobeTrek provided a clear, honest plan with real timeline expectations. Within four months I was enrolled at Ankara University.",
  },
  {
    name:       "Nadia Siddiqui",
    initials:   "NS",
    color:      "#6B3A1B",
    university: "University of Leeds",
    program:    "Finance · Master's",
    country:    "United Kingdom",
    flag:       "🇬🇧",
    year:       "2024",
    quote:
      "From my first free consultation to landing in Leeds, GlobeTrek was there. They helped me write my personal statement, prepare for the interview, and apply for a partial scholarship.",
  },
  {
    name:       "Hamza Ali",
    initials:   "HA",
    color:      "#1B4B6B",
    university: "Istanbul Gelişim University",
    program:    "Architecture · Bachelor's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2023",
    quote:
      "The airport pickup service was a wonderful surprise — someone was there holding my name on a sign when I landed at IST. GlobeTrek really thinks of everything a new student needs.",
  },
  {
    name:       "Maria Farooq",
    initials:   "MF",
    color:      "#4A1B6B",
    university: "Universiti Putra Malaysia",
    program:    "Biotechnology · Bachelor's",
    country:    "Malaysia",
    flag:       "🇲🇾",
    year:       "2024",
    quote:
      "I was hesitant about studying abroad alone as a girl, but GlobeTrek connected me with alumni in Malaysia before I left. That support network made all the difference in my first semester.",
  },
  {
    name:       "Junaid Sheikh",
    initials:   "JS",
    color:      "#2E4053",
    university: "Istanbul Sabahattin Zaim University",
    program:    "Software Engineering · Bachelor's",
    country:    "Turkey",
    flag:       "🇹🇷",
    year:       "2022",
    quote:
      "100% scholarship — I still can't believe it. GlobeTrek knew exactly which universities offered full funding to Pakistani students and prepared a winning application. Zero fees for four years.",
  },
  {
    name:       "Zainab Akhtar",
    initials:   "ZA",
    color:      "#1B5E6B",
    university: "Sheffield Hallam University",
    program:    "Project Management · Master's",
    country:    "United Kingdom",
    flag:       "🇬🇧",
    year:       "2023",
    quote:
      "Professional, reliable, and genuinely supportive. GlobeTrek got my CAS letter processed faster than any agency I knew of. I'd recommend them to every student dreaming of studying in the UK.",
  },
] as const;

/* ── Video testimonial data ─────────────────────────────────────── */
const VIDEOS = [
  {
    id:          "v1",
    name:        "Ahmed Hassan",
    university:  "Istanbul University",
    title:       "Life as a CS student in Istanbul",
    duration:    "3:42",
    category:    "Turkey",
    flag:        "🇹🇷",
    gradient:    "from-[#1B2A6B] to-[#0d1a4a]",
  },
  {
    id:          "v2",
    name:        "Ayesha Khan",
    university:  "University of Manchester",
    title:       "Getting a UK student visa — my experience",
    duration:    "5:15",
    category:    "United Kingdom",
    flag:        "🇬🇧",
    gradient:    "from-[#8B1A1A] to-[#4a0e0e]",
  },
  {
    id:          "v3",
    name:        "Sana Ahmed",
    university:  "HELP University",
    title:       "Why I chose Malaysia — honest review",
    duration:    "4:08",
    category:    "Malaysia",
    flag:        "🇲🇾",
    gradient:    "from-[#1A5276] to-[#0d2b3e]",
  },
] as const;

/* ── Stars component ────────────────────────────────────────────── */
function Stars() {
  return (
    <div className="flex items-center gap-0.5 mb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} className="fill-gold text-gold" />
      ))}
    </div>
  );
}

/* ── Student card ───────────────────────────────────────────────── */
function StudentCard({ s }: { s: (typeof STUDENTS)[number] }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-border flex flex-col gap-4 hover:shadow-md hover:border-navy/15 transition-all">
      <Stars />

      <p className="text-sm text-navy/70 leading-relaxed flex-1">
        &ldquo;{s.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-3 border-t border-border">
        {/* Avatar */}
        <span
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ backgroundColor: s.color }}
        >
          {s.initials}
        </span>

        <div className="min-w-0">
          <p className="text-sm font-bold text-navy leading-tight truncate">{s.name}</p>
          <p className="text-xs text-navy/50 truncate">{s.university}</p>
          <p className="text-[10px] text-navy/35 mt-0.5">{s.program}</p>
        </div>

        <span className="ml-auto text-lg leading-none flex-shrink-0" title={s.country}>
          {s.flag}
        </span>
      </div>
    </div>
  );
}

/* ── Play button ────────────────────────────────────────────────── */
function PlayButton() {
  return (
    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:bg-white/30 transition-colors">
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white ml-1" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────────────── */
export default function StudentsPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-16">
        <div className="container-gtc text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">
            Real Stories · Real Results
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
            Our Students
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Over 5,000 students have trusted GlobeTrek to guide their study-abroad journey.
            Here&apos;s what some of them have to say.
          </p>
        </div>

        {/* Stats strip */}
        <div className="container-gtc mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { value: "5,000+", label: "Students Placed"   },
              { value: "20+",    label: "Partner Universities" },
              { value: "5",      label: "Destinations"       },
              { value: "4.9★",   label: "Average Rating"     },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial cards ────────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">
              Student Reviews
            </p>
            <h2 className="text-3xl font-bold text-navy font-display">
              What Our Students Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDENTS.map((s) => (
              <StudentCard key={s.name} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Video testimonials ───────────────────────────────────── */}
      <section className="py-20 bg-[#080f30]">
        <div className="container-gtc">

          {/* Section header */}
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold/70 mb-3">
              Video Testimonials
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-white font-display mb-3">
              Hear It From Them Directly
            </h2>
            <p className="text-white/45 text-sm max-w-md mx-auto">
              Watch our students share their experiences — from application to graduation.
            </p>
          </div>

          {/* Video cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEOS.map((v) => (
              <div key={v.id} className="group rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all">

                {/* ── Thumbnail placeholder ─────────────────────── */}
                {/* Replace this <div> with <video> or <iframe> when footage is ready */}
                <div
                  className={`relative bg-gradient-to-br ${v.gradient} aspect-video flex items-center justify-center cursor-pointer`}
                >
                  {/* Decorative circles */}
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/5" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full bg-white/4 -translate-x-1/2 translate-y-1/2" />

                  {/* Flag + duration */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-lg leading-none">{v.flag}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 bg-black/30 px-2 py-0.5 rounded-full">
                      {v.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 text-[10px] font-mono text-white/50 bg-black/40 px-2 py-0.5 rounded-full">
                    {v.duration}
                  </span>

                  {/* Play button */}
                  <PlayButton />
                </div>
                {/* ── End placeholder ───────────────────────────── */}

                {/* Card body */}
                <div className="p-4 bg-white/5">
                  <p className="text-sm font-semibold text-white leading-snug mb-1">{v.title}</p>
                  <p className="text-xs text-white/45">{v.name} &nbsp;·&nbsp; {v.university}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Upload CTA */}
          <div className="mt-10 text-center">
            <p className="text-sm text-white/30">
              Are you a GlobeTrek student?{" "}
              <a
                href="https://wa.me/923238489843"
                target="_blank"
                rel="noreferrer"
                className="text-gold hover:text-gold-light font-semibold transition-colors"
              >
                Share your story →
              </a>
            </p>
          </div>

        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────── */}
      <section className="section-py bg-surface border-t border-border">
        <div className="container-gtc text-center max-w-xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-3">
            Start Your Journey
          </p>
          <h2 className="text-3xl font-bold text-navy font-display mb-3">
            Ready to Write Your Own Story?
          </h2>
          <p className="text-navy/55 text-sm mb-8">
            Join thousands of students who trusted GlobeTrek to get them into their dream university.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/923238489843"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bc5a] text-white font-bold text-sm transition-colors shadow-md"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Talk to a Counsellor
            </a>
            <Link
              href="/programs"
              className="px-6 py-3 rounded-xl border border-navy/20 text-navy font-semibold text-sm hover:bg-navy hover:text-white hover:border-navy transition-all"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
